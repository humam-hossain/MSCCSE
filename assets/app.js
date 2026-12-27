(() => {
  'use strict';

  const DATA = window.MSC_DATA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const byCode = new Map(DATA.courses.map(course => [course.code, course]));
  const topicById = DATA.topics;
  const topicIds = DATA.topicGroups.flatMap(group => group.topics);
  const STORE_KEY = 'brac-msccse-planner-v2';
  const defaultPlan = DATA.plans.find(plan => plan.id === 'C');
  const knownSemesters = DATA.program.knownSemesters || [];
  const knownTermSet = new Set(knownSemesters.map(item => item.id));
  const knownTermShort = new Map(knownSemesters.map(item => [item.id, item.short || item.id]));
  const termOptions = DATA.program.termOptions || ['Spring 2027', 'Summer 2027', 'Fall 2027', 'Spring 2028', 'TBA'];
  const defaultTerms = DATA.program.defaultTerms || ['Spring 2027', 'Summer 2027', 'Fall 2027', 'Spring 2028'];
  const primaryTerm = knownSemesters[0]?.id || 'Spring 2027';
  const bracTerms = ['Spring', 'Summer', 'Fall'];
  const WEEK_DAYS = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const WEEKEND_DAYS = new Set(['Friday', 'Saturday']);
  let selectedCourses = new Set();
  let selectedTopic = null;
  let dialogCode = null;
  let catalogFilter = 'all';
  let offeringFilter = 'all';
  let tableOfferingFilter = 'all';
  let graphScope = 'plan';
  let skillLens = 'all';
  let weekScope = 'plan';
  let weekSemesterIndex = null;
  let activeExplorerTab = 'skills';
  const diagramZoom = { skills: 1, dependencies: 1, venn: 1, matrix: 1, table: 1 };
  let draggingCode = null;
  let toastTimer = 0;
  let statusMessage = 'Plan C loaded';

  function nextTermAfter(term) {
    const match = String(term || '').match(/^(Spring|Summer|Fall)\s+(\d{4})$/);
    if (!match) return null;
    const idx = bracTerms.indexOf(match[1]);
    const year = Number(match[2]);
    return idx === 2 ? `Spring ${year + 1}` : `${bracTerms[idx + 1]} ${year}`;
  }

  function defaultTermForIndex(index) {
    if (defaultTerms[index]) return defaultTerms[index];
    let term = defaultTerms[defaultTerms.length - 1] || primaryTerm;
    for (let i = defaultTerms.length - 1; i < index; i += 1) {
      term = nextTermAfter(term) || 'TBA';
    }
    return term;
  }

  function stateFromPlan(plan) {
    const planVennCourses = [...new Set(plan.semesters.flat())].filter(code => {
      const course = byCode.get(code);
      return course && Object.keys(course.topics || {}).length > 0;
    }).slice(0, 3);
    return {
      semesters: plan.semesters.map((codes, index) => ({ courses: [...codes], cap: index === 0 ? 6 : 12, term: defaultTermForIndex(index) })),
      showOutside: false,
      checks: {},
      customTasks: [],
      selectedCourses: ['CSE752', 'CSE754'],
      selectedSections: {},
      vennCourses: planVennCourses,
      preset: plan.id
    };
  }

  function normalizeState(candidate) {
    if (!candidate || !Array.isArray(candidate.semesters) || !candidate.semesters.length) return stateFromPlan(defaultPlan);
    const semesters = candidate.semesters.slice(0, 10).map((semester, index) => ({
      cap: Math.max(0, Math.min(36, Number.parseInt(semester.cap, 10) || (index === 0 ? 6 : 12))),
      term: termOptions.includes(semester.term) ? semester.term : defaultTermForIndex(index),
      courses: Array.isArray(semester.courses) ? [...new Set(semester.courses.filter(code => byCode.has(code)))] : []
    }));
    const seen = new Set();
    for (const semester of semesters) {
      semester.courses = semester.courses.filter(code => {
        if (seen.has(code)) return false;
        seen.add(code);
        return true;
      });
    }
    const planVennCourses = [...new Set(semesters.flatMap(semester => semester.courses))].filter(code => {
      const course = byCode.get(code);
      return course && Object.keys(course.topics || {}).length > 0;
    }).slice(0, 3);
    return {
      semesters,
      showOutside: Boolean(candidate.showOutside),
      checks: candidate.checks && typeof candidate.checks === 'object' ? candidate.checks : {},
      customTasks: Array.isArray(candidate.customTasks) ? candidate.customTasks.filter(task => task && typeof task.text === 'string').slice(0, 150) : [],
      selectedCourses: Array.isArray(candidate.selectedCourses) ? candidate.selectedCourses.filter(code => byCode.has(code)) : Array.isArray(candidate.overlapCodes) ? candidate.overlapCodes.filter(code => byCode.has(code)) : ['CSE752', 'CSE754'],
      selectedSections: candidate.selectedSections && typeof candidate.selectedSections === 'object'
        ? Object.fromEntries(Object.entries(candidate.selectedSections).filter(([code, slot]) => byCode.has(code) && typeof slot === 'string' && slot.includes('|')))
        : {},
      vennCourses: [...new Set((Array.isArray(candidate.vennCourses) ? candidate.vennCourses : (planVennCourses.length >= 2 ? planVennCourses : candidate.selectedCourses || ['CSE752', 'CSE754'])).filter(code => {
        const course = byCode.get(code);
        return course && Object.keys(course.topics || {}).length > 0;
      }))].slice(0, 3),
      preset: DATA.plans.some(plan => plan.id === candidate.preset) ? candidate.preset : null
    };
  }

  function decodeShare(encoded) {
    const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(base64 + '='.repeat((4 - base64.length % 4) % 4));
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function encodeShare(value) {
    const bytes = new TextEncoder().encode(JSON.stringify(value));
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function loadState() {
    const fragment = location.hash.match(/(?:^#|&)plan=([^&]+)/);
    if (fragment) {
      try { return normalizeState(decodeShare(decodeURIComponent(fragment[1]))); }
      catch (error) { /* A malformed link falls back to the browser copy. */ }
    }
    try {
      const local = localStorage.getItem(STORE_KEY);
      if (local) return normalizeState(JSON.parse(local));
    } catch (error) { /* Storage can be unavailable in private browsing. */ }
    const initial = stateFromPlan(defaultPlan);
    try {
      const legacy = JSON.parse(localStorage.getItem('msc-plan-checks-v1') || '{}');
      const oldIds = ['d1','d2','d3','d4','d5','d6','s1','s2','s3','s4','g1','g2','g3','g4','g5','t1','t2','t3','t4','t5','t6','p1','p2','p3','p4','p5','p6'];
      let cursor = 0;
      for (const group of DATA.checklists) {
        for (let index = 0; index < group.items.length; index += 1) {
          if (legacy[oldIds[cursor]]) initial.checks[`${group.id}:${index}`] = true;
          cursor += 1;
        }
      }
    } catch (error) { /* There may be no checklist from the older page. */ }
    return initial;
  }

  let state = loadState();
  selectedCourses = new Set(state.selectedCourses.filter(code => byCode.has(code)));

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  function saveState(render = true) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch (error) { statusMessage = 'Browser storage is unavailable'; }
    if (render) renderAll();
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  function isVisible(course) {
    return course.type !== 'outside' || state.showOutside;
  }

  function visibleCourses(includeThesis = true) {
    return DATA.courses.filter(course => isVisible(course) && (includeThesis || !['required', 'thesis'].includes(course.type)));
  }

  function electiveCourses() {
    return DATA.courses.filter(course => course.type === 'datascience' || (course.type === 'outside' && state.showOutside));
  }

  function currentLocation(code) {
    const index = state.semesters.findIndex(semester => semester.courses.includes(code));
    return index < 0 ? null : index;
  }

  function allScheduled() {
    const seen = new Set();
    return state.semesters.flatMap(semester => semester.courses).filter(code => {
      if (seen.has(code)) return false;
      seen.add(code);
      return byCode.has(code);
    });
  }

  function countCredits(codes) {
    return codes.reduce((total, code) => total + (byCode.get(code)?.credits || 0), 0);
  }

  function courseTag(course) {
    if (course.type === 'required') return '<span class="course-tag mandatory">Mandatory</span>';
    if (course.type === 'thesis') return `<span class="course-tag thesis">${escapeHtml(course.sourceGroup === 'Project' ? 'Project' : 'Thesis')}</span>`;
    if (course.recommended) return '<span class="course-tag foundation">Recommended</span>';
    return '<span class="course-tag">' + escapeHtml(course.sourceGroup || 'Elective') + '</span>';
  }

  function getOffering(course, term = primaryTerm) {
    return course?.offerings?.[term] || null;
  }

  function matchesOfferingFilter(course, filter, term = primaryTerm) {
    if (filter === 'all') return true;
    const status = getOffering(course, term)?.offered;
    if (filter === 'offered') return status === true;
    if (filter === 'not-offered') return status === false;
    return true;
  }

  function shortDay(day) {
    return ({ Saturday: 'Sat', Sunday: 'Sun', Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu', Friday: 'Fri' })[day] || day;
  }

  function sectionSlotKey(section) {
    if (!section || !section.day || section.day === 'N/A' || !section.time || section.time === 'N/A') return null;
    return `${section.day}|${section.time}`;
  }

  function parseTimeMinutes(timeStr) {
    const match = String(timeStr || '').trim().match(/^(\d{1,2}):(\d{2})\s*(am|pm)$/i);
    if (!match) return null;
    let hours = Number(match[1]);
    const minutes = Number(match[2]);
    const meridiem = match[3].toLowerCase();
    if (meridiem === 'pm' && hours !== 12) hours += 12;
    if (meridiem === 'am' && hours === 12) hours = 0;
    return hours * 60 + minutes;
  }

  function formatSlotShort(day, time) {
    if (!day || day === 'N/A') return time && time !== 'N/A' ? `${time} (day TBA)` : 'No fixed slot';
    return time && time !== 'N/A' ? `${shortDay(day)} ${time}` : shortDay(day);
  }

  function teacherDisplayName(section) {
    const base = section?.facultyName || section?.faculty || 'Faculty TBA';
    const secMatch = String(section?.faculty || '').match(/\((Sec\s*\d+)\)/i);
    if (secMatch && !base.toLowerCase().includes(secMatch[1].toLowerCase())) {
      return `${base} · ${secMatch[1]}`;
    }
    return base;
  }

  function groupSectionsBySlot(offering) {
    const slotsMap = new Map();
    const flexMap = new Map();
    if (!offering || offering.offered !== true || !Array.isArray(offering.sections)) {
      return { slots: [], flexible: [] };
    }
    for (const section of offering.sections) {
      const teacher = {
        short: section.faculty || section.facultyName || 'TBA',
        name: teacherDisplayName(section)
      };
      const key = sectionSlotKey(section);
      if (key) {
        if (!slotsMap.has(key)) {
          slotsMap.set(key, {
            key,
            day: section.day,
            time: section.time,
            label: formatSlotShort(section.day, section.time),
            teachers: []
          });
        }
        const entry = slotsMap.get(key);
        if (!entry.teachers.some(existing => existing.name === teacher.name)) {
          entry.teachers.push(teacher);
        }
      } else {
        const flexTime = section.time && section.time !== 'N/A' ? section.time : 'N/A';
        const flexKey = `N/A|${flexTime}`;
        if (!flexMap.has(flexKey)) {
          flexMap.set(flexKey, {
            key: flexKey,
            day: 'N/A',
            time: flexTime,
            label: formatSlotShort('N/A', flexTime),
            teachers: []
          });
        }
        const entry = flexMap.get(flexKey);
        if (!entry.teachers.some(existing => existing.name === teacher.name)) {
          entry.teachers.push(teacher);
        }
      }
    }
    const slots = [...slotsMap.values()].sort((a, b) => {
      const dayDiff = WEEK_DAYS.indexOf(a.day) - WEEK_DAYS.indexOf(b.day);
      if (dayDiff !== 0) return dayDiff;
      return (parseTimeMinutes(a.time) ?? 9999) - (parseTimeMinutes(b.time) ?? 9999);
    });
    const flexible = [...flexMap.values()].sort((a, b) => (parseTimeMinutes(a.time) ?? 9999) - (parseTimeMinutes(b.time) ?? 9999));
    return { slots, flexible };
  }

  function sectionTeachersLabel(slot) {
    if (!slot || !Array.isArray(slot.teachers) || !slot.teachers.length) return 'Faculty TBA';
    return slot.teachers.map(teacher => teacher.name).join(', ');
  }

  function allTimeRows(term = primaryTerm) {
    const times = new Set();
    for (const course of DATA.courses) {
      const offering = getOffering(course, term);
      if (!offering || offering.offered !== true) continue;
      for (const slot of groupSectionsBySlot(offering).slots) {
        if (slot.time && slot.time !== 'N/A') times.add(slot.time);
      }
    }
    if (!times.size) return ['2:00pm', '6:30pm'];
    return [...times].sort((a, b) => (parseTimeMinutes(a) ?? 9999) - (parseTimeMinutes(b) ?? 9999));
  }

  function formatCompactSchedule(offering) {
    if (!offering || offering.offered !== true || !Array.isArray(offering.sections)) return '';
    const { slots } = groupSectionsBySlot(offering);
    if (!slots.length) return 'N/A slot';
    return slots.map(slot => slot.label).join(' / ');
  }

  function formatFullSchedule(offering) {
    if (!offering) return '—';
    if (offering.offered === false) return 'Not offered';
    if (offering.offered === 'check') return 'Check BBS';
    const { slots, flexible } = groupSectionsBySlot(offering);
    const all = [...slots, ...flexible];
    if (!all.length) return offering.faculty || 'Offered';
    return all.map(slot => `${slot.label}: ${sectionTeachersLabel(slot)}`).join(' · ');
  }

  function renderScheduleRowsHtml(offering, options = {}) {
    const { activeSlotKey = null, showActiveTag = false, compact = false } = options;
    if (!offering || offering.offered !== true) return '';
    const { slots, flexible } = groupSectionsBySlot(offering);
    const entries = [...slots, ...flexible];
    if (!entries.length) {
      return offering.faculty
        ? `<div class="course-schedule-row"><span class="course-schedule-teachers">${escapeHtml(offering.faculty)}</span></div>`
        : '';
    }
    return entries.map(entry => {
      const isTimed = entry.day !== 'N/A';
      const isActive = showActiveTag && isTimed && activeSlotKey === entry.key;
      const isAlt = showActiveTag && isTimed && activeSlotKey && activeSlotKey !== entry.key;
      const rowClass = `course-schedule-row${compact ? ' is-compact' : ''}${isActive ? ' is-active-slot' : ''}${isAlt ? ' is-alt-slot' : ''}`;
      const timeLabel = isActive ? `${entry.label} · Active` : entry.label;
      return `<div class="${rowClass}"><span class="course-schedule-time">${escapeHtml(timeLabel)}</span><span class="course-schedule-teachers">${escapeHtml(sectionTeachersLabel(entry))}</span></div>`;
    }).join('');
  }

  function offeringStatusBadge(course, term = primaryTerm, verbose = false) {
    const offering = getOffering(course, term);
    const shortTerm = knownTermShort.get(term) || term;
    if (!offering) return '';
    if (offering.offered === true) return `<span class="offering-badge is-offered">${escapeHtml(verbose ? `Offered (${shortTerm})` : shortTerm)}</span>`;
    if (offering.offered === false) return `<span class="offering-badge is-not-offered">${escapeHtml(verbose ? `Not in ${shortTerm}` : `Not in ${shortTerm}`)}</span>`;
    if (offering.offered === 'check') return '<span class="offering-badge is-check">Check BBS</span>';
    return '';
  }

  function hasZeroConflictAssignment(timedCourses) {
    function canAssign(index, used) {
      if (index === timedCourses.length) return true;
      for (const slot of timedCourses[index].slots) {
        if (!used.has(slot.key)) {
          used.add(slot.key);
          if (canAssign(index + 1, used)) return true;
          used.delete(slot.key);
        }
      }
      return false;
    }
    return timedCourses.length <= 1 || canAssign(0, new Set());
  }

  function resolveSemesterSectionChoices(semester) {
    const result = {
      assignments: new Map(),
      flexibleItems: [],
      slotMap: new Map(),
      conflictSlots: new Set(),
      conflictPairs: [],
      canResolveBySwitching: false,
      hasPinnedChoice: false
    };
    if (!semester || !knownTermSet.has(semester.term)) return result;

    const timedItems = [];
    const selectedSections = state.selectedSections || {};
    for (const code of semester.courses) {
      const course = byCode.get(code);
      if (!course) continue;
      const offering = getOffering(course, semester.term);
      if (!offering || offering.offered !== true) continue;
      const { slots, flexible } = groupSectionsBySlot(offering);
      if (flexible.length) {
        for (const flex of flexible) {
          result.flexibleItems.push({ code, course, offering, slot: flex });
        }
      }
      if (!slots.length) continue;
      const pinnedKey = selectedSections[code];
      const matchedPinned = pinnedKey && slots.some(slot => slot.key === pinnedKey) ? pinnedKey : null;
      if (matchedPinned) result.hasPinnedChoice = true;
      timedItems.push({ code, course, offering, slots, flexible, pinnedKey: matchedPinned });
    }

    // Choose slots for unpinned courses while honoring pinned ones.
    const chosen = new Map();
    const usedCounts = new Map();
    const pinnedItems = timedItems.filter(item => item.pinnedKey);
    const unpinnedItems = timedItems.filter(item => !item.pinnedKey).sort((a, b) => a.slots.length - b.slots.length);

    for (const item of pinnedItems) {
      chosen.set(item.code, item.pinnedKey);
      usedCounts.set(item.pinnedKey, (usedCounts.get(item.pinnedKey) || 0) + 1);
    }

    let bestAssignment = null;
    let bestScore = Infinity;
    function search(index, clashScore) {
      if (clashScore >= bestScore) return;
      if (index === unpinnedItems.length) {
        bestScore = clashScore;
        bestAssignment = new Map(chosen);
        return;
      }
      const item = unpinnedItems[index];
      for (const slot of item.slots) {
        const currentCount = usedCounts.get(slot.key) || 0;
        chosen.set(item.code, slot.key);
        usedCounts.set(slot.key, currentCount + 1);
        search(index + 1, clashScore + currentCount);
        if (bestScore === 0) return;
        usedCounts.set(slot.key, currentCount);
        chosen.delete(item.code);
      }
    }
    search(0, 0);

    const finalChoice = bestAssignment || chosen;
    for (const item of timedItems) {
      const slotKey = finalChoice.get(item.code) || item.slots[0].key;
      const activeSlot = item.slots.find(slot => slot.key === slotKey) || item.slots[0];
      const entry = {
        code: item.code,
        course: item.course,
        offering: item.offering,
        slotKey: activeSlot.key,
        slot: activeSlot,
        slots: item.slots,
        flexible: item.flexible,
        pinned: Boolean(item.pinnedKey)
      };
      result.assignments.set(item.code, entry);
      if (!result.slotMap.has(activeSlot.key)) result.slotMap.set(activeSlot.key, []);
      result.slotMap.get(activeSlot.key).push(entry);
    }

    for (const [slotKey, entries] of result.slotMap.entries()) {
      const uniqueCodes = [...new Set(entries.map(item => item.code))];
      if (uniqueCodes.length > 1) {
        result.conflictSlots.add(slotKey);
        const [day, time] = slotKey.split('|');
        result.conflictPairs.push({ slotKey, label: formatSlotShort(day, time), codes: uniqueCodes });
      }
    }

    if (result.conflictSlots.size > 0) {
      result.canResolveBySwitching = hasZeroConflictAssignment(timedItems);
    }
    return result;
  }

  function findSemesterScheduleIssues(semester) {
    const issues = { notOffered: [], checkBbs: [], hasTimeClash: false, clashDetails: [], canResolveBySwitching: false };
    if (!semester || !knownTermSet.has(semester.term)) return issues;
    for (const code of semester.courses) {
      const course = byCode.get(code);
      if (!course) continue;
      const offering = getOffering(course, semester.term);
      if (!offering || offering.offered === false) {
        issues.notOffered.push(code);
      } else if (offering.offered === 'check') {
        issues.checkBbs.push(code);
      }
    }
    const resolved = resolveSemesterSectionChoices(semester);
    if (resolved.conflictPairs.length) {
      issues.hasTimeClash = true;
      issues.canResolveBySwitching = resolved.canResolveBySwitching;
      issues.clashDetails = resolved.conflictPairs.map(pair => `${pair.codes.join(' & ')} (${pair.label})`);
    }
    return issues;
  }

  function renderCatalog() {
    const search = ($('#course-search').value || '').trim().toLowerCase();
    const items = DATA.courses.filter(course => {
      if (!isVisible(course)) return false;
      if (catalogFilter === 'datascience' && course.type !== 'datascience') return false;
      if (catalogFilter === 'recommended' && !(course.type === 'datascience' && course.recommended)) return false;
      if (!matchesOfferingFilter(course, offeringFilter)) return false;
      if (search) {
        const topics = Object.keys(course.topics || {}).map(id => topicById[id]?.name || id).join(' ');
        const offering = getOffering(course);
        const offeringText = offering ? `${offering.faculty || ''} ${formatFullSchedule(offering)}` : '';
        const haystack = `${course.code} ${course.title} ${course.role} ${course.sourceGroup} ${topics} ${offeringText}`.toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    });
    const groups = [
      ['Data Science electives', items.filter(course => course.type === 'datascience')],
      ['Outside courses', items.filter(course => course.type === 'outside')],
      ['Mandatory, thesis & project', items.filter(course => course.type === 'required' || course.type === 'thesis')]
    ].filter(([, courses]) => courses.length);
    $('#catalog-count').textContent = `${items.length} courses`;
    if (!items.length) {
      $('#catalog-list').innerHTML = '<p class="empty-message">No courses match those filters. Try clearing your search or changing the offering filter.</p>';
      return;
    }
    $('#catalog-list').innerHTML = groups.map(([label, courses]) => `
      <div class="catalog-group-label">${escapeHtml(label)}</div>
      ${courses.map(course => {
        const location = currentLocation(course.code);
        const offering = getOffering(course);
        const badge = offeringStatusBadge(course);
        const status = location === null
          ? (course.type === 'datascience' && course.recommended ? '<span class="inline-status recommended">Recommended</span>' : '')
          : `<span class="inline-status">S${location + 1}</span>`;
        const metaHtml = [
          `<span>${escapeHtml(course.sourceGroup || course.category)}</span>`,
          badge
        ].filter(Boolean).join('');
        const scheduleHtml = offering?.offered === true
          ? `<span class="course-option-schedule">${renderScheduleRowsHtml(offering, { compact: true })}</span>`
          : offering?.offered === 'check'
            ? '<span class="course-option-schedule"><span class="course-schedule-note">Confirm faculty &amp; routine with BBS</span></span>'
            : '';
        return `<button type="button" class="course-option${selectedCourses.has(course.code) ? ' is-selected' : ''}" data-open-course="${escapeHtml(course.code)}" draggable="true" data-drag-code="${escapeHtml(course.code)}">
          <span class="course-option-copy"><span class="course-option-code">${escapeHtml(course.code)} · ${course.credits} cr</span><span class="course-option-title">${escapeHtml(course.title)}</span><span class="course-option-meta">${metaHtml}</span>${scheduleHtml}</span>${status}
        </button>`;
      }).join('')}
    `).join('');
  }

  function renderBoard() {
    $('#semester-grid').innerHTML = state.semesters.map((semester, index) => {
      const credits = countCredits(semester.courses);
      const term = semester.term || defaultTermForIndex(index);
      const termKnown = knownTermSet.has(term);
      const shortTerm = knownTermShort.get(term) || term;
      const resolved = termKnown ? resolveSemesterSectionChoices(semester) : null;
      const conflictCodes = new Set();
      if (resolved) {
        for (const pair of resolved.conflictPairs) {
          pair.codes.forEach(code => conflictCodes.add(code));
        }
      }
      const coursesHtml = semester.courses.length ? semester.courses.map(code => {
        const course = byCode.get(code);
        if (!course) return '';
        let offeringTag = '';
        let scheduleBlock = '';
        const isConflict = conflictCodes.has(code);
        if (termKnown) {
          const offering = getOffering(course, term);
          const assigned = resolved?.assignments.get(code) || null;
          if (offering?.offered === true) {
            const slotSummary = assigned ? assigned.slot.label : formatCompactSchedule(offering);
            offeringTag = isConflict
              ? `<span class="course-tag offering-conflict">Clash · ${escapeHtml(slotSummary)}</span>`
              : `<span class="course-tag offering-ok">${escapeHtml(slotSummary ? `${shortTerm} · ${slotSummary}` : `Offered ${shortTerm}`)}</span>`;
            const showActiveTag = Boolean(assigned && assigned.slots.length > 1);
            scheduleBlock = `<div class="planned-course-schedule">${renderScheduleRowsHtml(offering, { activeSlotKey: assigned?.slotKey || null, showActiveTag })}</div>`;
          } else if (offering?.offered === 'check') {
            offeringTag = `<span class="course-tag offering-check">Check BBS (${escapeHtml(shortTerm)})</span>`;
            scheduleBlock = `<div class="planned-course-schedule"><div class="course-schedule-row"><span class="course-schedule-note">Confirm schedule with Business School</span></div></div>`;
          } else {
            offeringTag = `<span class="course-tag offering-miss">Not in ${escapeHtml(shortTerm)}</span>`;
          }
        }
        return `<article class="planned-course is-planned${selectedCourses.has(code) ? ' is-selected' : ''}${isConflict ? ' is-conflict' : ''}" draggable="true" data-drag-code="${escapeHtml(code)}">
          <button class="planned-course-main" type="button" data-select-course="${escapeHtml(code)}" aria-pressed="${selectedCourses.has(code)}" aria-label="Select ${escapeHtml(code)} ${escapeHtml(course.title)}"><b>${escapeHtml(code)} · ${course.credits} cr</b><span>${escapeHtml(course.title)}</span></button>
          <div class="planned-course-actions"><button class="course-detail-action" type="button" data-course-details="${escapeHtml(code)}">Details</button><button class="course-remove" type="button" data-remove-course="${escapeHtml(code)}" aria-label="Remove ${escapeHtml(code)} from plan" title="Remove from plan">×</button></div>
          <div class="planned-course-tags">${courseTag(course)}${offeringTag}</div>
          ${scheduleBlock}
        </article>`;
      }).join('') : '<div class="semester-empty">Drag or add a course here</div>';
      const last = index === state.semesters.length - 1;
      const removeButton = last && state.semesters.length > 1 ? `<button class="remove-semester" type="button" data-remove-semester="${index}" aria-label="Remove empty semester ${index + 1}" ${semester.courses.length ? 'disabled title="Move courses out before removing this semester"' : 'title="Remove this empty semester"'}>×</button>` : '';
      const termSelect = `<select class="term-select" data-term="${index}" aria-label="Semester ${index + 1} calendar term">${termOptions.map(option => `<option value="${escapeHtml(option)}" ${option === term ? 'selected' : ''}>${escapeHtml(option)}</option>`).join('')}</select>`;
      return `<section class="semester" data-semester="${index}" aria-label="Semester ${index + 1} (${term}), ${credits} credits">
        <header class="semester-head"><div class="semester-head-top"><b>Semester ${index + 1}</b><div class="semester-head-tools"><label class="cap-control">cap <input type="number" min="0" max="36" step="1" value="${semester.cap}" data-cap="${index}" aria-label="Semester ${index + 1} credit warning cap"> cr</label>${removeButton}</div></div><div class="semester-head-sub">${termSelect}<span>${credits} credits planned</span></div></header>
        <div class="semester-courses" data-drop-target="${index}">${coursesHtml}</div>
      </section>`;
    }).join('');
    const total = countCredits(allScheduled());
    $('#board-total').textContent = `${total} credits across ${state.semesters.length} semesters`;
    $$('.semester-courses').forEach(zone => {
      zone.addEventListener('dragover', event => { event.preventDefault(); zone.closest('.semester').classList.add('is-drop-target'); });
      zone.addEventListener('dragleave', event => { if (!zone.contains(event.relatedTarget)) zone.closest('.semester').classList.remove('is-drop-target'); });
      zone.addEventListener('drop', event => {
        event.preventDefault();
        zone.closest('.semester').classList.remove('is-drop-target');
        const code = event.dataTransfer.getData('text/course') || draggingCode;
        if (code) moveCourse(code, Number(zone.dataset.dropTarget));
      });
    });
  }

  function defaultWeekSemesterIndex() {
    const knownIndex = state.semesters.findIndex(sem => knownTermSet.has(sem.term));
    return knownIndex >= 0 ? knownIndex : 0;
  }

  function renderWeekPlan() {
    const select = $('#week-semester-select');
    const gridWrap = $('#week-grid-wrap');
    const flexStrip = $('#week-flexible-strip');
    const statusEl = $('#week-conflict-status');
    const subtitleEl = $('#week-plan-subtitle');
    if (!select || !gridWrap || !flexStrip || !statusEl || !subtitleEl) return;

    if (weekSemesterIndex === null || weekSemesterIndex < 0 || weekSemesterIndex >= state.semesters.length) {
      weekSemesterIndex = defaultWeekSemesterIndex();
    }

    select.innerHTML = state.semesters.map((sem, index) => {
      const term = sem.term || defaultTermForIndex(index);
      const count = sem.courses.length;
      return `<option value="${index}" ${index === weekSemesterIndex ? 'selected' : ''}>S${index + 1} · ${escapeHtml(term)} (${count})</option>`;
    }).join('');

    $$('[data-week-scope]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.weekScope === weekScope));
    });

    const semester = state.semesters[weekSemesterIndex];
    const term = semester?.term || defaultTermForIndex(weekSemesterIndex);
    const termKnown = knownTermSet.has(term);
    const routineTerm = termKnown ? term : primaryTerm;
    const semLabel = `S${weekSemesterIndex + 1}`;
    const shortTerm = knownTermShort.get(routineTerm) || routineTerm;
    const resolved = termKnown ? resolveSemesterSectionChoices(semester) : null;
    const timeRows = allTimeRows(routineTerm);

    // Status & subtitle
    if (weekScope === 'plan' && !termKnown) {
      subtitleEl.textContent = `${semLabel} is set to ${term}, which does not have a published weekly routine yet. Switch to All Sp 27 or choose a ${primaryTerm} semester.`;
      statusEl.className = 'week-conflict-status is-muted';
      statusEl.textContent = `No published routine for ${term}`;
      gridWrap.innerHTML = `<div class="week-empty-state"><p><b>No weekly routine published for ${escapeHtml(term)}.</b> You can preview the published ${escapeHtml(primaryTerm)} schedule or pick your ${escapeHtml(primaryTerm)} semester.</p><button type="button" class="button button-outline button-small" data-week-switch-all>Show all ${escapeHtml(shortTerm)} classes</button></div>`;
      flexStrip.hidden = true;
      flexStrip.innerHTML = '';
      return;
    }

    if (weekScope === 'plan') {
      const activeCount = resolved.assignments.size;
      const conflictCount = resolved.conflictPairs.length;
      const pinnedNote = resolved.hasPinnedChoice ? ' Custom section choices are pinned.' : '';
      subtitleEl.textContent = `Showing Semester ${weekSemesterIndex + 1} (${term}) across Saturday–Friday (Bangladesh weekend: Fri–Sat). Click any dashed alternate section to switch.${pinnedNote}`;
      if (!activeCount) {
        statusEl.className = 'week-conflict-status is-muted';
        statusEl.textContent = `No fixed weekly classes in ${semLabel}`;
      } else if (conflictCount === 0) {
        statusEl.className = 'week-conflict-status ok';
        statusEl.textContent = `No time conflicts · ${activeCount} timed course${activeCount === 1 ? '' : 's'}`;
      } else if (resolved.canResolveBySwitching) {
        const details = resolved.conflictPairs.map(pair => `${pair.codes.join(' & ')} (${pair.label})`).join('; ');
        statusEl.className = 'week-conflict-status warning';
        statusEl.innerHTML = `<span>${conflictCount} conflict${conflictCount === 1 ? '' : 's'}: ${escapeHtml(details)} · switch section to resolve</span>${resolved.hasPinnedChoice ? ' <button type="button" class="week-reset-btn" data-reset-sections>Reset auto</button>' : ''}`;
      } else {
        const details = resolved.conflictPairs.map(pair => `${pair.codes.join(' & ')} (${pair.label})`).join('; ');
        statusEl.className = 'week-conflict-status error';
        statusEl.textContent = `${conflictCount} conflict${conflictCount === 1 ? '' : 's'}: ${details}`;
      }
    } else {
      const offeredCount = DATA.courses.filter(course => getOffering(course, routineTerm)?.offered === true).length;
      subtitleEl.textContent = termKnown
        ? `Showing all ${offeredCount} offered ${routineTerm} courses. Solid green cards are active in ${semLabel}; dashed cards show alternates; muted cards preview other offerings and flag clashes with ${semLabel}.`
        : `Showing all ${offeredCount} offered ${routineTerm} courses. ${semLabel} (${term}) has no published routine yet, so no active semester clashes are highlighted.`;
      if (termKnown && resolved.conflictPairs.length > 0) {
        const details = resolved.conflictPairs.map(pair => `${pair.codes.join(' & ')} (${pair.label})`).join('; ');
        statusEl.className = resolved.canResolveBySwitching ? 'week-conflict-status warning' : 'week-conflict-status error';
        statusEl.innerHTML = `<span>${semLabel} has ${resolved.conflictPairs.length} conflict${resolved.conflictPairs.length === 1 ? '' : 's'}: ${escapeHtml(details)}</span>${resolved.hasPinnedChoice ? ' <button type="button" class="week-reset-btn" data-reset-sections>Reset auto</button>' : ''}`;
      } else {
        statusEl.className = 'week-conflict-status is-muted';
        statusEl.textContent = `${offeredCount} courses in ${shortTerm}`;
      }
    }

    // Build cell buckets: slotKey -> HTML card array
    const cellActiveCards = new Map();
    const cellAltCards = new Map();
    const cellPreviewCards = new Map();
    const pushCard = (map, key, html) => {
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(html);
    };

    const activeBySlot = resolved ? resolved.slotMap : new Map();

    if (weekScope === 'plan') {
      for (const entry of resolved.assignments.values()) {
        const isConflict = resolved.conflictSlots.has(entry.slotKey);
        const isSelected = selectedCourses.has(entry.code);
        const isMulti = entry.slots.length > 1;
        const badgeText = isConflict
          ? 'Conflict'
          : (entry.pinned ? 'Pinned' : (isMulti ? 'Active · alt available' : 'Active'));
        const cardHtml = `<article class="week-card is-active${isConflict ? ' is-conflict' : ''}${isSelected ? ' is-selected' : ''}">
          <button type="button" class="week-card-main" data-select-course="${escapeHtml(entry.code)}" aria-pressed="${isSelected}" aria-label="Select ${escapeHtml(entry.code)} ${escapeHtml(entry.course.title)}">
            <span class="week-card-top"><b>${escapeHtml(entry.code)}</b><span class="week-card-pill${isConflict ? ' is-conflict' : ''}">${escapeHtml(badgeText)}</span></span>
            <span class="week-card-title">${escapeHtml(entry.course.short || entry.course.title)}</span>
            <span class="week-card-teachers">${escapeHtml(sectionTeachersLabel(entry.slot))}</span>
          </button>
          <button type="button" class="week-card-details" data-course-details="${escapeHtml(entry.code)}" aria-label="Details for ${escapeHtml(entry.code)}">Details</button>
        </article>`;
        pushCard(cellActiveCards, entry.slotKey, cardHtml);

        for (const altSlot of entry.slots) {
          if (altSlot.key === entry.slotKey) continue;
          const clashesWith = (activeBySlot.get(altSlot.key) || []).filter(other => other.code !== entry.code).map(other => other.code);
          const willClash = clashesWith.length > 0;
          const altHint = willClash ? `Clashes with ${clashesWith.join(', ')}` : 'Alt · click to switch';
          const altHtml = `<button type="button" class="week-card is-alt${willClash ? ' will-clash' : ''}" data-pick-section-course="${escapeHtml(entry.code)}" data-pick-section-slot="${escapeHtml(altSlot.key)}" title="Switch ${escapeHtml(entry.code)} to ${escapeHtml(altSlot.label)}">
            <span class="week-card-top"><b>${escapeHtml(entry.code)}</b><span class="week-card-pill is-alt${willClash ? ' will-clash' : ''}">${escapeHtml(altHint)}</span></span>
            <span class="week-card-title">${escapeHtml(entry.course.short || entry.course.title)}</span>
            <span class="week-card-teachers">${escapeHtml(sectionTeachersLabel(altSlot))}</span>
          </button>`;
          pushCard(cellAltCards, altSlot.key, altHtml);
        }
      }
    } else {
      const activeCodesInSem = new Set(resolved ? [...resolved.assignments.keys()] : []);
      for (const course of DATA.courses) {
        const offering = getOffering(course, routineTerm);
        if (!offering || offering.offered !== true) continue;
        const { slots } = groupSectionsBySlot(offering);
        if (!slots.length) continue;
        const isInSem = activeCodesInSem.has(course.code);
        const assigned = isInSem ? resolved.assignments.get(course.code) : null;
        const isSelected = selectedCourses.has(course.code);
        for (const slot of slots) {
          if (isInSem && assigned && slot.key === assigned.slotKey) {
            const isConflict = resolved.conflictSlots.has(slot.key);
            const badgeText = isConflict ? 'Conflict' : `In ${semLabel}`;
            const cardHtml = `<article class="week-card is-active${isConflict ? ' is-conflict' : ''}${isSelected ? ' is-selected' : ''}">
              <button type="button" class="week-card-main" data-select-course="${escapeHtml(course.code)}" aria-pressed="${isSelected}">
                <span class="week-card-top"><b>${escapeHtml(course.code)}</b><span class="week-card-pill${isConflict ? ' is-conflict' : ''}">${escapeHtml(badgeText)}</span></span>
                <span class="week-card-title">${escapeHtml(course.short || course.title)}</span>
                <span class="week-card-teachers">${escapeHtml(sectionTeachersLabel(slot))}</span>
              </button>
              <button type="button" class="week-card-details" data-course-details="${escapeHtml(course.code)}" aria-label="Details for ${escapeHtml(course.code)}">Details</button>
            </article>`;
            pushCard(cellActiveCards, slot.key, cardHtml);
          } else if (isInSem && assigned) {
            const clashesWith = (activeBySlot.get(slot.key) || []).filter(other => other.code !== course.code).map(other => other.code);
            const willClash = clashesWith.length > 0;
            const altHint = willClash ? `Clashes w/ ${clashesWith.join(', ')}` : `Alt · ${semLabel}`;
            const altHtml = `<button type="button" class="week-card is-alt${willClash ? ' will-clash' : ''}" data-pick-section-course="${escapeHtml(course.code)}" data-pick-section-slot="${escapeHtml(slot.key)}" title="Switch ${escapeHtml(course.code)} to ${escapeHtml(slot.label)}">
              <span class="week-card-top"><b>${escapeHtml(course.code)}</b><span class="week-card-pill is-alt${willClash ? ' will-clash' : ''}">${escapeHtml(altHint)}</span></span>
              <span class="week-card-title">${escapeHtml(course.short || course.title)}</span>
              <span class="week-card-teachers">${escapeHtml(sectionTeachersLabel(slot))}</span>
            </button>`;
            pushCard(cellAltCards, slot.key, altHtml);
          } else {
            const clashesWith = (activeBySlot.get(slot.key) || []).map(other => other.code);
            const willClash = clashesWith.length > 0;
            const previewPill = willClash ? `Clashes w/ ${clashesWith.join(', ')}` : 'Preview';
            const previewHtml = `<article class="week-card is-preview${willClash ? ' will-clash' : ''}${isSelected ? ' is-selected' : ''}">
              <button type="button" class="week-card-main" data-select-course="${escapeHtml(course.code)}" aria-pressed="${isSelected}">
                <span class="week-card-top"><b>${escapeHtml(course.code)}</b><span class="week-card-pill is-preview${willClash ? ' will-clash' : ''}">${escapeHtml(previewPill)}</span></span>
                <span class="week-card-title">${escapeHtml(course.short || course.title)}</span>
                <span class="week-card-teachers">${escapeHtml(sectionTeachersLabel(slot))}</span>
              </button>
              <button type="button" class="week-card-details" data-course-details="${escapeHtml(course.code)}" aria-label="Details for ${escapeHtml(course.code)}">Details</button>
            </article>`;
            pushCard(cellPreviewCards, slot.key, previewHtml);
          }
        }
      }
    }

    const headCols = WEEK_DAYS.map(day => {
      const isWeekend = WEEKEND_DAYS.has(day);
      const badge = isWeekend ? '<span class="week-day-badge">Weekend</span>' : '';
      const sub = day === 'Friday' ? '<span class="week-day-note">No classes</span>' : '';
      return `<th scope="col" class="${isWeekend ? 'is-weekend' : ''}"><span>${escapeHtml(shortDay(day))}</span>${badge}${sub}</th>`;
    }).join('');

    const bodyRows = timeRows.map(time => {
      const cells = WEEK_DAYS.map(day => {
        const key = `${day}|${time}`;
        const isWeekend = WEEKEND_DAYS.has(day);
        const activeList = cellActiveCards.get(key) || [];
        const altList = cellAltCards.get(key) || [];
        const previewList = cellPreviewCards.get(key) || [];
        const conflictPair = resolved?.conflictPairs.find(pair => pair.slotKey === key) || null;
        const hasConflict = Boolean(conflictPair);
        const banner = hasConflict
          ? `<div class="week-cell-conflict" role="alert">Conflict: ${escapeHtml(conflictPair.codes.join(' & '))}</div>`
          : '';
        const content = banner + activeList.join('') + altList.join('') + previewList.join('');
        const emptyLabel = day === 'Friday'
          ? '<span class="week-cell-empty">Off day</span>'
          : '<span class="week-cell-empty">—</span>';
        return `<td class="week-cell${isWeekend ? ' is-weekend' : ''}${hasConflict ? ' has-conflict' : ''}">${content || emptyLabel}</td>`;
      }).join('');
      return `<tr><th scope="row" class="week-time-col">${escapeHtml(time)}</th>${cells}</tr>`;
    }).join('');

    gridWrap.innerHTML = `<table class="week-grid"><thead><tr><th scope="col" class="week-time-head">Time</th>${headCols}</tr></thead><tbody>${bodyRows}</tbody></table>`;

    // Flexible / N/A day strip (e.g. CSE700, CSE700A, CSE700B, CSE798)
    let flexList = [];
    if (weekScope === 'plan' && resolved) {
      flexList = resolved.flexibleItems;
    } else {
      for (const course of DATA.courses) {
        const offering = getOffering(course, routineTerm);
        if (!offering || offering.offered !== true) continue;
        for (const flex of groupSectionsBySlot(offering).flexible) {
          flexList.push({ code: course.code, course, offering, slot: flex });
        }
      }
    }

    if (flexList.length) {
      const uniqueFlex = new Map();
      for (const item of flexList) {
        if (!uniqueFlex.has(item.code)) {
          uniqueFlex.set(item.code, { code: item.code, course: item.course, offering: item.offering, labels: [] });
        }
        uniqueFlex.get(item.code).labels.push(`${item.slot.label} · ${sectionTeachersLabel(item.slot)}`);
      }
      flexStrip.hidden = false;
      flexStrip.innerHTML = `<div class="week-flexible-head"><b>No fixed weekly day</b><span>Thesis, project, or TBA-day items in ${escapeHtml(weekScope === 'plan' ? semLabel : shortTerm)}</span></div>
        <div class="week-flexible-list">${[...uniqueFlex.values()].map(item => `<div class="week-flex-item${selectedCourses.has(item.code) ? ' is-selected' : ''}">
          <div class="week-flex-copy"><b>${escapeHtml(item.code)} · ${item.course.credits} cr</b><span>${escapeHtml(item.course.title)}</span><small>${escapeHtml(item.labels.join(' / '))}</small></div>
          <button type="button" class="week-card-details" data-course-details="${escapeHtml(item.code)}">Details</button>
        </div>`).join('')}</div>`;
    } else {
      flexStrip.hidden = true;
      flexStrip.innerHTML = '';
    }
  }

  function scheduledPairs() {
    const electives = allScheduled().map(code => byCode.get(code)).filter(course => course && (course.type === 'datascience' || course.type === 'outside'));
    const pairs = [];
    for (let i = 0; i < electives.length; i += 1) {
      for (let j = i + 1; j < electives.length; j += 1) {
        const shared = Object.keys(electives[i].topics || {}).filter(id => (electives[j].topics || {})[id]);
        if (shared.length >= 4) pairs.push({ a: electives[i], b: electives[j], shared });
      }
    }
    return pairs.sort((a, b) => b.shared.length - a.shared.length);
  }

  function renderSummary() {
    const codes = allScheduled();
    const electives = codes.map(code => byCode.get(code)).filter(course => course && (course.type === 'datascience' || course.type === 'outside'));
    const outside = electives.filter(course => course.type === 'outside').length;
    const credits = countCredits(codes);
    $('#summary-electives').textContent = `${electives.length} / ${DATA.program.electiveCount}`;
    $('#summary-credits').textContent = `${credits} / ${DATA.program.credits}`;
    $('#summary-outside').textContent = `${outside} / ${DATA.program.maxOutsideElectives}`;
    $('#summary-status').textContent = statusMessage || 'Saved in this browser';
    $('#outside-toggle').checked = state.showOutside;
    $('#validation-panel').innerHTML = buildValidationMessages(electives, outside, credits);
    const activePreset = state.preset;
    $$('[data-preset]').forEach(button => {
      const active = button.dataset.preset === activePreset;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function buildValidationMessages(electives, outside, credits) {
    const messages = [];
    if (electives.length < DATA.program.electiveCount) messages.push({ type: 'warning', title: 'Elective count', text: `${DATA.program.electiveCount - electives.length} more elective${DATA.program.electiveCount - electives.length === 1 ? '' : 's'} needed to reach seven.` });
    else if (electives.length > DATA.program.electiveCount) messages.push({ type: 'error', title: 'Elective count', text: `${electives.length - DATA.program.electiveCount} elective${electives.length - DATA.program.electiveCount === 1 ? '' : 's'} over the seven-course plan.` });
    else messages.push({ type: 'ok', title: 'Electives', text: 'Seven elective courses are placed.' });
    if (outside > DATA.program.maxOutsideElectives) messages.push({ type: 'error', title: 'Outside-elective limit', text: `${outside} outside electives selected; the programme allows up to two.` });
    else messages.push({ type: 'ok', title: 'Outside electives', text: `${outside} of ${DATA.program.maxOutsideElectives} used.` });
    if (credits < DATA.program.credits) messages.push({ type: 'warning', title: 'Degree credits', text: `${DATA.program.credits - credits} credits remain to reach 36.` });
    else if (credits > DATA.program.credits) messages.push({ type: 'error', title: 'Degree credits', text: `${credits - DATA.program.credits} credits above the 36-credit degree plan.` });
    else messages.push({ type: 'ok', title: 'Degree credits', text: '36 credits are placed.' });

    state.semesters.forEach((semester, index) => {
      const termCredits = countCredits(semester.courses);
      if (termCredits > semester.cap) messages.push({ type: 'warning', title: `Semester ${index + 1} load`, text: `${termCredits} credits planned against the ${semester.cap}-credit warning cap.` });
      const scheduleIssues = findSemesterScheduleIssues(semester);
      if (scheduleIssues.notOffered.length) {
        messages.push({ type: 'warning', title: `${semester.term} offering`, text: `${scheduleIssues.notOffered.join(', ')} ${scheduleIssues.notOffered.length === 1 ? 'is' : 'are'} not listed in the ${semester.term} course list.` });
      }
      if (scheduleIssues.checkBbs.length) {
        messages.push({ type: 'warning', title: `${semester.term} MBA offering`, text: `${scheduleIssues.checkBbs.join(', ')}: confirm ${semester.term} availability with the Business School (BBS).` });
      }
      if (scheduleIssues.hasTimeClash) {
        const clashText = scheduleIssues.canResolveBySwitching
          ? `Courses in Semester ${index + 1} (${semester.term}) have a class-time clash with your selected section: ${scheduleIssues.clashDetails.join('; ')}. Switch a section in the weekly timeline below to resolve it.`
          : `Courses in Semester ${index + 1} (${semester.term}) have an unavoidable class-time overlap: ${scheduleIssues.clashDetails.join('; ')}.`;
        messages.push({ type: 'warning', title: `${semester.term} routine clash`, text: clashText });
      }
    });

    const locations = new Map();
    state.semesters.forEach((semester, index) => semester.courses.forEach(code => locations.set(code, index)));
    if (locations.has('CSE700B')) {
      const b = locations.get('CSE700B');
      if (!locations.has('CSE791') || locations.get('CSE791') >= b) messages.push({ type: 'error', title: 'Thesis prerequisite', text: 'CSE791 must be placed before CSE700B.' });
    }
    if (locations.has('CSE700') && (locations.has('CSE700A') || locations.has('CSE700B'))) messages.push({ type: 'warning', title: 'Thesis choice', text: 'Choose the 12-credit thesis block or the split CSE700A/B path.' });
    if (locations.has('CSE798') && (locations.has('CSE700') || locations.has('CSE700A') || locations.has('CSE700B'))) messages.push({ type: 'warning', title: 'Thesis vs. Project', text: 'Choose either Thesis (CSE700 / CSE700A-B) for MSc or Project (CSE798) for M.Engg.' });
    if (locations.has('CSE700A') && locations.has('CSE700B') && locations.get('CSE700A') >= locations.get('CSE700B')) messages.push({ type: 'warning', title: 'Thesis sequence', text: 'Place CSE700A before CSE700B.' });

    for (const code of locations.keys()) {
      const course = byCode.get(code);
      (course?.officialPrerequisites || []).forEach(prereq => {
        if (code === 'CSE700B' && prereq === 'CSE791') return;
        if (!locations.has(prereq) || locations.get(prereq) >= locations.get(code)) {
          messages.push({ type: 'error', title: 'Course prerequisite', text: `${prereq} must be placed before ${code}.` });
        }
      });
      (course?.preparation || []).forEach(prep => {
        if (locations.has(prep) && locations.get(prep) > locations.get(code)) {
          messages.push({ type: 'warning', title: 'Suggested order', text: `${prep} is useful preparation for ${code}; consider moving it earlier.` });
        }
      });
    }

    const overlaps = scheduledPairs();
    if (overlaps.length) {
      const pair = overlaps[0];
      messages.push({ type: 'warning', title: 'Topic overlap', text: `${pair.a.code} and ${pair.b.code} share ${pair.shared.length} mapped topics: ${pair.shared.slice(0, 4).map(id => topicById[id]?.name || id).join(', ')}${pair.shared.length > 4 ? '…' : ''}.` });
    }
    return messages.map(message => `<div class="validation-message ${message.type}"><b>${escapeHtml(message.title)}</b>${escapeHtml(message.text)}</div>`).join('');
  }

  function renderAll() {
    renderSummary();
    renderCatalog();
    renderBoard();
    renderWeekPlan();
    renderExplorerViews();
    renderSupportingNotes();
    if ($('#course-dialog').open && dialogCode) renderCourseDialog(dialogCode, false);
  }

  function markCustom() { state.preset = null; }

  function moveCourse(code, semesterIndex) {
    if (!byCode.has(code) || !state.semesters[semesterIndex]) return;
    state.semesters.forEach(semester => { semester.courses = semester.courses.filter(existing => existing !== code); });
    state.semesters[semesterIndex].courses.push(code);
    markCustom();
    statusMessage = `${code} placed in semester ${semesterIndex + 1}`;
    saveState();
  }

  function removeCourse(code) {
    state.semesters.forEach(semester => { semester.courses = semester.courses.filter(existing => existing !== code); });
    markCustom();
    statusMessage = `${code} removed from the plan`;
    saveState();
  }

  function removeLastSemester(index) {
    if (index !== state.semesters.length - 1 || state.semesters.length <= 1) return;
    if (state.semesters[index].courses.length) { showToast('Move courses out before removing this semester.'); return; }
    state.semesters.pop();
    markCustom();
    statusMessage = `Semester removed · ${state.semesters.length} remain`;
    saveState();
  }

  function addSemester() {
    if (state.semesters.length >= 10) { showToast('The planner supports up to 10 semesters.'); return; }
    const lastTerm = state.semesters[state.semesters.length - 1]?.term;
    const term = nextTermAfter(lastTerm) || defaultTermForIndex(state.semesters.length);
    state.semesters.push({ cap: 12, term, courses: [] });
    markCustom();
    statusMessage = `Semester ${state.semesters.length} (${term}) added`;
    saveState();
    $('#planner').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function applyPreset(id) {
    const plan = DATA.plans.find(item => item.id === id);
    if (!plan) return;
    const next = stateFromPlan(plan);
    next.showOutside = state.showOutside;
    next.checks = state.checks;
    next.customTasks = state.customTasks;
    next.selectedCourses = [...selectedCourses];
    state = next;
    statusMessage = `${plan.name} loaded · saved in this browser`;
    saveState();
    showToast(`${plan.name} loaded. You can now edit the semester board.`);
  }

  function topicsFor(course) {
    return Object.keys(course.topics || {}).map(id => topicById[id]?.name || id);
  }

  function openCourse(code) {
    if (!byCode.has(code)) return;
    dialogCode = code;
    renderAll();
    renderCourseDialog(code, true);
  }

  function renderCourseDialog(code, open = true) {
    const course = byCode.get(code);
    if (!course) return;
    $('#dialog-category').textContent = course.type === 'outside' ? `${course.sourceGroup} · outside elective` : (course.type === 'datascience' ? `${course.category === 'found' || course.category === 'core' ? 'Data Science · foundation' : course.category === 'systems' ? 'Data Science · systems' : 'Data Science · advanced'}` : course.type === 'required' ? 'Mandatory course' : course.sourceGroup === 'Project' ? 'Project option' : 'Thesis option');
    const offeringRows = knownSemesters.map(sem => {
      const offering = getOffering(course, sem.id);
      if (!offering) return '';
      if (offering.offered === false) {
        return `<div class="dialog-offering-card is-not-offered"><b>${escapeHtml(sem.id)}</b><span>Not offered (absent from ${escapeHtml(sem.source)})</span></div>`;
      }
      if (offering.offered === 'check') {
        return `<div class="dialog-offering-card is-check"><b>${escapeHtml(sem.id)}</b><span>Business School (BBS) discretion</span><small>${escapeHtml(offering.note || 'Contact BBS for semester offering.')}</small></div>`;
      }
      const sectionsHtml = Array.isArray(offering.sections) && offering.sections.length
        ? `<ul>${offering.sections.map(sec => `<li>${escapeHtml(teacherDisplayName(sec))}: ${escapeHtml(sec.day === 'N/A' ? (sec.time && sec.time !== 'N/A' ? `No fixed day · ${sec.time}` : 'No fixed weekly slot') : `${sec.day} ${sec.time}`)}</li>`).join('')}</ul>`
        : '';
      return `<div class="dialog-offering-card is-offered"><b>${escapeHtml(sem.id)}</b><span>Offered${offering.faculty ? ` · ${escapeHtml(offering.faculty)}` : ''}</span>${sectionsHtml}${offering.note ? `<small>${escapeHtml(offering.note)}</small>` : ''}</div>`;
    }).join('');
    $('#course-detail').innerHTML = `
      <p class="dialog-course-code">${escapeHtml(course.code)} · ${course.credits} credits</p>
      <h2 class="dialog-course-title" id="dialog-title">${escapeHtml(course.title)}</h2>
      <p class="dialog-course-description">${escapeHtml(course.description)}</p>
      ${offeringRows ? `<div class="dialog-detail-row"><h4>Semester offerings</h4><div class="dialog-offering-list">${offeringRows}</div></div>` : ''}
      ${course.role ? `<div class="dialog-detail-row"><h4>Role in the programme</h4><p>${escapeHtml(course.role)}</p></div>` : ''}
      ${course.why ? `<div class="dialog-detail-row"><h4>${course.recommended ? 'Why it is recommended' : 'Planning note'}</h4><p>${escapeHtml(course.why)}</p></div>` : ''}
      ${topicsFor(course).length ? `<div class="dialog-detail-row"><h4>Mapped topics</h4><div class="topic-tags">${topicsFor(course).map(topic => `<span class="topic-pill">${escapeHtml(topic)}</span>`).join('')}</div></div>` : ''}
      ${(course.officialPrerequisites || []).length ? `<div class="dialog-detail-row"><h4>Official prerequisite${course.officialPrerequisites.length === 1 ? '' : 's'}</h4><p>${course.officialPrerequisites.map(code => escapeHtml(byCode.get(code) ? `${code}: ${byCode.get(code).title}` : code)).join(', ')}.</p></div>` : ''}
      ${(course.preparation || []).length ? `<div class="dialog-detail-row"><h4>Suggested preparation</h4><p>${course.preparation.map(code => escapeHtml(byCode.get(code)?.title || code)).join(', ')}. These links are advisory.</p></div>` : ''}
      <div class="dialog-detail-row"><h4>Study resources</h4><div class="resource-list">${(course.resources || []).map(resource => `<a href="${escapeHtml(resource[1])}" target="_blank" rel="noopener noreferrer">${escapeHtml(resource[0])} ↗</a>`).join('')}
        <a class="search-resource" href="https://www.youtube.com/results?search_query=${encodeURIComponent(course.title + ' course') }" target="_blank" rel="noopener noreferrer">Search YouTube</a>
        <a class="search-resource" href="https://www.coursera.org/search?query=${encodeURIComponent(course.title)}" target="_blank" rel="noopener noreferrer">Search Coursera</a>
        <a class="search-resource" href="https://www.udemy.com/courses/search/?q=${encodeURIComponent(course.title)}" target="_blank" rel="noopener noreferrer">Search Udemy</a></div></div>
      <div class="dialog-detail-row"><a class="text-link" href="${escapeHtml(course.officialUrl)}" target="_blank" rel="noopener noreferrer">Official BRAC CSE course page ↗</a></div>
    `;
    const select = $('#assign-semester');
    const existing = currentLocation(code);
    const target = existing === null ? 0 : existing;
    select.innerHTML = state.semesters.map((semester, index) => {
      const term = semester.term || defaultTermForIndex(index);
      const offering = knownTermSet.has(term) ? getOffering(course, term) : null;
      const suffix = offering ? (offering.offered === true ? ' · Offered' : offering.offered === 'check' ? ' · Check BBS' : ' · Not offered') : '';
      return `<option value="${index}" ${index === target ? 'selected' : ''}>Semester ${index + 1} (${escapeHtml(term)}) · ${countCredits(semester.courses)} / ${semester.cap} cr${suffix}</option>`;
    }).join('');
    $('#assign-course').textContent = existing === null ? 'Add to plan' : `Move from semester ${existing + 1}`;
    $('#add-course-task').dataset.addTask = `Review ${course.code}: ${course.title} and its official outline.`;
    if (open && !$('#course-dialog').open) $('#course-dialog').showModal();
  }

  function addChecklistTask(text) {
    const clean = String(text || '').trim().slice(0, 160);
    if (!clean) return;
    const existing = [...DATA.checklists.flatMap(group => group.items), ...state.customTasks.map(task => task.text)];
    if (existing.some(item => item.toLowerCase() === clean.toLowerCase())) { showToast('That item is already on your checklist.'); return; }
    state.customTasks.push({ id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, text: clean });
    statusMessage = 'Checklist updated · saved in this browser';
    saveState();
    showToast('Added to your checklist.');
  }

  function renderExplorerViews() {
    renderExplorerSelection();
    renderDependencyGraph();
    renderSkillsGraph();
    renderOverlap();
    renderCourseTable();
  }

  function renderExplorerTabs(focus = false) {
    $$('.explorer-tab').forEach(tab => {
      const current = tab.dataset.tab === activeExplorerTab;
      tab.classList.toggle('is-active', current);
      tab.setAttribute('aria-selected', String(current));
      tab.tabIndex = current ? 0 : -1;
    });
    $$('.explorer-panel').forEach(panel => { panel.hidden = panel.dataset.panel !== activeExplorerTab; });
    if (focus) $(`[data-tab="${activeExplorerTab}"]`).focus();
    requestAnimationFrame(() => {
      ['skills', 'venn', 'matrix', 'table', 'dependencies'].forEach(applyDiagramZoom);
    });
  }

  function activateExplorerTab(name, focus = false) {
    if (!['skills', 'overlap', 'table', 'dependencies'].includes(name)) return;
    activeExplorerTab = name;
    try { localStorage.setItem('msc-planner-explorer-tab', name); } catch (error) { /* Tabs still work without storage. */ }
    renderExplorerTabs(focus);
  }

  function renderExplorerSelection() {
    const codes = [...selectedCourses];
    $('#selection-summary').textContent = codes.length
      ? `${codes.length} course${codes.length === 1 ? '' : 's'} selected · click a course to toggle it`
      : 'No courses selected · select courses in any view to compare them';
    $('#selection-course-list').innerHTML = codes.map(code => {
      return `<span class="selection-chip"><span>${escapeHtml(code)}</span><button type="button" data-course-details="${escapeHtml(code)}">Details</button><button type="button" class="selection-remove" data-remove-selection="${escapeHtml(code)}" aria-label="Remove ${escapeHtml(code)} from selection">×</button></span>`;
    }).join('');
    $('#clear-selection').disabled = codes.length === 0 && !selectedTopic;
  }

  function toggleCourseSelection(code) {
    if (!byCode.has(code)) return;
    if (selectedCourses.has(code)) selectedCourses.delete(code);
    else selectedCourses.add(code);
    state.selectedCourses = [...selectedCourses];
    statusMessage = selectedCourses.has(code) ? `${code} selected` : `${code} deselected`;
    saveState();
  }

  function clearExplorerSelection() {
    if (!selectedCourses.size && !selectedTopic) return;
    selectedCourses.clear();
    selectedTopic = null;
    state.selectedCourses = [];
    statusMessage = 'Explorer selection cleared';
    saveState();
  }

  function planTopicStatus(topicId) {
    const weights = allScheduled().map(code => byCode.get(code)?.topics?.[topicId] || 0);
    if (weights.some(weight => weight >= 2)) return 'core';
    if (weights.some(weight => weight > 0)) return 'related';
    return 'gap';
  }

  function selectedTopicIds() {
    const ids = new Set();
    for (const code of selectedCourses) {
      for (const topicId of Object.keys(byCode.get(code)?.topics || {})) ids.add(topicId);
    }
    return ids;
  }

  function renderDependencyGraph() {
    const svg = $('#dependency-graph');
    let courses = visibleCourses(true);
    if (graphScope === 'plan') courses = courses.filter(course => currentLocation(course.code) !== null);
    const visible = new Map(courses.map(course => [course.code, course]));
    const baseStages = [
      { name: 'Preparation', codes: ['CSE711', 'CSE717', 'CSE756', 'CSE716', 'CSE741', 'CSE706', 'CSE708'] },
      { name: 'Core methods', codes: ['CSE710', 'CSE713', 'CSE715', 'CSE752', 'CSE758', 'CSE709', 'CSE718'] },
      { name: 'Advanced AI', codes: ['CSE751', 'CSE753', 'CSE754', 'CSE755', 'CSE762', 'CSE720', 'CSE732'] },
      { name: 'Systems and domains', codes: ['CSE757', 'CSE759', 'CSE761', 'CSE763', 'CSE705', 'CSE731'] },
      { name: 'Research and thesis', codes: ['CSE791', 'CSE700', 'CSE700A', 'CSE700B', 'CSE798'] }
    ];
    const stages = baseStages.map(stage => ({ ...stage, courses: stage.codes.map(code => visible.get(code)).filter(Boolean) }));
    const remainingOutside = courses.filter(course => course.type === 'outside' && !stages.some(stage => stage.codes.includes(course.code)));
    if (remainingOutside.length) stages.push({ name: 'Outside options', courses: remainingOutside });
    const activeStages = stages.filter(stage => stage.courses.length);
    const nodeW = 252, nodeH = 88, columnGap = 52, left = 26, top = 54, bottom = 26, rowGap = 18;
    const maxRows = Math.max(1, ...activeStages.map(stage => stage.courses.length));
    const height = top + bottom + maxRows * (nodeH + rowGap) - rowGap;
    const width = left * 2 + activeStages.length * nodeW + Math.max(0, activeStages.length - 1) * columnGap;
    const positions = new Map();
    activeStages.forEach((stage, column) => {
      stage.courses.forEach((course, row) => positions.set(course.code, { x: left + column * (nodeW + columnGap), y: top + row * (nodeH + rowGap), cx: left + column * (nodeW + columnGap) + nodeW / 2, cy: top + row * (nodeH + rowGap) + nodeH / 2 }));
    });
    const edges = [];
    for (const course of courses) {
      const parents = [...(course.prerequisites || []), ...(course.preparation || [])];
      for (const parent of new Set(parents)) {
        if (!positions.has(parent) || !positions.has(course.code)) continue;
        edges.push({ from: parent, to: course.code, formal: (course.officialPrerequisites || []).includes(parent) });
      }
    }
    if (positions.has('CSE791') && positions.has('CSE700B') && !edges.some(edge => edge.from === 'CSE791' && edge.to === 'CSE700B')) edges.push({ from: 'CSE791', to: 'CSE700B', formal: true });

    const edgeMarkup = edges.map(edge => {
      const a = positions.get(edge.from), b = positions.get(edge.to);
      const startX = a.x + nodeW, endX = b.x;
      const delta = Math.max(20, (endX - startX) * .5);
      const connected = [...selectedCourses].some(code => edge.from === code || edge.to === code);
      const path = a.x === b.x
        ? `M ${a.cx} ${a.y + nodeH} C ${a.cx + 22} ${a.y + nodeH + 8}, ${b.cx + 22} ${b.y - 8}, ${b.cx} ${b.y}`
        : `M ${startX} ${a.cy} C ${startX + delta} ${a.cy}, ${endX - delta} ${b.cy}, ${endX} ${b.cy}`;
      return `<path class="graph-edge${edge.formal ? ' formal' : ' advisory'}${selectedCourses.size && connected ? ' is-highlight' : ''}${selectedCourses.size && !connected ? ' is-dim' : ''}" d="${path}"/>`;
    }).join('');
    const columnsMarkup = activeStages.map((stage, column) => `<text class="graph-column-title" x="${left + column * (nodeW + columnGap)}" y="30">${escapeHtml(stage.name)}</text>`).join('');
    const nodesMarkup = activeStages.flatMap(stage => stage.courses).map(course => {
      const point = positions.get(course.code);
      const planned = currentLocation(course.code) !== null;
      const selected = selectedCourses.has(course.code);
      const related = [...selectedCourses].some(code => (byCode.get(code)?.preparation || []).includes(course.code) || (byCode.get(code)?.prerequisites || []).includes(course.code) || (course.preparation || []).includes(code) || (course.prerequisites || []).includes(code));
      const dim = selectedCourses.size > 0 && !selected && !related;
      const label = planned ? 'In your plan' : course.type === 'outside' ? course.sourceGroup : course.type === 'required' ? 'Mandatory' : course.type === 'thesis' ? 'Thesis' : 'Data Science';
      const title = course.title.length > 29 ? course.title.slice(0, 27) + '…' : course.title;
      return `<g class="graph-node${planned ? ' is-planned' : ''}${selected ? ' is-selected' : ''}${dim ? ' is-dim' : ''}" transform="translate(${point.x},${point.y})"><g class="graph-node-select" tabindex="0" role="button" aria-pressed="${selected}" aria-label="Select ${escapeHtml(course.code)} ${escapeHtml(course.title)}" data-select-course="${escapeHtml(course.code)}"><rect width="${nodeW}" height="${nodeH}" rx="8"/><text x="14" y="25" font-size="16" font-weight="700">${escapeHtml(course.code)} · ${course.credits} cr</text><text x="14" y="49" font-size="15">${escapeHtml(title)}</text><text class="node-status" x="14" y="72" font-size="13">${escapeHtml(label)}</text></g><g class="graph-node-action" transform="translate(${nodeW - 88},8)" tabindex="0" role="button" aria-label="Open details for ${escapeHtml(course.code)}" data-course-details="${escapeHtml(course.code)}"><rect width="76" height="30" rx="5"/><text x="38" y="20" text-anchor="middle" font-size="13">Details</text></g></g>`;
    }).join('');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    svg.innerHTML = `${columnsMarkup}${edgeMarkup}${nodesMarkup}`;
    applyDiagramZoom('dependencies');
    const availableCount = visibleCourses(true).length;
    $('#dependencies-count').textContent = graphScope === 'plan' ? `${courses.length} planned courses shown · ${availableCount} courses available in the catalog` : `${courses.length} of ${availableCount} available courses shown`;
  }

  function renderSkillsGraph() {
    const svg = $('#skills-graph');
    const courses = visibleCourses(true).filter(course => !['CSE700', 'CSE798'].includes(course.code));
    const selectedTopics = selectedTopicIds();
    const leftX = 28, leftW = 438, rightX = 1510, rightW = 540, nodeH = 40, rowStep = 49;
    let topicY = 42;
    const topicPositions = new Map();
    const topicHeaders = [];
    for (const group of DATA.topicGroups) {
      topicHeaders.push({ name: group.name, y: topicY + 19 });
      topicY += 28;
      for (const id of group.topics) { topicPositions.set(id, topicY); topicY += rowStep; }
      topicY += 12;
    }
    const courseTop = 42;
    const coursePositions = new Map(courses.map((course, index) => [course.code, courseTop + index * rowStep]));
    const height = Math.max(topicY + 14, courseTop + courses.length * rowStep + 22);
    const edges = [];
    for (const course of courses) {
      const y1 = coursePositions.get(course.code) + nodeH / 2;
      for (const [topicId, weight] of Object.entries(course.topics || {})) {
        if (!topicPositions.has(topicId)) continue;
        const y2 = topicPositions.get(topicId) + nodeH / 2;
        const topic = topicById[topicId];
        const lensDim = (skillLens === 'academia' && topic.a < 3) || (skillLens === 'industry' && topic.i < 3);
        const selectionDim = selectedCourses.size > 0 && !selectedCourses.has(course.code) && !selectedTopics.has(topicId);
        const topicDim = selectedTopic && selectedTopic !== topicId;
        const highlighted = selectedCourses.has(course.code) || selectedTopic === topicId;
        const planned = currentLocation(course.code) !== null;
        const classes = `skill-edge${weight >= 2 ? ' core' : ''}${planned ? ' is-plan' : ''}${highlighted ? ' is-highlight' : ''}${lensDim || selectionDim || topicDim ? ' is-dim' : ''}`;
        edges.push(`<path class="${classes}" d="M ${leftX + leftW} ${y1} C 880 ${y1}, 1080 ${y2}, ${rightX} ${y2}"/>`);
      }
    }
    const headers = topicHeaders.map(item => `<text class="graph-column-title" x="${rightX}" y="${item.y}">${escapeHtml(item.name)}</text>`).join('');
    const courseNodes = courses.map(course => {
      const y = coursePositions.get(course.code);
      const selected = selectedCourses.has(course.code);
      const planned = currentLocation(course.code) !== null;
      const related = Object.keys(course.topics || {}).some(id => selectedTopics.has(id));
      const fade = (selectedCourses.size > 0 && !selected && !related) || (selectedTopic && !course.topics?.[selectedTopic]);
      const caption = course.code + ' · ' + (course.short || course.title);
      return `<g class="skill-node graph-node${selected ? ' is-selected' : ''}${planned ? ' is-planned' : ''}${fade ? ' is-dim' : ''}" transform="translate(${leftX},${y})"><g class="graph-node-select" tabindex="0" role="button" aria-pressed="${selected}" aria-label="Select ${escapeHtml(course.code)} ${escapeHtml(course.title)}" data-select-course="${escapeHtml(course.code)}"><rect width="${leftW}" height="${nodeH}" rx="7"/><text x="12" y="26" font-size="16">${escapeHtml(caption.length > 36 ? caption.slice(0, 34) + '…' : caption)}</text></g><g class="graph-node-action" transform="translate(${leftW - 98},6)" tabindex="0" role="button" aria-label="Open details for ${escapeHtml(course.code)}" data-course-details="${escapeHtml(course.code)}"><rect width="86" height="28" rx="5"/><text x="43" y="19" text-anchor="middle" font-size="13">Details</text></g></g>`;
    }).join('');
    const topics = topicIds.map(id => {
      const topic = topicById[id];
      const y = topicPositions.get(id);
      const planStatus = planTopicStatus(id);
      const selected = selectedTopic === id;
      const touched = selectedTopics.has(id);
      const faded = (skillLens === 'academia' && topic.a < 3) || (skillLens === 'industry' && topic.i < 3) || (selectedCourses.size > 0 && !touched);
      return `<g class="skill-node topic-node ${planStatus}${selected ? ' is-selected' : ''}${touched ? ' is-touched' : ''}${faded ? ' is-dim' : ''}" transform="translate(${rightX},${y})" tabindex="0" role="button" aria-pressed="${selected}" aria-label="${escapeHtml(topic.name)}; ${planStatus === 'gap' ? 'a gap in the current plan' : `${planStatus} coverage in the current plan`}" data-topic="${escapeHtml(id)}"><rect width="${rightW}" height="${nodeH}" rx="7"/><text x="12" y="26" font-size="16">${escapeHtml(topic.name)}</text><text class="topic-status" x="${rightW - 174}" y="25" font-size="12">${planStatus === 'core' ? 'Core in plan' : planStatus === 'related' ? 'Related in plan' : 'Gap in plan'} · A ${topic.a} / I ${topic.i}</text></g>`;
    }).join('');
    svg.setAttribute('viewBox', `0 0 2080 ${height}`);
    svg.setAttribute('width', '2080');
    svg.setAttribute('height', height);
    svg.innerHTML = `${headers}${edges.join('')}${courseNodes}${topics}`;
    applyDiagramZoom('skills');
    const plannedCount = courses.filter(course => currentLocation(course.code) !== null).length;
    $('#skills-count').textContent = `${courses.length} courses with topic mappings · ${visibleCourses(true).length} available overall · ${plannedCount} in this map · ${topicIds.length} topics`;
    if (selectedTopic) {
      const topic = topicById[selectedTopic];
      const mapped = courses.filter(course => course.topics?.[selectedTopic]);
      const selectedMapped = mapped.filter(course => selectedCourses.has(course.code)).map(course => course.code);
      const status = planTopicStatus(selectedTopic);
      $('#selected-topic').innerHTML = `<b>${escapeHtml(topic.name)}:</b> ${escapeHtml(topic.acad)} ${escapeHtml(topic.ind)} <span>${status === 'gap' ? 'Gap in the current plan.' : `${status} coverage in the current plan.`} Courses mapped here: ${escapeHtml(mapped.map(course => course.code).join(', ') || 'none')}.${selectedCourses.size ? ` Selected courses covering it: ${escapeHtml(selectedMapped.join(', ') || 'none')}.` : ''}</span>`;
    } else {
      $('#selected-topic').textContent = `Select a topic to see its academic and industry context. ${topicIds.length} topics are mapped across ${courses.length} visible courses.`;
    }
  }

  function renderVenn() {
    const options = DATA.courses
      .filter(course => Object.keys(course.topics || {}).length)
      .sort((a, b) => Number(currentLocation(b.code) !== null) - Number(currentLocation(a.code) !== null) || a.code.localeCompare(b.code));
    const codes = state.vennCourses.filter(code => options.some(course => course.code === code)).slice(0, 3);
    const courses = codes.map(code => byCode.get(code)).filter(Boolean);
    const search = ($('#venn-course-search')?.value || '').trim().toLowerCase();
    const optionsHtml = options.filter(course => !search || `${course.code} ${course.title} ${course.short || ''}`.toLowerCase().includes(search)).map(course => {
      const planned = currentLocation(course.code) !== null;
      const selected = selectedCourses.has(course.code);
      const compared = codes.includes(course.code);
      const stateLabel = [planned ? 'In semester plan' : 'Not in semester plan', selected ? 'Selected elsewhere' : 'Not selected'].join(' · ');
      return `<label class="venn-course-choice${planned ? ' is-planned' : ''}${selected ? ' is-selected' : ''}${compared ? ' is-compared' : ''}"><input type="checkbox" data-venn-course="${escapeHtml(course.code)}" ${compared ? 'checked' : ''} aria-label="Compare ${escapeHtml(course.code)} ${escapeHtml(course.title)} in the Venn diagram"><span class="venn-course-copy"><b>${escapeHtml(course.code)}</b><span>${escapeHtml(course.short || course.title)}</span><small>${stateLabel}</small></span></label>`;
    }).join('');
    $('#venn-course-options').innerHTML = optionsHtml || '<p class="venn-no-options">No mapped courses match this search.</p>';
    const selectedCount = $('#venn-compare-count');
    if (selectedCount) selectedCount.textContent = `${codes.length} of 3 comparison spots used · ${options.length} mapped courses available`;
    const box = $('#venn-view');
    if (courses.length < 2) {
      box.innerHTML = '<div class="venn-empty"><b>Choose at least two courses to compare.</b><p>Every course with mapped topics is available above, whether it is in your semester plan or not.</p></div>';
      updateZoomReadout('venn');
      return;
    }
    const regions = new Map();
    for (let mask = 1; mask < (1 << courses.length); mask += 1) regions.set(mask, []);
    for (const id of topicIds) {
      let mask = 0;
      courses.forEach((course, index) => { if (course.topics?.[id]) mask |= (1 << index); });
      if (mask) regions.get(mask)?.push(topicById[id]?.name || id);
    }
    const positions = courses.length === 2
      ? { 1: [265, 235, 'Only in A'], 3: [450, 235, 'Shared'], 2: [635, 235, 'Only in B'] }
      : { 1: [315, 170, 'Only in A'], 2: [585, 170, 'Only in B'], 4: [450, 402, 'Only in C'], 3: [450, 116, 'A + B'], 5: [360, 292, 'A + C'], 6: [540, 292, 'B + C'], 7: [450, 222, 'Shared by all'] };
    const circles = courses.length === 2
      ? `<circle class="venn-circle set-a${currentLocation(courses[0].code) !== null ? ' is-planned' : ''}" cx="350" cy="235" r="175"/><circle class="venn-circle set-b${currentLocation(courses[1].code) !== null ? ' is-planned' : ''}" cx="550" cy="235" r="175"/>`
      : `<circle class="venn-circle set-a${currentLocation(courses[0].code) !== null ? ' is-planned' : ''}" cx="355" cy="185" r="172"/><circle class="venn-circle set-b${currentLocation(courses[1].code) !== null ? ' is-planned' : ''}" cx="545" cy="185" r="172"/><circle class="venn-circle set-c${currentLocation(courses[2].code) !== null ? ' is-planned' : ''}" cx="450" cy="315" r="172"/>`;
    const setLabels = courses.map((course, index) => {
      const points = courses.length === 2 ? [[282, 42], [570, 42]] : [[240, 40], [560, 40], [400, 492]];
      return `<text class="venn-set-label set-${'abc'[index]}${currentLocation(course.code) !== null ? ' is-planned' : ''}" x="${points[index][0]}" y="${points[index][1]}">${escapeHtml(course.code)}</text>`;
    }).join('');
    const labels = [...regions.entries()].map(([mask, topics]) => {
      const [x, y, label] = positions[mask];
      const shared = mask === (1 << courses.length) - 1 || (mask & (mask - 1)) !== 0;
      return `<g class="venn-region-count${shared ? ' shared' : ''}" transform="translate(${x},${y})"><text class="venn-count" text-anchor="middle">${topics.length}</text><text class="venn-caption" y="21" text-anchor="middle">${escapeHtml(label)}</text></g>`;
    }).join('');
    const topicLists = [...regions.entries()].map(([mask, topics]) => {
      const members = courses.filter((course, index) => mask & (1 << index)).map(course => course.code);
      const label = members.length === courses.length ? 'Shared by all selected courses' : `${members.join(' + ')} only`;
      return `<article class="venn-region-detail"><h4><span>${escapeHtml(label)}</span><b>${topics.length}</b></h4><p>${topics.length ? topics.map(escapeHtml).join(', ') : 'No mapped topics'}</p></article>`;
    }).join('');
    const comparison = `Comparing ${courses.map(course => escapeHtml(course.code)).join(', ')}. Solid outlines mark courses in your semester plan.`;
    box.innerHTML = `<p class="venn-context">${comparison}</p><div class="venn-canvas" data-zoom-surface="venn" title="Scroll over the diagram to zoom; Ctrl or Command plus scroll also works."><svg class="venn-diagram ${courses.length === 2 ? 'two-sets' : 'three-sets'}" viewBox="0 0 900 ${courses.length === 2 ? 470 : 520}" role="img" aria-label="Venn diagram comparing ${courses.map(course => escapeHtml(course.code)).join(', ')}">${circles}${setLabels}${labels}</svg></div><div class="venn-region-list">${topicLists}</div>`;
    applyDiagramZoom('venn');
  }

  function updateZoomReadout(target) {
    const output = $(`[data-zoom-value="${target}"]`);
    if (output) output.value = `${Math.round(diagramZoom[target] * 100)}%`;
  }

  function applyDiagramZoom(target) {
    if (target === 'matrix' || target === 'table') {
      const frame = target === 'matrix' ? $('#topic-matrix') : $('#course-table');
      const table = frame?.querySelector('table');
      if (!frame || !table || !frame.clientWidth) { updateZoomReadout(target); return; }
      table.style.zoom = '1';
      const fitScale = Math.min(1, Math.max(.01, (frame.clientWidth - 24) / table.scrollWidth));
      table.style.zoom = String(fitScale * diagramZoom[target]);
      frame.classList.toggle('is-zoomed', diagramZoom[target] > 1);
      updateZoomReadout(target);
      return;
    }
    const config = {
      skills: { frame: $('.skills-frame'), svg: $('#skills-graph') },
      dependencies: { frame: $('#dependency-frame'), svg: $('#dependency-graph') },
      venn: { frame: $('#venn-view .venn-canvas'), svg: $('#venn-view .venn-diagram') }
    }[target];
    if (!config?.frame || !config.svg) { updateZoomReadout(target); return; }
    const viewBox = config.svg.getAttribute('viewBox')?.trim().split(/[ ,]+/).map(Number);
    if (!viewBox || viewBox.length !== 4 || viewBox.some(value => !Number.isFinite(value)) || !config.frame.clientWidth || !config.frame.clientHeight) {
      updateZoomReadout(target);
      return;
    }
    const [, , width, height] = viewBox;
    const fitScale = Math.min((config.frame.clientWidth - 24) / width, (config.frame.clientHeight - 24) / height);
    const scale = Math.max(.01, fitScale * diagramZoom[target]);
    config.svg.style.width = `${Math.round(width * scale)}px`;
    config.svg.style.height = `${Math.round(height * scale)}px`;
    config.frame.classList.toggle('is-zoomed', diagramZoom[target] > 1);
    updateZoomReadout(target);
  }

  function adjustDiagramZoom(target, action) {
    if (!(target in diagramZoom)) return;
    if (action === 'fit') diagramZoom[target] = 1;
    else if (action === 'in') diagramZoom[target] = Math.min(3, diagramZoom[target] * 1.2);
    else if (action === 'out') diagramZoom[target] = Math.max(.3, diagramZoom[target] / 1.2);
    applyDiagramZoom(target);
  }

  function renderTopicCoverageMatrix() {
    const courses = DATA.courses.filter(course => Object.keys(course.topics || {}).length > 0);
    const head = courses.map(course => {
      const planned = currentLocation(course.code) !== null;
      const selected = selectedCourses.has(course.code);
      const compared = state.vennCourses.includes(course.code);
      return `<th scope="col" class="coverage-course-head${planned ? ' in-plan' : ''}${selected ? ' is-selected' : ''}${compared ? ' is-compared' : ''}"><button class="coverage-course-select" type="button" data-select-course="${escapeHtml(course.code)}" aria-pressed="${selected}" title="Toggle ${escapeHtml(course.code)} in the plan comparison"><b>${escapeHtml(course.code)}</b><span>${escapeHtml(course.short || course.title)}</span><small>${planned ? 'In plan' : `${course.credits} credits`}${compared ? ' · In Venn' : ''}</small></button><button class="matrix-detail-button" type="button" data-course-details="${escapeHtml(course.code)}">Details</button></th>`;
    }).join('');
    const body = DATA.topicGroups.map(group => {
      const groupRow = `<tr class="topic-group-row"><th colspan="${courses.length + 1}">${escapeHtml(group.name)}</th></tr>`;
      const rows = group.topics.map(id => {
        const topic = topicById[id];
        const status = planTopicStatus(id);
        const touched = selectedTopicIds().has(id);
        const selected = selectedTopic === id;
        const cells = courses.map(course => {
          const weight = course.topics?.[id] || 0;
          const className = `${weight >= 2 ? 'core' : weight ? 'related' : 'none'}${currentLocation(course.code) !== null ? ' plan-col' : ''}${selectedCourses.has(course.code) ? ' selected-col' : ''}${selectedCourses.has(course.code) && weight ? ' selected-hit' : ''}${state.vennCourses.includes(course.code) ? ' venn-col' : ''}${state.vennCourses.includes(course.code) && weight ? ' venn-hit' : ''}`;
          const mark = weight >= 2 ? '●' : weight ? '○' : '—';
          const label = weight >= 2 ? 'Core coverage' : weight ? 'Related coverage' : 'Not mapped';
          return `<td class="${className}" title="${escapeHtml(course.code)}: ${label}"><button class="coverage-cell" type="button" data-select-course="${escapeHtml(course.code)}" data-select-topic="${escapeHtml(id)}" aria-pressed="${selectedCourses.has(course.code)}" aria-label="${escapeHtml(topic.name)} in ${escapeHtml(course.code)}: ${label}; select course and topic">${mark}</button></td>`;
        }).join('');
        return `<tr class="topic-row ${status}${touched ? ' touched-by-selection' : ''}${selected ? ' is-selected' : ''}" data-topic-row="${escapeHtml(id)}"><th scope="row"><button class="topic-row-select" type="button" data-select-topic="${escapeHtml(id)}" aria-pressed="${selected}">${escapeHtml(topic.name)}</button><span class="plan-topic-status ${status}">${status === 'core' ? 'Core in plan' : status === 'related' ? 'Related in plan' : 'Gap in plan'}</span></th>${cells}</tr>`;
      }).join('');
      return groupRow + rows;
    }).join('');
    $('#topic-matrix').innerHTML = `<table class="topic-coverage-table"><thead><tr><th scope="col" class="topic-sticky-head">Topic · plan coverage</th>${head}</tr></thead><tbody>${body}</tbody></table>`;
    applyDiagramZoom('matrix');
    const plannedCount = courses.filter(course => currentLocation(course.code) !== null).length;
    $('#overlap-count').textContent = `${courses.length} courses available · ${plannedCount} in your plan · ${topicIds.length} topics`;
  }

  function renderOverlap() {
    renderVenn();
    renderTopicCoverageMatrix();
  }

  function renderCourseTable() {
    const query = ($('#table-search').value || '').trim().toLowerCase();
    const available = visibleCourses(true);
    const courses = available.filter(course => {
      if (!matchesOfferingFilter(course, tableOfferingFilter)) return false;
      if (!query) return true;
      const topics = topicsFor(course).join(' ');
      const offering = getOffering(course);
      const offeringText = offering ? `${offering.faculty || ''} ${formatFullSchedule(offering)}` : '';
      return `${course.code} ${course.title} ${course.sourceGroup} ${topics} ${offeringText}`.toLowerCase().includes(query);
    });
    const offeredCount = available.filter(course => getOffering(course)?.offered === true).length;
    $('#table-count').textContent = query || tableOfferingFilter !== 'all'
      ? `Showing ${courses.length} of ${available.length} courses (${offeredCount} offered in Spring 2027)`
      : `${available.length} courses available · ${offeredCount} offered in Spring 2027`;
    const rows = courses.map(course => {
      const location = currentLocation(course.code);
      const termLabel = location === null ? '' : (state.semesters[location]?.term || defaultTermForIndex(location));
      const status = location === null ? 'Not planned' : `Semester ${location + 1} (${termLabel})`;
      const selected = selectedCourses.has(course.code);
      const offering = getOffering(course);
      const offeringCell = offering?.offered === true
        ? '<span class="offering-badge is-offered">Offered</span>'
        : offering?.offered === 'check'
          ? '<span class="offering-badge is-check">Check BBS</span>'
          : '<span class="offering-badge is-not-offered">Not offered</span>';
      const scheduleCell = formatFullSchedule(offering);
      const groupLabel = course.type === 'outside' ? course.sourceGroup : course.type === 'datascience' ? 'Data Science' : course.type === 'required' ? 'Mandatory' : (course.sourceGroup === 'Project' ? 'Project' : 'Thesis');
      return `<tr class="course-data-row${location !== null ? ' is-planned' : ''}${selected ? ' is-selected' : ''}"><th scope="row"><button class="course-row-button" type="button" data-select-course="${escapeHtml(course.code)}" aria-pressed="${selected}">${escapeHtml(course.code)}</button><button class="table-detail-button" type="button" data-course-details="${escapeHtml(course.code)}">Details</button></th><td>${escapeHtml(course.title)}</td><td>${course.credits}</td><td>${escapeHtml(groupLabel)}</td><td>${offeringCell}</td><td class="table-schedule-cell">${escapeHtml(scheduleCell)}</td><td>${escapeHtml(status)}</td></tr>`;
    }).join('');
    $('#course-table').innerHTML = `<table class="course-data-table"><thead><tr><th scope="col">Code</th><th scope="col">Course</th><th scope="col">Credits</th><th scope="col">Group</th><th scope="col">Spring 2027</th><th scope="col">Faculty &amp; routine (Sp 27)</th><th scope="col">In this plan</th></tr></thead><tbody>${rows || '<tr><td colspan="7">No courses match that filter.</td></tr>'}</tbody></table>`;
    applyDiagramZoom('table');
  }

  function renderSupportingNotes() {
    $('#gap-list').innerHTML = `<div class="gap-list">${DATA.gaps.map(gap => `<article class="gap-item"><h4>${escapeHtml(gap.topic)} <span class="inline-status">${escapeHtml(gap.priority)}</span></h4><p>${escapeHtml(gap.how)}</p><button class="text-button" type="button" data-add-task="${escapeHtml(`Close gap: ${gap.topic}. ${gap.how}`)}">Add to checklist</button></article>`).join('')}</div>`;
    $('#books-list').innerHTML = `<table class="books-table"><tbody>${DATA.books.map(([course, book]) => `<tr><th scope="row">${escapeHtml(course)}</th><td>${escapeHtml(book)} <button class="text-button" type="button" data-add-task="Read ${escapeHtml(book)}">Add to checklist</button></td></tr>`).join('')}</tbody></table>`;
    renderChecklist();
  }

  function renderChecklist() {
    let completed = 0, total = 0;
    const groups = DATA.checklists.map(group => {
      const items = group.items.map((text, index) => {
        const key = `${group.id}:${index}`;
        const done = Boolean(state.checks[key]);
        total += 1; if (done) completed += 1;
        return `<label class="checklist-item${done ? ' is-done' : ''}"><input type="checkbox" data-check="${escapeHtml(key)}" ${done ? 'checked' : ''}><span>${escapeHtml(text)}</span></label>`;
      }).join('');
      return `<section class="checklist-group"><h4>${escapeHtml(group.title)}</h4>${items}</section>`;
    }).join('');
    const custom = state.customTasks.map(task => {
      const done = Boolean(state.checks[task.id]);
      total += 1; if (done) completed += 1;
      return `<label class="checklist-item${done ? ' is-done' : ''}"><input type="checkbox" data-check="${escapeHtml(task.id)}" ${done ? 'checked' : ''}><span>${escapeHtml(task.text)}</span></label>`;
    }).join('');
    const customGroup = state.customTasks.length ? `<section class="checklist-group"><h4>My reminders</h4>${custom}</section>` : '';
    $('#checklist-grid').innerHTML = groups + customGroup;
    $('#checklist-summary').textContent = `${completed} of ${total} items complete · saved in this browser`;
  }

  function bindEvents() {
    window.addEventListener('resize', () => {
      requestAnimationFrame(() => ['skills', 'venn', 'matrix', 'table', 'dependencies'].forEach(applyDiagramZoom));
    });
    $('.explorer-tabs').addEventListener('click', event => {
      const tab = event.target.closest('[data-tab]');
      if (tab) activateExplorerTab(tab.dataset.tab);
    });
    $('.explorer-tabs').addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const tabs = $$('.explorer-tab');
      const current = tabs.indexOf(document.activeElement);
      let next = current;
      if (event.key === 'ArrowLeft') next = (current + tabs.length - 1) % tabs.length;
      if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      event.preventDefault();
      activateExplorerTab(tabs[next].dataset.tab, true);
    });
    $('#explorer').addEventListener('wheel', event => {
      const surface = event.target.closest('[data-zoom-surface]');
      if (!surface) return;
      const target = surface.dataset.zoomSurface;
      const modifierZoom = event.ctrlKey || event.metaKey;
      const wheelZoom = ['skills', 'venn', 'dependencies'].includes(target);
      if (!modifierZoom && !wheelZoom) return;
      event.preventDefault();
      adjustDiagramZoom(target, event.deltaY < 0 ? 'in' : 'out');
    }, { passive: false });
    $$('[data-filter]').forEach(button => button.addEventListener('click', () => {
      catalogFilter = button.dataset.filter;
      $$('[data-filter]').forEach(chip => { const active = chip === button; chip.classList.toggle('is-active', active); chip.setAttribute('aria-pressed', String(active)); });
      renderCatalog();
    }));
    $$('[data-offering-filter]').forEach(button => button.addEventListener('click', () => {
      offeringFilter = button.dataset.offeringFilter;
      $$('[data-offering-filter]').forEach(chip => { const active = chip === button; chip.classList.toggle('is-active', active); chip.setAttribute('aria-pressed', String(active)); });
      renderCatalog();
    }));
    $$('[data-table-offering]').forEach(button => button.addEventListener('click', () => {
      tableOfferingFilter = button.dataset.tableOffering;
      $$('[data-table-offering]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      renderCourseTable();
    }));

    $('#course-search').addEventListener('input', renderCatalog);
    $('#table-search').addEventListener('input', renderCourseTable);
    $('#venn-course-search').addEventListener('input', renderVenn);
    $('#venn-course-options').addEventListener('change', event => {
      const input = event.target.closest('[data-venn-course]');
      if (!input) return;
      const next = new Set(state.vennCourses);
      if (input.checked) {
        if (next.size >= 3) {
          input.checked = false;
          showToast('The Venn diagram compares up to three courses. Uncheck one to choose another.');
          return;
        }
        next.add(input.dataset.vennCourse);
      } else next.delete(input.dataset.vennCourse);
      state.vennCourses = [...next];
      statusMessage = `${state.vennCourses.length} Venn comparison course${state.vennCourses.length === 1 ? '' : 's'} selected`;
      saveState();
    });
    $('#outside-toggle').addEventListener('change', event => {
      state.showOutside = event.target.checked;
      statusMessage = state.showOutside ? 'Outside courses are visible' : 'Outside courses are hidden';
      saveState();
    });
    $('#add-semester').addEventListener('click', addSemester);
    $$('[data-preset]').forEach(button => button.addEventListener('click', () => applyPreset(button.dataset.preset)));

    $('#catalog-list').addEventListener('dragstart', event => {
      const item = event.target.closest('[data-drag-code]');
      if (!item) return;
      draggingCode = item.dataset.dragCode;
      event.dataTransfer.setData('text/course', draggingCode);
      event.dataTransfer.effectAllowed = 'move';
    });
    $('#semester-grid').addEventListener('dragstart', event => {
      const item = event.target.closest('[data-drag-code]');
      if (!item) return;
      draggingCode = item.dataset.dragCode;
      event.dataTransfer.setData('text/course', draggingCode);
      event.dataTransfer.effectAllowed = 'move';
    });
    document.addEventListener('dragend', () => { draggingCode = null; $$('.semester.is-drop-target').forEach(item => item.classList.remove('is-drop-target')); });

    $('#semester-grid').addEventListener('change', event => {
      const capInput = event.target.closest('[data-cap]');
      if (capInput) {
        const index = Number(capInput.dataset.cap);
        state.semesters[index].cap = Math.max(0, Math.min(36, Number.parseInt(capInput.value, 10) || 0));
        markCustom();
        statusMessage = `Semester ${index + 1} warning cap updated`;
        saveState();
        return;
      }
      const termSelect = event.target.closest('[data-term]');
      if (termSelect) {
        const index = Number(termSelect.dataset.term);
        const term = termSelect.value;
        if (!termOptions.includes(term)) return;
        state.semesters[index].term = term;
        markCustom();
        statusMessage = `Semester ${index + 1} set to ${term}`;
        saveState();
      }
    });
    $('#semester-grid').addEventListener('click', event => {
      const remove = event.target.closest('[data-remove-course]');
      if (remove) { event.stopPropagation(); removeCourse(remove.dataset.removeCourse); return; }
      const semesterRemove = event.target.closest('[data-remove-semester]');
      if (semesterRemove) removeLastSemester(Number(semesterRemove.dataset.removeSemester));
    });

    const weekSelect = $('#week-semester-select');
    if (weekSelect) {
      weekSelect.addEventListener('change', event => {
        weekSemesterIndex = Number(event.target.value);
        renderWeekPlan();
      });
    }
    $$('[data-week-scope]').forEach(button => button.addEventListener('click', () => {
      weekScope = button.dataset.weekScope === 'all' ? 'all' : 'plan';
      renderWeekPlan();
    }));
    const weekPanel = $('#week-plan');
    if (weekPanel) {
      weekPanel.addEventListener('click', event => {
        const pick = event.target.closest('[data-pick-section-course]');
        if (pick) {
          const code = pick.dataset.pickSectionCourse;
          const slotKey = pick.dataset.pickSectionSlot;
          if (!byCode.has(code) || !slotKey || !slotKey.includes('|')) return;
          if (!state.selectedSections) state.selectedSections = {};
          state.selectedSections[code] = slotKey;
          const [day, time] = slotKey.split('|');
          statusMessage = `${code} set to ${formatSlotShort(day, time)}`;
          saveState();
          return;
        }
        if (event.target.closest('[data-week-switch-all]')) {
          weekScope = 'all';
          renderWeekPlan();
          return;
        }
        if (event.target.closest('[data-reset-sections]')) {
          if (state.selectedSections) {
            const semester = state.semesters[weekSemesterIndex];
            if (semester && semester.courses.length) {
              semester.courses.forEach(code => { delete state.selectedSections[code]; });
            } else {
              state.selectedSections = {};
            }
          }
          statusMessage = 'Section choices reset to automatic';
          saveState();
        }
      });
    }

    $$('[data-graph-scope]').forEach(button => button.addEventListener('click', () => {
      graphScope = button.dataset.graphScope;
      $$('[data-graph-scope]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      renderDependencyGraph();
    }));
    $$('[data-lens]').forEach(button => button.addEventListener('click', () => {
      skillLens = button.dataset.lens;
      $$('[data-lens]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      renderSkillsGraph();
    }));

    $('#clear-selection').addEventListener('click', clearExplorerSelection);

    document.addEventListener('click', event => {
      const zoom = event.target.closest('[data-zoom-target]');
      if (zoom) { adjustDiagramZoom(zoom.dataset.zoomTarget, zoom.dataset.zoomAction); return; }
      const details = event.target.closest('[data-course-details]');
      if (details) { openCourse(details.dataset.courseDetails); return; }
      const removeSelection = event.target.closest('[data-remove-selection]');
      if (removeSelection) { toggleCourseSelection(removeSelection.dataset.removeSelection); return; }
      const course = event.target.closest('[data-select-course]');
      if (course) {
        toggleCourseSelection(course.dataset.selectCourse);
        if (course.dataset.selectTopic) {
          selectedTopic = course.dataset.selectTopic;
          renderExplorerViews();
        }
        return;
      }
      const topic = event.target.closest('[data-topic], [data-select-topic]');
      if (topic) {
        const id = topic.dataset.topic || topic.dataset.selectTopic;
        selectedTopic = selectedTopic === id ? null : id;
        renderExplorerViews();
        return;
      }
      const opener = event.target.closest('[data-open-course]');
      if (opener) { openCourse(opener.dataset.openCourse); return; }
      const clear = event.target.closest('#clear-selection');
      if (clear) { clearExplorerSelection(); return; }
      const taskButton = event.target.closest('[data-add-task]');
      if (taskButton) { addChecklistTask(taskButton.dataset.addTask); return; }
      if (event.target.closest('.course-dialog')) return;
      if (!event.target.closest('button, a, input, select, textarea, summary')) clearExplorerSelection();
    });
    document.addEventListener('keydown', event => {
      if (!['Enter', ' '].includes(event.key) || event.target.closest('button')) return;
      const details = event.target.closest('[data-course-details]');
      const course = event.target.closest('[data-select-course]');
      const topic = event.target.closest('[data-topic], [data-select-topic]');
      if (!details && !course && !topic) return;
      event.preventDefault();
      if (details) openCourse(details.dataset.courseDetails);
      else if (course) toggleCourseSelection(course.dataset.selectCourse);
      else {
        const id = topic.dataset.topic || topic.dataset.selectTopic;
        selectedTopic = selectedTopic === id ? null : id;
        renderExplorerViews();
      }
    });

    $('#assign-course').addEventListener('click', () => {
      if (!dialogCode) return;
      const index = Number($('#assign-semester').value);
      moveCourse(dialogCode, index);
      $('#course-dialog').close();
    });
    $$('.close-dialog').forEach(button => button.addEventListener('click', () => $('#course-dialog').close()));
    $('#course-dialog').addEventListener('click', event => { if (event.target === $('#course-dialog')) $('#course-dialog').close(); });
    $('#add-course-task').addEventListener('click', event => addChecklistTask(event.currentTarget.dataset.addTask));

    $('#custom-task-form').addEventListener('submit', event => {
      event.preventDefault();
      addChecklistTask($('#custom-task').value);
      $('#custom-task').value = '';
    });
    $('#checklist-grid').addEventListener('change', event => {
      const checkbox = event.target.closest('[data-check]');
      if (!checkbox) return;
      state.checks[checkbox.dataset.check] = checkbox.checked;
      statusMessage = 'Checklist saved in this browser';
      saveState();
    });
    $('#clear-checks').addEventListener('click', () => {
      state.checks = {};
      statusMessage = 'Checklist ticks cleared';
      saveState();
      showToast('Completed ticks cleared. Your reminder items are still here.');
    });

    $('#copy-link').addEventListener('click', async () => {
      const url = new URL(location.href);
      url.hash = `plan=${encodeURIComponent(encodeShare(state))}`;
      try {
        await navigator.clipboard.writeText(url.toString());
        statusMessage = 'Share link copied';
        $('#summary-status').textContent = statusMessage;
        showToast('Your plan and checklist are in the copied link.');
      } catch (error) {
        const field = document.createElement('textarea');
        field.value = url.toString(); field.setAttribute('readonly', '');
        field.style.position = 'fixed'; field.style.opacity = '0';
        document.body.appendChild(field); field.select();
        const copied = document.execCommand('copy'); field.remove();
        showToast(copied ? 'Your plan link was copied.' : 'Copy failed. You can copy the address bar after adding a share link.');
      }
    });

    $('#theme-toggle').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('msc-planner-theme', next); } catch (error) {}
      $('#theme-toggle').setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  function init() {
    try {
      const savedTab = localStorage.getItem('msc-planner-explorer-tab');
      if (['skills', 'overlap', 'table', 'dependencies'].includes(savedTab)) activeExplorerTab = savedTab;
    } catch (error) { /* Use the default tab when storage is unavailable. */ }
    bindEvents();
    renderExplorerTabs();
    renderAll();
    if (location.hash.startsWith('#plan=')) statusMessage = 'Shared plan loaded';
    else statusMessage = state.preset ? `Plan ${state.preset} loaded · saved in this browser` : 'Saved in this browser';
    $('#summary-status').textContent = statusMessage;
    $('#theme-toggle').setAttribute('aria-label', document.documentElement.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }

  init();
})();
