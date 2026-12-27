window.MSC_DATA = {
  "program": {
    "name": "MSc/M.Engg. in CSE — Data Science specialization",
    "credits": 36,
    "electiveCredits": 21,
    "electiveCount": 7,
    "mandatoryCredits": 3,
    "thesisCredits": 12,
    "maxOutsideElectives": 2,
    "courseSource": "https://cse.bracu.ac.bd/postgraduate/program",
    "courseSourceChecked": "2026-11-25",
    "offeringSource": "Spring 27 Postgraduate Courses V1.pdf",
    "offeringSourceChecked": "2026-12-25",
    "knownSemesters": [
      {
        "id": "Spring 2027",
        "short": "Sp 27",
        "source": "Spring 27 Postgraduate Courses V1.pdf"
      }
    ],
    "defaultTerms": [
      "Spring 2027",
      "Summer 2027",
      "Fall 2027",
      "Spring 2028"
    ],
    "termOptions": [
      "Spring 2027",
      "Summer 2027",
      "Fall 2027",
      "Spring 2028",
      "Summer 2028",
      "Fall 2028",
      "Spring 2029",
      "Summer 2029",
      "Fall 2029",
      "TBA"
    ]
  },
  "topicGroups": [
    {
      "name": "Mathematical foundations",
      "short": "Math foundations",
      "topics": [
        "optimization",
        "probability",
        "graphs"
      ]
    },
    {
      "name": "Models and architectures",
      "short": "Models",
      "topics": [
        "dl",
        "transformers",
        "llm",
        "vlm",
        "generative",
        "threed",
        "representation"
      ]
    },
    {
      "name": "Decision-making and agents",
      "short": "Agents and decisions",
      "topics": [
        "rl",
        "robotics",
        "agents",
        "posttraining"
      ]
    },
    {
      "name": "Research and engineering practice",
      "short": "Research and engineering",
      "topics": [
        "research",
        "evaluation",
        "scaling",
        "mlops",
        "classical",
        "responsible"
      ]
    }
  ],
  "topics": {
    "optimization": {
      "name": "Optimization",
      "a": 3,
      "i": 2,
      "acad": "Derive training objectives, handle constraints and reason about convergence.",
      "ind": "Tune training runs, debug instability, and solve scheduling and allocation problems."
    },
    "probability": {
      "name": "Probability and uncertainty",
      "a": 3,
      "i": 2,
      "acad": "Bayesian reasoning, inference algorithms and uncertainty quantification.",
      "ind": "Calibrated predictions, A/B testing and risk-aware decisions."
    },
    "graphs": {
      "name": "Graphs and structure",
      "a": 2,
      "i": 2,
      "acad": "Graph neural networks, structured prediction and combinatorial problems.",
      "ind": "Recommenders, knowledge graphs, and fraud and network analysis.",
      "fill": "Partly covered by CSE756 and CSE717. Take CSE708 if you use the reserve, or read Hamilton’s <i>Graph Representation Learning</i>."
    },
    "dl": {
      "name": "Deep learning training",
      "a": 3,
      "i": 3,
      "acad": "Design architectures and training recipes, and explain why they work.",
      "ind": "Train, fine-tune and debug models in PyTorch."
    },
    "transformers": {
      "name": "Transformers and attention",
      "a": 3,
      "i": 3,
      "acad": "Attention mechanics, positional encoding and scaling behaviour.",
      "ind": "Adapt transformer models to new data and products."
    },
    "llm": {
      "name": "Large language models",
      "a": 3,
      "i": 3,
      "acad": "How LLMs learn, reason and fail.",
      "ind": "Fine-tune, prompt, evaluate and serve LLMs."
    },
    "vlm": {
      "name": "Vision and VLMs",
      "a": 3,
      "i": 3,
      "acad": "Multimodal alignment, visual grounding and hallucination.",
      "ind": "Visual search, document understanding and multimodal assistants."
    },
    "generative": {
      "name": "Generative models",
      "a": 3,
      "i": 3,
      "acad": "Diffusion and score-based theory, and likelihood-based models.",
      "ind": "Image, video and audio generation, and synthetic data."
    },
    "threed": {
      "name": "3D vision",
      "a": 2,
      "i": 2,
      "acad": "Neural scene representations such as NeRF, and point clouds.",
      "ind": "AR, autonomous driving and robot mapping."
    },
    "representation": {
      "name": "Representation learning",
      "a": 3,
      "i": 2,
      "acad": "Self-supervised and contrastive learning, and embedding geometry.",
      "ind": "Embeddings for search, retrieval and recommendation."
    },
    "rl": {
      "name": "Reinforcement learning",
      "a": 3,
      "i": 2,
      "acad": "Policy optimization, model-based RL and world models.",
      "ind": "Control, recommendation, game AI and LLM training."
    },
    "robotics": {
      "name": "Robot perception and control",
      "a": 2,
      "i": 2,
      "acad": "Learned policies, imitation learning and sim-to-real transfer.",
      "ind": "Warehouse automation, manipulation and autonomous systems."
    },
    "agents": {
      "name": "Agents and planning",
      "a": 2,
      "i": 3,
      "acad": "Planning, hierarchical decision-making and multi-agent systems.",
      "ind": "LLM agents that plan and use tools.",
      "note": "CSE753 covers planning and multi-agent RL, but not LLM agents that use tools. Build one small tool-using agent and read the ReAct paper."
    },
    "posttraining": {
      "name": "LLM post-training",
      "a": 3,
      "i": 3,
      "acad": "Alignment methods such as RLHF and DPO, and reward modelling.",
      "ind": "Instruction and preference tuning of in-house models, often with LoRA.",
      "fill": "Not in any syllabus. Read the InstructGPT and DPO papers, then try LoRA and preference tuning with Hugging Face TRL. CSE753’s PPO is the foundation."
    },
    "research": {
      "name": "Research and writing",
      "a": 3,
      "i": 1,
      "acad": "Formulate questions, design studies and write papers.",
      "ind": "Research roles expect publications; engineers write design documents."
    },
    "evaluation": {
      "name": "Evaluation and experiments",
      "a": 3,
      "i": 3,
      "acad": "Strong baselines, ablations and statistical comparisons.",
      "ind": "Offline and online evaluation, benchmarks and quality monitoring."
    },
    "scaling": {
      "name": "Efficient training at scale",
      "a": 2,
      "i": 3,
      "acad": "Training large models on limited compute.",
      "ind": "Distributed training, mixed precision and GPU efficiency.",
      "fill": "Learn PyTorch distributed training (DDP, FSDP) and mixed precision while running thesis experiments."
    },
    "mlops": {
      "name": "MLOps and deployment",
      "a": 1,
      "i": 3,
      "acad": "Reproducible pipelines and code releases.",
      "ind": "Deploy, monitor and maintain models in production.",
      "fill": "Mainly an industry skill. Read Chip Huyen’s <i>Designing Machine Learning Systems</i>, and deploy your thesis model as a small demo."
    },
    "classical": {
      "name": "Classical ML",
      "a": 1,
      "i": 3,
      "acad": "Baselines and theory for tabular data.",
      "ind": "Gradient boosting and tabular models are still everyday tools.",
      "fill": "Comes from your Data Science background. Refresh with <i>An Introduction to Statistical Learning</i>."
    },
    "responsible": {
      "name": "Responsible AI",
      "a": 2,
      "i": 2,
      "acad": "Interpretability, fairness and safety research.",
      "ind": "Bias audits, explainability and regulatory compliance.",
      "fill": "Touched on in four of your courses. For depth, read Molnar’s <i>Interpretable Machine Learning</i>."
    }
  },
  "courses": [
    {
      "code": "CSE710",
      "title": "Advanced Artificial Intelligence",
      "short": "Advanced AI",
      "credits": 3,
      "type": "datascience",
      "category": "core",
      "role": "Core AI · Broad AI survey & search methods",
      "description": "Heuristic search, game playing, constraint satisfaction, classical planning, knowledge representation, and introductory probabilistic reasoning.",
      "recommended": false,
      "why": "A survey whose topics your chosen courses cover in more depth.",
      "topics": {
        "probability": 1,
        "rl": 1,
        "generative": 1,
        "responsible": 1,
        "agents": 1
      },
      "prerequisites": [],
      "preparation": [
        "CSE711",
        "CSE752",
        "CSE756"
      ],
      "resources": [
        [
          "UC Berkeley CS 188: Introduction to Artificial Intelligence",
          "https://inst.eecs.berkeley.edu/~cs188/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE710",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Prof. Dr. Golam Rabiul Alam (GRA)",
          "sections": [
            {
              "faculty": "GRA",
              "day": "Monday",
              "time": "6:30pm",
              "facultyName": "Prof. Dr. Golam Rabiul Alam (GRA)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE711",
      "title": "Advanced Machine Learning",
      "short": "Advanced ML",
      "credits": 3,
      "type": "datascience",
      "category": "found",
      "role": "ML Core & Gateway course",
      "description": "Gradient descent, bias-variance tradeoff, tree ensembles (Random Forest, Gradient Boosting), clustering, dimensionality reduction (PCA, t-SNE, UMAP), SVM, XGBoost, and neural network foundations.",
      "recommended": false,
      "why": "Mostly conventional ML that you likely know already.",
      "topics": {
        "classical": 2,
        "evaluation": 1,
        "mlops": 1,
        "dl": 1
      },
      "prerequisites": [
        "PREP"
      ],
      "preparation": [],
      "resources": [
        [
          "Stanford CS229: Machine Learning",
          "https://cs229.stanford.edu/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE711",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE713",
      "title": "Advanced Syntactic Pattern Recognition",
      "short": "Advanced Syntactic Pattern Recognition",
      "credits": 3,
      "type": "datascience",
      "category": "core",
      "role": "Core AI · Grammatical & structural patterns",
      "description": "Formal grammars, string and tree languages, parsing algorithms, error-correcting parsing, grammatical inference, and structural shape analysis.",
      "recommended": false,
      "why": "",
      "topics": {
        "research": 1,
        "evaluation": 1,
        "classical": 1
      },
      "prerequisites": [],
      "preparation": [
        "CSE711"
      ],
      "resources": [
        [
          "MIT 6.045J: Automata, Computability, and Complexity",
          "https://ocw.mit.edu/courses/6-045j-automata-computability-and-complexity-spring-2011/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE713",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mr. Annajiat Alim Rasel (AAR)",
          "sections": [
            {
              "faculty": "AAR",
              "day": "Sunday",
              "time": "6:30pm",
              "facultyName": "Mr. Annajiat Alim Rasel (AAR)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE716",
      "title": "Advanced Database Systems",
      "short": "Advanced Database Systems",
      "credits": 3,
      "type": "datascience",
      "category": "found",
      "role": "Data Systems · Query engines & storage",
      "description": "Relational query optimization, transaction processing, concurrency control, distributed databases, NoSQL and column-store engines.",
      "recommended": false,
      "why": "",
      "topics": {
        "mlops": 1,
        "scaling": 1,
        "evaluation": 1
      },
      "prerequisites": [
        "PREP"
      ],
      "preparation": [],
      "resources": [
        [
          "CMU 15-445: Database Systems",
          "https://15445.courses.cs.cmu.edu/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE716",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE717",
      "title": "Mathematical Programming",
      "short": "Math Programming",
      "credits": 3,
      "type": "datascience",
      "category": "found",
      "role": "Foundation · Optimization for ML/RL & system design",
      "description": "Lagrange multipliers, linear programming, Simplex, duality, interior-point methods, convex sets and functions, unconstrained and constrained nonlinear programming, and KKT optimality conditions.",
      "recommended": true,
      "why": "The most direct mathematical programming and optimization course in the specialization.",
      "topics": {
        "optimization": 2,
        "rl": 1,
        "robotics": 1,
        "graphs": 1
      },
      "prerequisites": [
        "PREP"
      ],
      "preparation": [],
      "resources": [
        [
          "Boyd & Vandenberghe: Convex Optimization",
          "https://web.stanford.edu/~boyd/cvxbook/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE717",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Professor Dr. Kaykobad (KYK)",
          "sections": [
            {
              "faculty": "KYK",
              "day": "Tuesday",
              "time": "6:30pm",
              "facultyName": "Professor Dr. Kaykobad (KYK)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE741",
      "title": "Advanced Cloud Computing",
      "short": "Advanced Cloud Computing",
      "credits": 3,
      "type": "datascience",
      "category": "found",
      "role": "Infrastructure · Scalable cloud platforms",
      "description": "Virtualization, containers, orchestration (Kubernetes), microservices, cloud storage, elasticity, multi-tenant architectures.",
      "recommended": false,
      "why": "",
      "topics": {
        "scaling": 1,
        "mlops": 1
      },
      "prerequisites": [],
      "preparation": [
        "CSE705"
      ],
      "resources": [
        [
          "Google Cloud Skills Boost",
          "https://www.cloudskillsboost.google/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE741",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE751",
      "title": "Advanced Natural Language Processing",
      "short": "Advanced NLP",
      "credits": 3,
      "type": "datascience",
      "category": "adv",
      "role": "Advanced AI · Language models & transformer NLP",
      "description": "Embeddings, sequence models, self-attention, transformers, BERT, LLMs, prompting, instruction tuning, evaluation, and multilingual NLP.",
      "recommended": true,
      "why": "The language-focused path into NLP and LLM research; check the assessment balance before enrolling.",
      "topics": {
        "llm": 2,
        "transformers": 2,
        "representation": 1,
        "probability": 1,
        "research": 1,
        "responsible": 1
      },
      "prerequisites": [
        "CSE752"
      ],
      "preparation": [
        "CSE713"
      ],
      "resources": [
        [
          "Stanford CS224N: NLP with Deep Learning",
          "https://web.stanford.edu/class/cs224n/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE751",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Dr. Farig Yousuf Sadeque (FYS) (Two sections)",
          "sections": [
            {
              "faculty": "FYS (Sec 1)",
              "day": "Monday",
              "time": "6:30pm",
              "facultyName": "Dr. Farig Yousuf Sadeque (FYS)"
            },
            {
              "faculty": "FYS (Sec 2)",
              "day": "Tuesday",
              "time": "6:30pm",
              "facultyName": "Dr. Farig Yousuf Sadeque (FYS)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE752",
      "title": "Deep Neural Networks",
      "short": "Deep Neural Networks",
      "credits": 3,
      "type": "datascience",
      "category": "core",
      "role": "Core Foundation · Primary gateway unlocking specialized AI",
      "description": "Backpropagation, CNNs, RNNs, VAEs and GANs, transformers (BERT, GPT), optimizers (Adam, AdamW), normalization (LayerNorm, BatchNorm), and self-supervised learning.",
      "recommended": true,
      "why": "Shared neural-network foundation for the later vision, NLP, generative, and reinforcement-learning courses.",
      "topics": {
        "dl": 2,
        "transformers": 2,
        "representation": 1,
        "generative": 1,
        "optimization": 1,
        "llm": 1,
        "vlm": 1
      },
      "prerequisites": [
        "CSE711"
      ],
      "preparation": [
        "CSE706"
      ],
      "resources": [
        [
          "DeepLearning.AI: Deep Learning Specialization",
          "https://www.coursera.org/specializations/deep-learning"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE752",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mr. Moin Mostakim (MMM), Mr. Khondaker Refai Arafat (External faculty)",
          "sections": [
            {
              "faculty": "MMM",
              "day": "Saturday",
              "time": "6:30pm",
              "facultyName": "Mr. Moin Mostakim (MMM)"
            },
            {
              "faculty": "Arafat",
              "day": "Wednesday",
              "time": "6:30pm",
              "facultyName": "Mr. Khondaker Refai Arafat (External)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE753",
      "title": "Advanced Reinforcement Learning",
      "short": "Advanced RL",
      "credits": 3,
      "type": "datascience",
      "category": "adv",
      "role": "Advanced AI · Sequential decisions, agents & control",
      "description": "MDPs, DQN, policy gradients, actor-critic, PPO and TRPO, world models and MPC, multi-agent RL, offline RL, reward learning, and RLHF.",
      "recommended": true,
      "why": "The dedicated course for reinforcement learning and sequential decision-making.",
      "topics": {
        "rl": 2,
        "robotics": 2,
        "agents": 2,
        "posttraining": 1,
        "optimization": 1,
        "responsible": 1
      },
      "prerequisites": [
        "CSE752"
      ],
      "preparation": [
        "CSE756",
        "CSE717"
      ],
      "resources": [
        [
          "UC Berkeley CS 285: Deep Reinforcement Learning",
          "https://rail.eecs.berkeley.edu/deeprlcourse/"
        ],
        [
          "David Silver: Reinforcement Learning course",
          "https://davidstarsilver.wordpress.com/teaching/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE753",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE754",
      "title": "Deep Learning for Computer Vision",
      "short": "Computer Vision",
      "credits": 3,
      "type": "datascience",
      "category": "adv",
      "role": "Advanced AI · Visual perception & spatial models",
      "description": "Object detection (YOLO, Faster R-CNN), semantic & instance segmentation, Vision Transformers (ViT), multimodal models (CLIP, LLaVA), diffusion models, and 3D vision.",
      "recommended": true,
      "why": "The clearest route to visual intelligence and vision-language models.",
      "topics": {
        "vlm": 2,
        "threed": 2,
        "representation": 2,
        "generative": 1,
        "transformers": 1,
        "dl": 1,
        "robotics": 1,
        "scaling": 1,
        "responsible": 1
      },
      "prerequisites": [
        "CSE752"
      ],
      "preparation": [],
      "resources": [
        [
          "Stanford CS231n: Deep Learning for Computer Vision",
          "https://cs231n.stanford.edu/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE754",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Dr. Md Ashraful Alam (ASA)",
          "sections": [
            {
              "faculty": "ASA",
              "day": "Wednesday",
              "time": "6:30pm",
              "facultyName": "Dr. Md Ashraful Alam (ASA)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE755",
      "title": "Generative Machine Learning",
      "short": "Generative ML",
      "credits": 3,
      "type": "datascience",
      "category": "adv",
      "role": "Advanced AI · Modern deep generative modeling",
      "description": "Latent variable models, autoregressive models, VAEs, GANs, diffusion and score-based models, continuous normalizing flows, and sampling algorithms.",
      "recommended": true,
      "why": "A deeper mathematical treatment of generative model families.",
      "topics": {
        "generative": 2,
        "probability": 1,
        "llm": 1,
        "vlm": 1,
        "responsible": 1
      },
      "prerequisites": [
        "CSE752",
        "CSE756"
      ],
      "preparation": [],
      "resources": [
        [
          "Stanford CS236: Deep Generative Models",
          "https://deepgenerativemodels.github.io/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE755",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mr. Moin Mostakim (MMM), Mr. Zaber Mohammad (ZMD)",
          "sections": [
            {
              "faculty": "MMM",
              "day": "Tuesday",
              "time": "6:30pm",
              "facultyName": "Mr. Moin Mostakim (MMM)"
            },
            {
              "faculty": "ZMD",
              "day": "Wednesday",
              "time": "6:30pm",
              "facultyName": "Mr. Zaber Mohammad (ZMD)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE756",
      "title": "Probabilistic Graphical Models",
      "short": "Graphical Models",
      "credits": 3,
      "type": "datascience",
      "category": "found",
      "role": "Foundation · Uncertainty reasoning & generative probabilistic base",
      "description": "Bayesian networks, Markov random fields, belief propagation, MCMC, HMMs, Kalman filters, variational inference, structure learning, and d-separation.",
      "recommended": true,
      "why": "Builds probability, inference, and uncertainty foundations that complement generative learning.",
      "topics": {
        "probability": 2,
        "generative": 1,
        "graphs": 1,
        "robotics": 1
      },
      "prerequisites": [
        "PREP"
      ],
      "preparation": [
        "CSE708"
      ],
      "resources": [
        [
          "Stanford CS228: Probabilistic Graphical Models",
          "https://ermongroup.github.io/cs228/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE756",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Ipshita Bonhi Upoma (IBU)",
          "sections": [
            {
              "faculty": "IBU",
              "day": "Saturday",
              "time": "2:00pm",
              "facultyName": "Ipshita Bonhi Upoma (IBU)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE757",
      "title": "Machine Learning Systems Design",
      "short": "ML Systems",
      "credits": 3,
      "type": "datascience",
      "category": "systems",
      "role": "Systems & Domain · Production ML & MLOps pipelines",
      "description": "End-to-end ML lifecycle, feature stores, model serving, low-latency inference, model monitoring, continuous training, and hardware profiling.",
      "recommended": false,
      "why": "Engineering-focused and light on math; useful mainly for industry roles.",
      "topics": {
        "mlops": 2,
        "scaling": 2,
        "evaluation": 1
      },
      "prerequisites": [],
      "preparation": [
        "CSE711",
        "CSE752",
        "CSE716",
        "CSE741",
        "CSE705",
        "CSE706"
      ],
      "resources": [
        [
          "Chip Huyen: Designing Machine Learning Systems",
          "https://huyenchip.com/machine-learning-systems-design/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE757",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE758",
      "title": "Data Mining",
      "short": "Data Mining",
      "credits": 3,
      "type": "datascience",
      "category": "core",
      "role": "Core AI · Pattern discovery & association analysis",
      "description": "Frequent pattern mining, association rules, clustering large databases, outlier detection, web and graph mining.",
      "recommended": false,
      "why": "Classic data mining that overlaps your background.",
      "topics": {
        "classical": 2,
        "graphs": 1,
        "scaling": 1
      },
      "prerequisites": [
        "CSE711"
      ],
      "preparation": [
        "CSE708"
      ],
      "resources": [
        [
          "Stanford CS246: Mining Massive Data Sets",
          "https://web.stanford.edu/class/cs246/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE758",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Prof. Dr. Shafiul Alam Shuvo (SAS, External faculty)",
          "sections": [
            {
              "faculty": "SAS",
              "day": "Saturday",
              "time": "2:00pm",
              "facultyName": "Prof. Dr. Shafiul Alam Shuvo (SAS)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE759",
      "title": "AI in Healthcare and Medicine",
      "short": "AI in Healthcare and Medicine",
      "credits": 3,
      "type": "datascience",
      "category": "systems",
      "role": "Systems & Domain · Clinical AI applications",
      "description": "Medical image segmentation, EHR analytics, physiological time series, survival analysis, regulatory standards, and clinical validation.",
      "recommended": false,
      "why": "",
      "topics": {
        "evaluation": 1,
        "responsible": 1,
        "vlm": 1,
        "probability": 1
      },
      "prerequisites": [
        "CSE752"
      ],
      "officialPrerequisites": [
        "CSE752"
      ],
      "preparation": [
        "CSE751",
        "CSE754",
        "CSE756"
      ],
      "resources": [
        [
          "MIT 6.S897: Machine Learning for Healthcare",
          "https://ocw.mit.edu/courses/6-s897-machine-learning-for-healthcare-spring-2019/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE759",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mr. Khondaker Refai Arafat (External faculty)",
          "note": "Prerequisite: CSE752 (listed in Spring 2027 PDF).",
          "sections": [
            {
              "faculty": "Arafat",
              "day": "Saturday",
              "time": "6:30pm",
              "facultyName": "Mr. Khondaker Refai Arafat (External)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE761",
      "title": "Big Data Analytics",
      "short": "Big Data",
      "credits": 3,
      "type": "datascience",
      "category": "systems",
      "role": "Systems & Domain · Distributed data processing",
      "description": "Hadoop ecosystem, Apache Spark, distributed streaming (Kafka, Flink), graph computation, and distributed ML algorithms.",
      "recommended": false,
      "why": "Framework-focused and light on math.",
      "topics": {
        "scaling": 2,
        "classical": 1,
        "graphs": 1
      },
      "prerequisites": [
        "CSE758"
      ],
      "preparation": [
        "CSE716",
        "CSE741",
        "CSE706"
      ],
      "resources": [
        [
          "Stanford CS246: Mining Massive Data Sets",
          "https://web.stanford.edu/class/cs246/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE761",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Prof. Dr. Golam Rabiul Alam (GRA)",
          "sections": [
            {
              "faculty": "GRA",
              "day": "Thursday",
              "time": "6:30pm",
              "facultyName": "Prof. Dr. Golam Rabiul Alam (GRA)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE762",
      "title": "Fairness, Ethics, and Explainability in AI",
      "short": "Fairness and XAI",
      "credits": 3,
      "type": "datascience",
      "category": "adv",
      "role": "Advanced AI · Responsible AI & interpretability",
      "description": "Algorithmic fairness definitions, bias auditing, XAI (LIME, SHAP, integrated gradients), privacy-preserving ML, and ethical governance.",
      "recommended": false,
      "why": "Essay-heavy, the highest grade risk for you.",
      "topics": {
        "responsible": 2
      },
      "prerequisites": [],
      "preparation": [
        "CSE711",
        "CSE752"
      ],
      "resources": [
        [
          "Interpretable Machine Learning by Christoph Molnar",
          "https://christophm.github.io/interpretable-ml-book/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE762",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE763",
      "title": "Advanced Bioinformatics",
      "short": "Advanced Bioinformatics",
      "credits": 3,
      "type": "datascience",
      "category": "systems",
      "role": "Systems & Domain · Computational biology",
      "description": "Sequence alignment, genome assembly, phylogenetic analysis, RNA-Seq analysis, protein structure prediction, and molecular dynamics.",
      "recommended": false,
      "why": "",
      "topics": {
        "representation": 1,
        "probability": 1,
        "evaluation": 1
      },
      "prerequisites": [],
      "preparation": [
        "CSE711",
        "CSE758"
      ],
      "resources": [
        [
          "MIT 7.91J: Foundations of Computational and Systems Biology",
          "https://ocw.mit.edu/courses/7-91j-foundations-of-computational-and-systems-biology-spring-2014/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE763",
      "sourceGroup": "Data Science",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE705",
      "title": "Computer Communications and Networks",
      "short": "Computer Communications and Networks",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "General elective option",
      "description": "Advanced networking principles, transport protocols, switching, queuing theory, network management and performance analysis.",
      "recommended": false,
      "why": "",
      "topics": {
        "scaling": 1,
        "mlops": 1
      },
      "prerequisites": [],
      "preparation": [
        "PREP"
      ],
      "resources": [
        [
          "Computer Networking: A Top-Down Approach resources",
          "https://gaia.cs.umass.edu/kurose_ross/index.php"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE705",
      "sourceGroup": "General",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Dr. Md. Sakir Hossain (MSAH)",
          "sections": [
            {
              "faculty": "MSAH (routine: MASH)",
              "day": "Monday",
              "time": "6:30pm",
              "facultyName": "Dr. Md. Sakir Hossain (MSAH)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE706",
      "title": "Advanced Parallel Algorithm",
      "short": "Advanced Parallel Algorithm",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "General elective option",
      "description": "Parallel programming paradigms, shared vs distributed memory, SIMD/GPU computing, parallel complexity, synchronization and scalability.",
      "recommended": false,
      "why": "",
      "topics": {
        "scaling": 2,
        "optimization": 1
      },
      "prerequisites": [],
      "preparation": [
        "PREP"
      ],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE706",
      "sourceGroup": "General",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mr. Annajiat Alim Rasel (AAR)",
          "sections": [
            {
              "faculty": "AAR",
              "day": "Sunday",
              "time": "2:00pm",
              "facultyName": "Mr. Annajiat Alim Rasel (AAR)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE707",
      "title": "Distributed Computing Systems",
      "short": "Distributed Computing Systems",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {
        "scaling": 1,
        "mlops": 1
      },
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE707",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Dr. Muhammad Nur Yanhaona (MNY)",
          "sections": [
            {
              "faculty": "MNY",
              "day": "Saturday",
              "time": "2:00pm",
              "facultyName": "Dr. Muhammad Nur Yanhaona (MNY)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE708",
      "title": "Graph Theory",
      "short": "Graph Theory",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "General elective option",
      "description": "Eulerian and Hamiltonian graphs, trees, planarity, colouring, Markov chains, matchings, network flow, and spectral graph theory.",
      "recommended": false,
      "why": "",
      "topics": {
        "graphs": 2,
        "probability": 1,
        "optimization": 1
      },
      "prerequisites": [
        "PREP"
      ],
      "preparation": [],
      "resources": [
        [
          "Stanford CS224W: Machine Learning with Graphs",
          "https://web.stanford.edu/class/cs224w/"
        ]
      ],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE708",
      "sourceGroup": "General",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Professor Dr. Kaykobad (KYK)",
          "sections": [
            {
              "faculty": "KYK",
              "day": "Monday",
              "time": "6:30pm",
              "facultyName": "Professor Dr. Kaykobad (KYK)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE709",
      "title": "Computational Geometry",
      "short": "Computational Geometry",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Catalog only elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {
        "graphs": 1,
        "optimization": 1
      },
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE709",
      "sourceGroup": "Catalog only",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE715",
      "title": "Neural Networks and Fuzzy System",
      "short": "NN and Fuzzy",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Catalog only elective option",
      "description": "Classical neural networks, fuzzy set theory, fuzzy logic controllers, and neuro-fuzzy hybrid architectures (ANFIS).",
      "recommended": false,
      "why": "Historical theory plus fuzzy systems; its modern half duplicates CSE752.",
      "topics": {
        "dl": 1,
        "transformers": 1,
        "generative": 1
      },
      "prerequisites": [],
      "preparation": [
        "CSE752"
      ],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE715",
      "sourceGroup": "Catalog only",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE718",
      "title": "Petri-Net Theory and System Modeling",
      "short": "Petri-Net Theory and System Modeling",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Catalog only elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {
        "graphs": 1,
        "optimization": 1
      },
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE718",
      "sourceGroup": "Catalog only",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE720",
      "title": "Computer Graphics and Animation",
      "short": "Computer Graphics and Animation",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Catalog only elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {
        "threed": 1,
        "representation": 1
      },
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE720",
      "sourceGroup": "Catalog only",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE721",
      "title": "Introduction to Cryptography",
      "short": "Introduction to Cryptography",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE721",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Prof. Dr. Md Sadek Ferdous (SDF), Dr. Muhammad Iqbal Hossain (MIH)",
          "sections": [
            {
              "faculty": "MIH",
              "day": "Tuesday",
              "time": "6:30pm",
              "facultyName": "Dr. Muhammad Iqbal Hossain (MIH)"
            },
            {
              "faculty": "SDF",
              "day": "Tuesday",
              "time": "6:30pm",
              "facultyName": "Prof. Dr. Md Sadek Ferdous (SDF)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE722",
      "title": "Applied Cryptography",
      "short": "Applied Cryptography",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Listed as Applied Cryptography in the Spring 2027 course list (catalog title: Applied Cryptography and Cryptographic Protocols). Confirm elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE722",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mr. Zaber Mohammad (ZMD)",
          "sections": [
            {
              "faculty": "ZMD",
              "day": "Monday",
              "time": "6:30pm",
              "facultyName": "Mr. Zaber Mohammad (ZMD)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE723",
      "title": "Web Security",
      "short": "Web Security",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE723",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mr. Md. Asadujjaman Noor (External Faculty)",
          "sections": [
            {
              "faculty": "Asadujjaman",
              "day": "Monday",
              "time": "6:30pm",
              "facultyName": "Mr. Md. Asadujjaman Noor (External)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE724",
      "title": "Ethical Hacking",
      "short": "Ethical Hacking",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE724",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mr. Shahee Mirza (External faculty)",
          "sections": [
            {
              "faculty": "Shahee",
              "day": "Tuesday",
              "time": "6:30pm",
              "facultyName": "Mr. Shahee Mirza (External)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE725",
      "title": "Cybersecurity Policy and Risk Management",
      "short": "Cybersecurity Policy and Risk Management",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE725",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE726",
      "title": "Information Assurance and Human Factors",
      "short": "Information Assurance and Human Factors",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE726",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Dr. S M Taiabul Haque (TLQ)",
          "sections": [
            {
              "faculty": "TLQ",
              "day": "Wednesday",
              "time": "6:30pm",
              "facultyName": "Dr. S M Taiabul Haque (TLQ)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE727",
      "title": "Digital Forensics",
      "short": "Digital Forensics",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE727",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mahzabin Alamgir (MHZA) (External faculty)",
          "sections": [
            {
              "faculty": "MHZA",
              "day": "Thursday",
              "time": "6:30pm",
              "facultyName": "Mahzabin Alamgir (MHZA)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE728",
      "title": "Privacy Enhancing Technologies",
      "short": "Privacy Enhancing Technologies",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE728",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE729",
      "title": "Blockchain and Distributed Ledger",
      "short": "Blockchain and Distributed Ledger",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE729",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE730",
      "title": "Threat Intelligence and Incident Response",
      "short": "Threat Intelligence and Incident Response",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE730",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mr. S. M. Mizanur Rahman (IBBL, External Faculty)",
          "sections": [
            {
              "faculty": "Mizanur",
              "day": "Saturday",
              "time": "6:30pm",
              "facultyName": "Mr. S. M. Mizanur Rahman (IBBL)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE731",
      "title": "HCI and Design",
      "short": "HCI and Design",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "General elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {
        "responsible": 1,
        "evaluation": 1
      },
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE731",
      "sourceGroup": "General",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Dr. Novia Nurain (DNVN) (External faculty)",
          "sections": [
            {
              "faculty": "DNVN",
              "day": "Saturday",
              "time": "6:30pm",
              "facultyName": "Dr. Novia Nurain (DNVN)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE732",
      "title": "Advanced Quantum Computing",
      "short": "Advanced Quantum Computing",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Catalog only elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {
        "optimization": 1,
        "representation": 1
      },
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE732",
      "sourceGroup": "Catalog only",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE771",
      "title": "Economics of Cybersecurity",
      "short": "Economics of Cybersecurity",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE771",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": false
        }
      }
    },
    {
      "code": "CSE772",
      "title": "Secure Programming",
      "short": "Secure Programming",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE772",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Dr. Sarker Tanveer Ahmed Rumee (External faculty)",
          "sections": [
            {
              "faculty": "Rumee",
              "day": "Saturday",
              "time": "6:30pm",
              "facultyName": "Dr. Sarker Tanveer Ahmed Rumee (External)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE773",
      "title": "Usable Security and Privacy",
      "short": "Usable Security and Privacy",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE773",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Dr. S M Taiabul Haque (TLQ)",
          "sections": [
            {
              "faculty": "TLQ",
              "day": "Monday",
              "time": "6:30pm",
              "facultyName": "Dr. S M Taiabul Haque (TLQ)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE774",
      "title": "Malware Analysis",
      "short": "Malware Analysis",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Cybersecurity elective option",
      "description": "Catalog-listed course outside the Data Science specialization. Confirm its offering and elective approval before adding it.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE774",
      "sourceGroup": "Cybersecurity",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Mr. Md. Asadujjaman Noor (External Faculty)",
          "sections": [
            {
              "faculty": "Asadujjaman",
              "day": "Wednesday",
              "time": "6:30pm",
              "facultyName": "Mr. Md. Asadujjaman Noor (External)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE799A",
      "title": "Gamification – Engineering User Engagement",
      "short": "Gamification",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "General elective option",
      "description": "Listed under CSE Courses (General) in the Spring 2027 course list. Confirm elective approval before adding it to a Data Science plan.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "General",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Prof. Dr. Matin Saad Abdullah (MSA)",
          "sections": [
            {
              "faculty": "MSA",
              "day": "Saturday",
              "time": "6:30pm",
              "facultyName": "Prof. Dr. Matin Saad Abdullah (MSA)"
            }
          ]
        }
      }
    },
    {
      "code": "BUS528",
      "title": "Management Information Systems",
      "short": "Management Information Systems",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Approved MBA elective option (max 2)",
      "description": "Approved Business School (BBS) MBA course from the Spring 2027 postgraduate list. Only two MBA courses may be taken, and semester availability is at BBS discretion.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "MBA (BBS)",
      "offerings": {
        "Spring 2027": {
          "offered": "check",
          "note": "BBS discretion — contact Business School for semester offering"
        }
      }
    },
    {
      "code": "BUS524",
      "title": "Quantitative Techniques in Business Operations",
      "short": "Quantitative Techniques in Business Operations",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Approved MBA elective option (max 2)",
      "description": "Approved Business School (BBS) MBA course from the Spring 2027 postgraduate list. Only two MBA courses may be taken, and semester availability is at BBS discretion.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "MBA (BBS)",
      "offerings": {
        "Spring 2027": {
          "offered": "check",
          "note": "BBS discretion — contact Business School for semester offering"
        }
      }
    },
    {
      "code": "BUS620",
      "title": "Business Research Methods and Data Analytics",
      "short": "Business Research Methods and Data Analytics",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Approved MBA elective option (max 2)",
      "description": "Approved Business School (BBS) MBA course from the Spring 2027 postgraduate list. Only two MBA courses may be taken, and semester availability is at BBS discretion.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "MBA (BBS)",
      "offerings": {
        "Spring 2027": {
          "offered": "check",
          "note": "BBS discretion — contact Business School for semester offering"
        }
      }
    },
    {
      "code": "ITM630",
      "title": "Technology Management and Innovation",
      "short": "Technology Management and Innovation",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Approved MBA elective option (max 2)",
      "description": "Approved Business School (BBS) MBA course from the Spring 2027 postgraduate list. Only two MBA courses may be taken, and semester availability is at BBS discretion.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "MBA (BBS)",
      "offerings": {
        "Spring 2027": {
          "offered": "check",
          "note": "BBS discretion — contact Business School for semester offering"
        }
      }
    },
    {
      "code": "ITM652",
      "title": "Digital Media Analytics",
      "short": "Digital Media Analytics",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Approved MBA elective option (max 2)",
      "description": "Approved Business School (BBS) MBA course from the Spring 2027 postgraduate list. Only two MBA courses may be taken, and semester availability is at BBS discretion.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "MBA (BBS)",
      "offerings": {
        "Spring 2027": {
          "offered": "check",
          "note": "BBS discretion — contact Business School for semester offering"
        }
      }
    },
    {
      "code": "ITM653",
      "title": "Managing Disruptive Technologies",
      "short": "Managing Disruptive Technologies",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Approved MBA elective option (max 2)",
      "description": "Approved Business School (BBS) MBA course from the Spring 2027 postgraduate list. Only two MBA courses may be taken, and semester availability is at BBS discretion.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "MBA (BBS)",
      "offerings": {
        "Spring 2027": {
          "offered": "check",
          "note": "BBS discretion — contact Business School for semester offering"
        }
      }
    },
    {
      "code": "ITM655",
      "title": "Digital Transformation",
      "short": "Digital Transformation",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Approved MBA elective option (max 2)",
      "description": "Approved Business School (BBS) MBA course from the Spring 2027 postgraduate list. Only two MBA courses may be taken, and semester availability is at BBS discretion.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "MBA (BBS)",
      "offerings": {
        "Spring 2027": {
          "offered": "check",
          "note": "BBS discretion — contact Business School for semester offering"
        }
      }
    },
    {
      "code": "OPN623",
      "title": "Project Management",
      "short": "Project Management",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Approved MBA elective option (max 2)",
      "description": "Approved Business School (BBS) MBA course from the Spring 2027 postgraduate list. Only two MBA courses may be taken, and semester availability is at BBS discretion.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "MBA (BBS)",
      "offerings": {
        "Spring 2027": {
          "offered": "check",
          "note": "BBS discretion — contact Business School for semester offering"
        }
      }
    },
    {
      "code": "OPN632",
      "title": "Forecasting and Data Analysis",
      "short": "Forecasting and Data Analysis",
      "credits": 3,
      "type": "outside",
      "category": "outside",
      "role": "Approved MBA elective option (max 2)",
      "description": "Approved Business School (BBS) MBA course from the Spring 2027 postgraduate list. Only two MBA courses may be taken, and semester availability is at BBS discretion.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "MBA (BBS)",
      "offerings": {
        "Spring 2027": {
          "offered": "check",
          "note": "BBS discretion — contact Business School for semester offering"
        }
      }
    },
    {
      "code": "CSE791",
      "title": "Research Methodology and Seminar",
      "short": "Research Methodology and Seminar",
      "credits": 3,
      "type": "required",
      "category": "required",
      "role": "Mandatory research foundation · Unlocks Thesis Part B",
      "description": "Research methodologies, literature review, hypothesis formulation, academic writing, seminar presentation. Official prerequisite for CSE700B.",
      "recommended": false,
      "why": "",
      "topics": {
        "research": 2,
        "evaluation": 1
      },
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE791",
      "sourceGroup": "Mandatory",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Prof. Dr. Farida Chowdhury (FDC), Dr. Badhan Das (NBD), Mr. Md Tanzim Reza (TRZ)",
          "sections": [
            {
              "faculty": "FDC",
              "day": "Monday",
              "time": "6:30pm",
              "facultyName": "Prof. Dr. Farida Chowdhury (FDC)"
            },
            {
              "faculty": "TRZ",
              "day": "Monday",
              "time": "6:30pm",
              "facultyName": "Mr. Md Tanzim Reza (TRZ)"
            },
            {
              "faculty": "NBD",
              "day": "Monday",
              "time": "6:30pm",
              "facultyName": "Dr. Badhan Das (NBD)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE700",
      "title": "Thesis (single 12-credit block)",
      "short": "Thesis (single 12-credit block)",
      "credits": 12,
      "type": "thesis",
      "category": "thesis",
      "role": "Thesis option",
      "description": "Complete the approved thesis requirement.",
      "recommended": false,
      "why": "",
      "topics": {
        "research": 2,
        "evaluation": 2,
        "scaling": 1
      },
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE700",
      "sourceGroup": "Thesis",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Prof. Dr. Md Sadek Ferdous (SDF)",
          "sections": [
            {
              "faculty": "SDF",
              "day": "N/A",
              "time": "N/A",
              "facultyName": "Prof. Dr. Md Sadek Ferdous (SDF)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE700A",
      "title": "Thesis Part A",
      "short": "Thesis Part A",
      "credits": 6,
      "type": "thesis",
      "category": "thesis",
      "role": "Thesis execution · Part 1 (or 12-credit block)",
      "description": "Topic formulation, literature review, baseline implementation, exploratory experiments, and mid-term evaluation.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE700A",
      "sourceGroup": "Thesis",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Prof. Dr. Md Sadek Ferdous (SDF)",
          "note": "Listed as CSE700 Thesis in Spring 2027 PDF; confirm split CSE700A/B registration with department.",
          "sections": [
            {
              "faculty": "SDF",
              "day": "N/A",
              "time": "N/A",
              "facultyName": "Prof. Dr. Md Sadek Ferdous (SDF)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE700B",
      "title": "Thesis Part B",
      "short": "Thesis Part B",
      "credits": 6,
      "type": "thesis",
      "category": "thesis",
      "role": "Thesis execution · Part 2 & defense",
      "description": "Comprehensive experimental evaluation, ablation studies, thesis manuscript writing, and final oral examination defense.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [
        "CSE700A",
        "CSE791"
      ],
      "officialPrerequisites": [
        "CSE791"
      ],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/course/view/CSE700B",
      "sourceGroup": "Thesis",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Prof. Dr. Md Sadek Ferdous (SDF)",
          "note": "Listed as CSE700 Thesis in Spring 2027 PDF; confirm split CSE700A/B registration with department.",
          "sections": [
            {
              "faculty": "SDF",
              "day": "N/A",
              "time": "N/A",
              "facultyName": "Prof. Dr. Md Sadek Ferdous (SDF)"
            }
          ]
        }
      }
    },
    {
      "code": "CSE798",
      "title": "Project",
      "short": "Project",
      "credits": 6,
      "type": "thesis",
      "category": "thesis",
      "role": "Project option (M.Engg.)",
      "description": "Listed under Thesis and Projects in the Spring 2027 postgraduate course list (typically 6 credits for M.Engg.). Confirm credit value and degree-track applicability with the department.",
      "recommended": false,
      "why": "",
      "topics": {},
      "prerequisites": [],
      "preparation": [],
      "resources": [],
      "officialUrl": "https://cse.bracu.ac.bd/postgraduate/program",
      "sourceGroup": "Project",
      "offerings": {
        "Spring 2027": {
          "offered": true,
          "faculty": "Prof. Dr. Md Sadek Ferdous (SDF)",
          "sections": [
            {
              "faculty": "SDF",
              "facultyName": "Prof. Dr. Md Sadek Ferdous (SDF)",
              "day": "N/A",
              "time": "2:00pm"
            },
            {
              "faculty": "SDF",
              "facultyName": "Prof. Dr. Md Sadek Ferdous (SDF)",
              "day": "N/A",
              "time": "N/A"
            }
          ],
          "note": "Routine lists two N/A-day rows for SDF (one at 2:00pm and one N/A). Confirm schedule with the department."
        }
      }
    }
  ],
  "plans": [
    {
      "id": "A",
      "name": "Plan A",
      "label": "9-credit pace · one thesis block",
      "semesters": [
        [
          "CSE752",
          "CSE717"
        ],
        [
          "CSE756",
          "CSE754",
          "CSE751"
        ],
        [
          "CSE791",
          "CSE753",
          "CSE755"
        ],
        [
          "CSE700"
        ]
      ]
    },
    {
      "id": "B",
      "name": "Plan B",
      "label": "12-credit pace · one thesis block",
      "semesters": [
        [
          "CSE752",
          "CSE717"
        ],
        [
          "CSE756",
          "CSE754",
          "CSE751",
          "CSE753"
        ],
        [
          "CSE791",
          "CSE755"
        ],
        [
          "CSE700"
        ]
      ]
    },
    {
      "id": "C",
      "name": "Plan C",
      "label": "12-credit pace · split thesis · recommended",
      "semesters": [
        [
          "CSE752",
          "CSE717"
        ],
        [
          "CSE756",
          "CSE754",
          "CSE751",
          "CSE753"
        ],
        [
          "CSE791",
          "CSE755",
          "CSE700A"
        ],
        [
          "CSE700B"
        ]
      ]
    },
    {
      "id": "D",
      "name": "Plan D",
      "label": "9-credit pace · split thesis · 5 semesters",
      "semesters": [
        [
          "CSE752",
          "CSE717"
        ],
        [
          "CSE756",
          "CSE754",
          "CSE751"
        ],
        [
          "CSE753",
          "CSE755"
        ],
        [
          "CSE791",
          "CSE700A"
        ],
        [
          "CSE700B"
        ]
      ]
    }
  ],
  "checklists": [
    {
      "id": "department",
      "title": "Confirm with the department",
      "items": [
        "Can the thesis be split into CSE700A and CSE700B, and can CSE700A run alongside courses?",
        "Must CSE791 be finished before CSE700A, or only before CSE700B?",
        "Which electives are offered in each semester?",
        "Is the thesis letter-graded, and does it count toward CGPA?",
        "Is CSE708 approved as an outside-specialization course?",
        "How does the rule excluding up to two C grades appear on the transcript?"
      ]
    },
    {
      "id": "seniors",
      "title": "Ask current students",
      "items": [
        "What share of CSE751’s grade comes from paper reviews, reports and presentations?",
        "How heavy is the CSE754 project?",
        "Who teaches each course this year, and how do they grade?",
        "How demanding are the CSE717 and CSE756 exams?"
      ]
    },
    {
      "id": "skills",
      "title": "Close skill gaps",
      "items": [
        "Fine-tune a small LLM with LoRA and try preference tuning (DPO).",
        "Build one small tool-using LLM agent.",
        "Train a model with PyTorch distributed training and mixed precision.",
        "Deploy one model as a small public demo.",
        "Read chapters 2–5 of Convex Optimization alongside CSE717."
      ]
    },
    {
      "id": "thesis",
      "title": "Prepare for the thesis",
      "items": [
        "Shortlist two or three potential supervisors.",
        "Read 10–15 recent papers in two candidate directions.",
        "Use one course project as a thesis test drive.",
        "Agree a topic with a supervisor by the end of the CSE791 semester.",
        "Reproduce one baseline paper before the thesis starts.",
        "Set up compute: department GPUs, Kaggle or Colab."
      ]
    },
    {
      "id": "phd",
      "title": "Prepare PhD applications",
      "items": [
        "Pick target programs and potential advisors.",
        "Take IELTS or TOEFL.",
        "Submit a paper or post a preprint.",
        "Request letters four to six weeks before the first deadline.",
        "Draft the statement of purpose around one research story.",
        "Clean up GitHub and a personal page."
      ]
    }
  ],
  "gaps": [
    {
      "topic": "LLM post-training",
      "priority": "Highest",
      "how": "Read the InstructGPT and DPO papers, then try LoRA and preference tuning with Hugging Face TRL. CSE753’s PPO is a useful foundation."
    },
    {
      "topic": "Efficient training at scale",
      "priority": "Industry",
      "how": "Learn PyTorch distributed training (DDP, FSDP) and mixed precision while running thesis experiments."
    },
    {
      "topic": "MLOps and deployment",
      "priority": "Industry",
      "how": "Read Designing Machine Learning Systems and deploy a thesis model as a small demo."
    },
    {
      "topic": "Classical ML",
      "priority": "Industry",
      "how": "Refresh with An Introduction to Statistical Learning if needed."
    },
    {
      "topic": "Graphs and structure",
      "priority": "Both",
      "how": "Partly covered by CSE756 and CSE717. Consider CSE708 or Hamilton’s Graph Representation Learning."
    },
    {
      "topic": "Responsible AI",
      "priority": "Both",
      "how": "Touched on in several courses. Read Interpretable Machine Learning for more depth."
    },
    {
      "topic": "LLM agents",
      "priority": "Practice",
      "how": "CSE753 covers planning and multi-agent RL, not tool-using LLM agents. Build a small agent and read ReAct."
    }
  ],
  "books": [
    [
      "Before semester 1",
      "Mathematics for Machine Learning — Deisenroth, Faisal and Ong"
    ],
    [
      "CSE752",
      "Deep Learning: Foundations and Concepts — Bishop & Bishop; Understanding Deep Learning — Prince"
    ],
    [
      "CSE717",
      "Convex Optimization — Boyd & Vandenberghe, chapters 2–5"
    ],
    [
      "CSE756",
      "Probabilistic Graphical Models — Koller & Friedman"
    ],
    [
      "CSE755",
      "Probabilistic Machine Learning: Advanced Topics — Murphy"
    ],
    [
      "CSE753",
      "Reinforcement Learning: An Introduction — Sutton & Barto"
    ],
    [
      "CSE751",
      "Speech and Language Processing — Jurafsky & Martin"
    ],
    [
      "Gaps",
      "Designing Machine Learning Systems — Huyen; Graph Representation Learning — Hamilton; Interpretable Machine Learning — Molnar"
    ]
  ]
};
