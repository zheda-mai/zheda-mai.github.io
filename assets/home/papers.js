// Selected papers are determined by authorship and robotics tags below.
// Keep the homepage citations and the local paper picker's preview in sync.
function referenceLabel(paper) {
  const year = "'" + String(paper.year).slice(-2);
  if (paper.challenge) return '[' + paper.venue + year + ' Challenge 🏆]';
  let venue = paper.venue;
  if (paper.type === 'Workshop') venue += paper.venue === 'CVPR' ? ' W' : ' Workshop';
  if (paper.type === 'Preprint' && paper.paper?.includes('arxiv.org/')) venue = 'arXiv';
  if (paper.type === 'Preprint' && paper.paper?.includes('techrxiv.org/')) venue = 'TechRxiv';
  return '[' + (paper.shortName ? paper.shortName + ' · ' : '') + venue + year + ']';
}

const publicationTags = {
  "robotics": [
    "Robotics & Embodied AI",
    "#0e6ba3"
  ],
  "composition": [
    "Reasoning & Composition",
    "#8051ae"
  ],
  "continual": [
    "Continual Learning",
    "#286e50"
  ],
  "adaptation": [
    "Efficient Adaptation",
    "#ad501e"
  ],
  "benchmark": [
    "Benchmark",
    "#077577"
  ],
  "explainability": [
    "Explainability",
    "#b53a65"
  ],
  "multimodal": [
    "Multimodal AI",
    "#4d59b4"
  ],
  "time": [
    "Time Series",
    "#795d39"
  ],
  "empirical": [
    "Empirical Study",
    "#83528d"
  ],
  "understanding": [
    "Model Understanding",
    "#51647d"
  ],
  "topic-1797444782229": [
    "Memory",
    "#6544ac"
  ]
};

const papers = [
  {
    "id": "scene-transfer",
    "shortName": "CoSTA",
    "title": "Compositional Scene-Task Transfer for Multi-Task Multi-Scene Robot Learning",
    "authors": "Zheda Mai, Ke Zhang, Yifan Li, Qianzhong Chen, Xiao Zeng, Muyuan Lin, Lu Xia, Min Sun, Wei-Lun Chao, Cheng-Hao Kuo",
    "year": 2026,
    "venue": "Preprint",
    "type": "Preprint",
    "paper": "https://arxiv.org/abs/2612.10306",
    "topic": "learning",
    "figure": "scene-transfer.png",
    "alt": "A robot performing tasks in different kitchens.",
    "summary": "CoSTA recombines task and scene adapters so a robot can perform a familiar task in a kitchen where it has never seen that task demonstrated.",
    "alias": "CoSTA",
    "tags": [
      "robotics",
      "composition",
      "adaptation"
    ]
  },
  {
    "id": "reflexmem",
    "shortName": "ReflexMem",
    "title": "ReflexMem: Fast, Verified Memory for Agentic Vision-Language-Action Policies",
    "authors": "Jike Zhong, Yuxiang Lai, Ke Wang, Ming Li, Qianzhong Chen, Xi Xiao, Ethan Y. Don, Arpita Chowdhury, Shao-Yuan Lo, Konstantinos Psounis, Zheda Mai†",
    "year": 2026,
    "venue": "Preprint",
    "type": "Preprint",
    "paper": "https://arxiv.org/abs/2611.38435",
    "topic": "reasoning",
    "figure": "reflexmem.png",
    "alt": "A robot arm scooping beans.",
    "summary": "ReflexMem gives vision-language-action agents a verified memory of what actually happened, so a fleeting event can guide a decision much later.",
    "tags": [
      "robotics",
      "composition",
      "topic-1797444782229"
    ]
  },
  {
    "id": "agentic-robotics",
    "shortName": "X-Harness",
    "title": "Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents",
    "authors": "Yuxiang Lai, Jike Zhong, Yu-Jhe Li, Lan Wang, Chengzhi Liu, Youbao Tang, Ming Li, Xi Xiao, Wei-Lun Chao, Konstantinos Psounis, Xiaofeng Yang, Liang Zhao, Zheda Mai†, Ruixi Fan",
    "year": 2026,
    "venue": "Preprint",
    "type": "Preprint",
    "paper": "https://arxiv.org/abs/2611.34778",
    "project": "https://google-research.github.io/x-as-policies/",
    "code": "https://github.com/google-research/x-as-policies",
    "topic": "reasoning",
    "figure": "agentic-robotics.png",
    "alt": "Performance of X-Harness across eight benchmarks.",
    "summary": "Across 470,000+ robot trials, X-Harness tests when a vision-language model should intervene and when a robot should keep acting on its own.",
    "alias": "X-Harness",
    "tags": [
      "robotics",
      "composition",
      "empirical"
    ]
  },
  {
    "id": "world-action",
    "shortName": "WAM",
    "title": "World Action Models Are Strong Semi-Supervised Imitation Learners",
    "authors": "Jiachen Jiang, Zheda Mai, Huminhao Zhu, Yifei Yao, Zhihui Zhu",
    "year": 2026,
    "venue": "Preprint",
    "type": "Preprint",
    "paper": "https://arxiv.org/abs/2612.02020",
    "topic": "learning",
    "alias": "WAM",
    "tags": [
      "robotics",
      "adaptation"
    ],
    "figure": "world-action.png",
    "alt": "Video and action supervision for training a world action model.",
    "summary": "World action models learn to predict the future from video alone, then learn to act from a small set of action-labeled demonstrations."
  },
  {
    "id": "which-object",
    "title": "Which Object Do You Mean? A Diagnostic Benchmark of Intent Understanding through Natural Interaction for Embodied Agents",
    "authors": "Debesh Subhendu Biswas, Hilton Raj, Vishnuram A V, Haopeng Chen, Zheda Mai†, Mason James, Jinsu Yoo, Zanming Huang, Qinqian Lei, Yihao Ai, Andrew Nguyen, Ke Zhang, Lu Xia, Min Sun, Richard Kim, Cheng-Hao Kuo, Robby T. Tan, Wei-Lun Chao, Bo Wang",
    "year": 2026,
    "venue": "Preprint",
    "type": "Preprint",
    "topic": "diagnosis",
    "alias": "WOVE",
    "project": "https://corl0s.github.io/wove-benchmark/",
    "tags": [
      "robotics",
      "composition",
      "benchmark"
    ],
    "figure": "which-object.svg",
    "alt": "Concept illustration of a pointing gesture that distinguishes two similar mugs.",
    "summary": "WOVE separates language, gesture, and visibility to test how embodied agents infer which object a person means."
  },
  {
    "id": "robotics-survey",
    "title": "A Survey of Continual Learning for Robotics in the Foundation Model Era",
    "authors": "Zheda Mai, Zanming Huang, Sooyoung Jeon, Jinsu Yoo, Colin Lee, Gengyu Zhang, Haoxuan Wang, Yifan Li, Yu Kong, Yan Yan, Wei-Lun Chao",
    "year": 2026,
    "venue": "Preprint",
    "type": "Preprint",
    "paper": "https://www.techrxiv.org/doi/full/10.36227/techrxiv.176972367.76460794/v3",
    "project": "https://github.com/OSU-MLB/awesome-continual-learning-robotics-embodied-ai",
    "topic": "learning",
    "tags": [
      "robotics",
      "continual"
    ],
    "figure": "robotics-survey.svg",
    "alt": "Concept illustration of a robot retaining past capabilities while learning new ones.",
    "summary": "How can a robot learn new tasks without losing old ones? We map the methods and benchmarks shaping continual robot learning in the foundation model era."
  },
  {
    "id": "driving",
    "title": "Autonomous Driving Research Requires a Community-Driven Data Paradigm",
    "authors": "Jinsu Yoo, Zanming Huang, Katie Z Luo, Zheda Mai, Qiyuan Wu, Bharath Hariharan, Mark Campbell, Wei-Lun Chao",
    "year": 2026,
    "venue": "NeurIPS",
    "type": "Conference",
    "paper": "https://arxiv.org/abs/2610.08825",
    "topic": "other",
    "tags": [
      "robotics"
    ],
    "figure": "driving.png",
    "alt": "Autonomous driving examples from diverse locations in daylight and at night.",
    "summary": "We make the case for connecting hundreds of driving datasets so autonomous vehicles can learn from a wider range of roads, weather, and communities."
  },
  {
    "id": "camera-trap",
    "title": "Lessons and Open Questions from a Unified Study of Camera-Trap Species Recognition Over Time",
    "authors": "Sooyoung Jeon, Hongjie Tian, Lemeng Wang, Zheda Mai†, Vidhi Bakshi, Jiacheng Hou, Ping Zhang, Arpita Chowdhury, Jianyang Gu, Wei-Lun Chao",
    "year": 2026,
    "venue": "ECCV",
    "type": "Conference",
    "paper": "https://arxiv.org/abs/2603.20509",
    "project": "https://jeonso0907.github.io/stream-trap/",
    "code": "https://github.com/OSU-MLB/Camera_Trap",
    "topic": "diagnosis",
    "corresponding": true,
    "tags": [
      "continual",
      "benchmark",
      "empirical"
    ],
    "figure": "camera-trap.jpg",
    "alt": "The view from a forest camera across changing seasons.",
    "summary": "StreamTrap follows 546 wildlife cameras over time to test when models should adapt as seasons and species change."
  },
  {
    "id": "stitching",
    "title": "Revisiting Model Stitching in the Foundation Model Era",
    "authors": "Zheda Mai, Ke Zhang, Fu-En Wang, Zixiao Ken Wang, Albert Y. C. Chen, Lu Xia, Min Sun, Wei-Lun Chao, Cheng-Hao Kuo",
    "year": 2026,
    "venue": "CVPR",
    "type": "Conference",
    "paper": "https://arxiv.org/abs/2603.12433",
    "project": "https://zheda-mai.github.io/Model-Stitch/",
    "code": "https://github.com/RaptorMai/Model_Stitch_Vision_Foundation_Model",
    "topic": "reasoning",
    "figure": "stitching.png",
    "alt": "An illustration of how vision models can be combined.",
    "summary": "We connect layers from different vision foundation models so a single network can draw on their complementary strengths.",
    "alias": "VFM",
    "tags": [
      "composition",
      "multimodal",
      "understanding"
    ]
  },
  {
    "id": "ava-bench",
    "title": "AVA-Bench: Atomic Visual Ability Benchmark for Vision Foundation Models",
    "authors": "Zheda Mai*, Arpita Chowdhury*, Zihe Wang, Sooyoung Jeon, Lemeng Wang, Jiacheng Hou, Jihyung Kil, Wei-Lun Chao",
    "year": 2026,
    "venue": "CVPR",
    "type": "Conference",
    "paper": "https://arxiv.org/abs/2506.09082",
    "project": "https://zheda-mai.github.io/AVA-Bench/",
    "code": "https://github.com/OSU-MLB/AVA-Bench",
    "topic": "diagnosis",
    "figure": "ava-bench.png",
    "alt": "Vision foundation models and visual tests for counting, localization, OCR, spatial relations, orientation, action, depth, and fine-grained recognition.",
    "summary": "AVA-Bench isolates 14 visual abilities, from counting to depth perception, revealing differences that a single benchmark score can hide.",
    "tags": [
      "benchmark",
      "understanding"
    ]
  },
  {
    "id": "unlearning",
    "title": "Continual Unlearning for Text-to-Image Diffusion Models: A Regularization Perspective",
    "authors": "Justin Lee*, Zheda Mai*, Jinsu Yoo, Chongyu Fan, Cheng Zhang, Wei-Lun Chao",
    "year": 2026,
    "venue": "ICLR",
    "type": "Conference",
    "paper": "https://arxiv.org/abs/2511.07970",
    "project": "https://justinhylee135.github.io/CUIG_Project_Page/",
    "code": "https://github.com/justinhylee135/CUIG",
    "topic": "learning",
    "alias": "CUIG",
    "tags": [
      "continual",
      "multimodal",
      "understanding"
    ],
    "figure": "unlearning.png",
    "alt": "Generated images across sequential concept removal requests.",
    "summary": "Why does removing one concept after another break a diffusion model? We trace the collapse to accumulated parameter drift and show how regularization protects unrelated concepts."
  },
  {
    "id": "mllm4ts",
    "title": "MLLM4TS: Leveraging Vision and Multimodal Language Models for General Time-Series Analysis",
    "authors": "Qinghua Liu*, Sam Heshmati*, Zheda Mai*, Zubin Abraham, John Paparrizos, Liu Ren",
    "year": 2026,
    "venue": "TMLR",
    "type": "Journal",
    "paper": "https://arxiv.org/abs/2510.07513",
    "topic": "reasoning",
    "tags": [
      "multimodal",
      "time"
    ],
    "figure": "mllm4ts.png",
    "alt": "Multimodal time-series model combining visual and numeric inputs.",
    "summary": "MLLM4TS lets multimodal models read time series as both plots and numbers to forecast trends and detect anomalies."
  },
  {
    "id": "prompt-survey",
    "title": "Prompt-based Adaptation in Large-scale Vision Models: A Survey",
    "authors": "Xi Xiao, Yunbei Zhang, Lin Zhao, Yiyang Liu, Xiaoying Liao, Zheda Mai, Xingjian Li, Xiao Wang, Hao Xu, Jihun Hamm, Xue Lin, Min Xu, Qifan Wang, Tianyang Wang, Cheng Han",
    "year": 2026,
    "venue": "TMLR",
    "type": "Journal",
    "paper": "https://arxiv.org/abs/2510.13219",
    "project": "https://yunbeizhang.github.io/Awesome-Visual-Prompt-Tuning/",
    "topic": "learning",
    "tags": [
      "adaptation"
    ],
    "figure": "prompt-survey.png",
    "alt": "Comparison of fine-tuning, visual prompt tuning, and visual prompting.",
    "summary": "We organize visual prompting methods by how they steer large vision models and what they cost to train and deploy."
  },
  {
    "id": "forgetting",
    "title": "Do All Skills Forget Alike? A Preliminary Study of Task-Specific Forgetting in Continual Vision-Language-Action Models",
    "authors": "Sooyoung Jeon, Zhen Xu, Jae Young Lim, Jinsu Yoo, Yunbei Zhang, Jiacheng Hou, Zheda Mai†, Wei-Lun Chao",
    "year": 2026,
    "venue": "IROS",
    "type": "Workshop",
    "paper": "https://openreview.net/forum?id=Uvwd9tUGed",
    "topic": "diagnosis",
    "tags": [
      "robotics",
      "continual",
      "empirical"
    ],
    "figure": "forgetting.svg",
    "alt": "Illustration of a robot learning another task and returning to an earlier one.",
    "summary": "We track individual robot tasks as a vision-language-action model learns, revealing what an average forgetting score can obscure."
  },
  {
    "id": "continual-vla",
    "title": "Benchmarking Heterogeneous and Compositional Continual Learning for Vision-Language-Action Models",
    "authors": "Sooyoung Jeon, Zhen Xu, Jae Young Lim, Jinsu Yoo, Yunbei Zhang, Jiacheng Hou, Zheda Mai†, Wei-Lun Chao",
    "year": 2026,
    "venue": "IROS",
    "type": "Workshop",
    "paper": "https://openreview.net/forum?id=loqtsEJ9zx",
    "topic": "learning",
    "tags": [
      "robotics",
      "continual"
    ],
    "figure": "continual-vla.svg",
    "alt": "Concept diagram of transferring a robot action to a new object.",
    "summary": "We benchmark whether vision-language-action models can learn diverse tasks over time and recombine familiar capabilities in new ways."
  },
  {
    "id": "interaction",
    "title": "A Study of Failure Modes in Two-Stage Human-Object Interaction Detection",
    "authors": "Lemeng Wang, Qinqian Lei, Vidhi Bakshi, Daniel Yi, Yifan Liu, Jiacheng Hou, Asher Seng Hao, Zheda Mai, Wei-Lun Chao, Robby T. Tan, Bo Wang",
    "year": 2026,
    "venue": "CVPR",
    "type": "Workshop",
    "paper": "https://arxiv.org/abs/2604.13448",
    "topic": "diagnosis",
    "tags": [
      "empirical",
      "understanding"
    ],
    "figure": "interaction.png",
    "alt": "Taxonomy of human–object interaction errors with examples.",
    "summary": "We break human–object interaction detection into stages to pinpoint why models struggle in crowded scenes and with rare actions."
  },
  {
    "id": "industrynav",
    "title": "IndustryNav: Evaluating Spatial Reasoning and Safety of Embodied Agents in Dynamic Industrial Navigation",
    "authors": "Yifan Li, Lichi Li, Anh Dao, Xinyu Zhou, Wenjun Huang, Tianyi Ma, Yicheng Qiao, Zheda Mai, Daeun Lee, Zichen Chen, Pan Wang, Lehan Yang, Tianlong Wang, Zhen Tan, Sheng Li, Mohit Bansal, Yang Ni, Yu Kong",
    "year": 2025,
    "venue": "Preprint",
    "type": "Preprint",
    "paper": "https://arxiv.org/abs/2511.17384",
    "project": "https://jackyfl.github.io/IndustryNav_project_page/",
    "code": "https://github.com/JackYFL/IndustryNav",
    "topic": "reasoning",
    "alias": "IndustryNav: Exploring Spatial Reasoning of Embodied Agents in Dynamic Industrial Navigation",
    "tags": [
      "robotics",
      "benchmark"
    ],
    "figure": "industrynav.png",
    "alt": "Warehouse navigation tasks, goals and examples of safety evaluation.",
    "summary": "IndustryNav tests whether embodied agents can reach a goal while navigating around moving workers and vehicles in simulated warehouses."
  },
  {
    "id": "semi-supervised",
    "title": "Revisiting Semi-Supervised Learning in the Era of Foundation Models",
    "authors": "Ping Zhang*, Zheda Mai*, Quang-Huy (Percy) Nguyen, Wei-Lun (Harry) Chao",
    "year": 2025,
    "venue": "NeurIPS",
    "type": "Conference",
    "paper": "https://arxiv.org/abs/2503.09707",
    "code": "https://github.com/OSU-MLB/SSL-Foundation-Models",
    "topic": "learning",
    "figure": "semi-supervised.png",
    "alt": "V-PET training diagram.",
    "summary": "We combine predictions from complementary vision model adapters to turn unlabeled images into useful training signals.",
    "alias": "V-PET",
    "tags": [
      "adaptation",
      "empirical"
    ]
  },
  {
    "id": "bioclip",
    "title": "BioCLIP 2: Emergent Properties from Scaling Hierarchical Contrastive Learning",
    "authors": "Jianyang Gu, Sam Stevens, Elizabeth Campolongo, Matthew Thompson, Net Zhang, Jiaman Wu, Andrei Kopanev, Zheda Mai, Alexander White, James Balhoff, Wasila Dahdul, Daniel Rubenstein, Hilmar Lapp, Tanya Berger-Wolf, Wei-Lun (Harry) Chao, Yu Su",
    "year": 2025,
    "venue": "NeurIPS",
    "type": "Conference",
    "honor": "Spotlight",
    "paper": "https://arxiv.org/abs/2505.23883",
    "project": "https://imageomics.org/bioclip-2/",
    "code": "https://github.com/Imageomics/bioclip-2",
    "topic": "learning",
    "tags": [
      "multimodal"
    ],
    "figure": "bioclip.png",
    "alt": "Species embeddings and the biological relationships revealed by BioCLIP 2.",
    "summary": "Trained to distinguish species, BioCLIP 2 also learns visual features that reveal an organism’s habitat and traits."
  },
  {
    "id": "peft",
    "title": "Lessons and Insights from a Unifying Study of Parameter-Efficient Fine-Tuning (PEFT) in Visual Recognition",
    "authors": "Zheda Mai, Ping Zhang, Cheng-Hao Tu, Hong-You Chen, Quang-Huy Nguyen, Li Zhang, Wei-Lun Chao",
    "year": 2025,
    "venue": "CVPR",
    "type": "Conference",
    "honor": "Highlight",
    "paper": "https://openaccess.thecvf.com/content/CVPR2025/html/Mai_Lessons_and_Insights_from_a_Unifying_Study_of_Parameter-Efficient_Fine-Tuning_CVPR_2025_paper.html",
    "project": "https://zheda-mai.github.io/PEFT_Vision_CVPR25/",
    "code": "https://github.com/OSU-MLB/ViT_PEFT_Vision",
    "topic": "learning",
    "figure": "peft.png",
    "alt": "Accuracy gains for different fine-tuning methods.",
    "summary": "We compare parameter-efficient fine-tuning methods across data budgets and domain shifts to identify when each is worth using.",
    "tags": [
      "adaptation",
      "empirical"
    ]
  },
  {
    "id": "prompt-cam",
    "title": "Prompt-CAM: Making Vision Transformers Interpretable for Fine-Grained Analysis",
    "authors": "Arpita Chowdhury, Dipanjyoti Paul, Zheda Mai, Jianyang Gu, Ziheng Zhang, Kazi Sajeed Mehrab, Elizabeth G. Campolongo, Daniel Rubenstein, Charles V. Stewart, Anuj Karpatne, Tanya Berger-Wolf, Yu Su, Wei-Lun Chao",
    "year": 2025,
    "venue": "CVPR",
    "type": "Conference",
    "paper": "https://openaccess.thecvf.com/content/CVPR2025/html/Chowdhury_Prompt-CAM_Making_Vision_Transformers_Interpretable_for_Fine-Grained_Analysis_CVPR_2025_paper.html",
    "code": "https://github.com/Imageomics/Prompt_CAM",
    "topic": "diagnosis",
    "tags": [
      "explainability"
    ],
    "figure": "prompt-cam.png",
    "alt": "Prompt-CAM architecture and visual attention examples.",
    "summary": "Prompt-CAM uses class-specific prompts to reveal which visual traits a transformer relies on to tell similar species apart."
  },
  {
    "id": "finer-cam",
    "title": "Finer-CAM: Spotting the Difference Reveals Finer Details for Visual Explanation",
    "authors": "Ziheng Zhang, Jianyang Gu, Arpita Chowdhury, Zheda Mai, David Carlyn, Tanya Berger-Wolf, Yu Su, Wei-Lun Chao",
    "year": 2025,
    "venue": "CVPR",
    "type": "Conference",
    "paper": "https://openaccess.thecvf.com/content/CVPR2025/html/Zhang_Finer-CAM_Spotting_the_Difference_Reveals_Finer_Details_for_Visual_Explanation_CVPR_2025_paper.html",
    "code": "https://github.com/Imageomics/Finer-CAM",
    "topic": "diagnosis",
    "tags": [
      "explainability"
    ],
    "figure": "finer-cam.png",
    "alt": "Visual explanations that distinguish similar species.",
    "summary": "Finer-CAM asks what separates two look-alike classes, highlighting the subtle features that tip a model’s decision."
  },
  {
    "id": "cache",
    "title": "MEDA: Dynamic KV Cache Allocation for Efficient Multimodal Long-Context Inference",
    "authors": "Zhongwei Wan, Hui Shen, Xin Wang, Che Liu, Zheda Mai, Mi Zhang",
    "year": 2025,
    "venue": "NAACL",
    "type": "Conference",
    "paper": "https://aclanthology.org/2025.naacl-long.125/",
    "code": "https://github.com/AIoT-MLSys-Lab/MEDA",
    "topic": "other",
    "alias": "Attention Entropy-Guided Dynamic Cache Allocation for Efficient Multimodal Long-Context Inference",
    "tags": [
      "adaptation",
      "multimodal"
    ],
    "figure": "cache.png",
    "alt": "MEDA allocates different amounts of cache memory to individual layers.",
    "summary": "MEDA uses attention entropy to allocate memory across transformer layers for efficient inference over long multimodal inputs."
  },
  {
    "id": "causal",
    "title": "Attention-Driven Causal Discovery: From Transformer Matrices to Granger Causal Graphs for Non-Stationary Time-series Data",
    "authors": "Jiageng Zhu, Kehao Li, Zheda Mai, Hanchen Xie, Wael AbdAlmageed, Zubin Abraham",
    "year": 2025,
    "venue": "ICASSP",
    "type": "Conference",
    "paper": "https://ieeexplore.ieee.org/document/10889219/",
    "topic": "other",
    "tags": [
      "time"
    ],
    "figure": "causal.svg",
    "alt": "Schematic of temporal signals, transformer attention and a predictive graph.",
    "summary": "We use transformer attention to infer which signals help predict changes in others as time-series relationships evolve."
  },
  {
    "id": "video",
    "title": "Efficiently Mitigating Video Content Misalignment on Large Vision Model with Time-Series Data Alignment",
    "authors": "Hanchen Xie, Rose Ma, Jiageng Zhu, Zheda Mai, Wael Abd-Almageed, Zubin Abraham",
    "year": 2025,
    "venue": "CVPR",
    "type": "Workshop",
    "paper": "https://openaccess.thecvf.com/content/CVPR2025W/eLVM/papers/Xie_Efficiently_Mitigating_Video_Content_Misalignment_on_Large_Vision_Model_with_CVPRW_2025_paper.pdf",
    "topic": "other",
    "alias": "Mitigating Video Content Misalignment on Large Vision Model with Time-Series Data Alignment",
    "tags": [
      "multimodal",
      "time"
    ],
    "figure": "video.png",
    "alt": "Video learning pipelines with time-series alignment.",
    "summary": "We use time-series alignment to bridge the gap between the short clips a vision model trains on and the full videos it sees at inference."
  },
  {
    "id": "compbench",
    "shortName": "CompBench",
    "title": "MLLM-CompBench: A Comparative Reasoning Benchmark for Multimodal LLMs",
    "authors": "Jihyung Kil*, Zheda Mai*, Justin Lee, Arpita Chowdhury, Zihe Wang, Kerrie Cheng, Lemeng Wang, Ye Liu, Wei-Lun Chao",
    "year": 2024,
    "venue": "NeurIPS",
    "type": "Conference",
    "paper": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/32923dff09f75cf1974c145764a523e2-Abstract-Datasets_and_Benchmarks_Track.html",
    "project": "https://compbench.github.io/",
    "code": "https://github.com/RaptorMai/MLLM-CompBench",
    "topic": "reasoning",
    "figure": "compbench.png",
    "alt": "Examples of visual comparisons in MLLM-CompBench.",
    "summary": "MLLM-CompBench tests whether multimodal language models can compare two images across eight dimensions, including quantity, space, and time.",
    "tags": [
      "composition",
      "benchmark",
      "multimodal"
    ]
  },
  {
    "id": "calibrated",
    "shortName": "Calibrated",
    "title": "Fine-Tuning is Fine, if Calibrated",
    "authors": "Zheda Mai*, Arpita Chowdhury*, Ping Zhang*, Cheng-Hao Tu, Hong-You Chen, Vardaan Pahuja, Tanya Berger-Wolf, Song Gao, Charles Stewart, Yu Su, Wei-Lun Chao",
    "year": 2024,
    "venue": "NeurIPS",
    "type": "Conference",
    "paper": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/f573c36434796efe066d2f4cf3349e7f-Abstract-Conference.html",
    "code": "https://github.com/OSU-MLB/Fine-Tuning-Is-Fine-If-Calibrated",
    "topic": "diagnosis",
    "figure": "calibrated.png",
    "alt": "Pretraining, fine-tuning, and deployment of a classifier.",
    "summary": "A model can learn better features even as its accuracy drops. Recalibration reveals how much knowledge survived fine-tuning.",
    "tags": [
      "continual",
      "adaptation",
      "understanding"
    ]
  },
  {
    "id": "holistic",
    "title": "Holistic Transfer: Towards Non-Disruptive Fine-Tuning with Partial Target Data",
    "authors": "Cheng-Hao Tu*, Hong-You Chen*, Zheda Mai, Jike Zhong, Vardaan Pahuja, Tanya Berger-Wolf, Song Gao, Charles Stewart, Yu Su, Wei-Lun (Harry) Chao",
    "year": 2023,
    "venue": "NeurIPS",
    "type": "Conference",
    "paper": "https://proceedings.neurips.cc/paper_files/paper/2023/hash/5d087955ee13fe9a7402eedec879b9c3-Abstract-Conference.html",
    "topic": "learning",
    "tags": [
      "continual",
      "adaptation"
    ],
    "figure": "holistic.png",
    "alt": "Table comparing source and target data in transfer learning settings.",
    "summary": "We adapt a classifier to a new domain while protecting its predictions for classes missing from the fine-tuning data."
  },
  {
    "id": "vqt",
    "title": "Visual Query Tuning: Towards Effective Usage of Intermediate Representations for Parameter and Memory Efficient Transfer Learning",
    "authors": "Cheng-Hao Tu*, Zheda Mai*, Wei-Lun Chao",
    "year": 2023,
    "venue": "CVPR",
    "type": "Conference",
    "paper": "https://openaccess.thecvf.com/content/CVPR2023/html/Tu_Visual_Query_Tuning_Towards_Effective_Usage_of_Intermediate_Representations_for_CVPR_2023_paper.html",
    "code": "https://github.com/andytu28/VQT",
    "topic": "learning",
    "alias": "VQT",
    "tags": [
      "adaptation"
    ],
    "figure": "vqt.png",
    "alt": "Intermediate features extracted from the vision transformer with learned queries.",
    "summary": "Visual Query Tuning learns lightweight queries that draw on intermediate transformer layers while keeping the backbone frozen."
  },
  {
    "id": "transcam",
    "title": "TransCAM: Transformer Attention-based CAM Refinement for Weakly Supervised Semantic Segmentation",
    "authors": "Ruiwen Li, Zheda Mai, Zhibo Zhang, Jongseong Jang, Scott Sanner",
    "year": 2023,
    "venue": "JVCIR",
    "type": "Journal",
    "paper": "https://doi.org/10.1016/j.jvcir.2023.103800",
    "code": "https://github.com/liruiwen/TransCAM",
    "topic": "learning",
    "tags": [
      "adaptation"
    ],
    "figure": "transcam.png",
    "alt": "TransCAM model with activation maps for weakly supervised segmentation.",
    "summary": "TransCAM uses transformer attention to extend class activation maps beyond the most distinctive object parts for weakly supervised segmentation."
  },
  {
    "id": "sam",
    "title": "Segment Anything Model (SAM) Enhanced Pseudo Labels for Weakly Supervised Semantic Segmentation",
    "authors": "Tianle Chen*, Zheda Mai*, Ruiwen Li, Wei-Lun Chao",
    "year": 2023,
    "venue": "NeurIPS",
    "type": "Workshop",
    "paper": "https://arxiv.org/abs/2305.05803",
    "code": "https://github.com/cskyl/SAM_WSSS",
    "topic": "learning",
    "alias": "SAM",
    "tags": [
      "adaptation"
    ],
    "figure": "sam.png",
    "alt": "Segment Anything refines image-level labels into segmentation masks.",
    "summary": "We use Segment Anything to refine coarse pseudo-labels, helping segmentation models learn object boundaries from image-level supervision."
  },
  {
    "id": "online-survey",
    "title": "Online Continual Learning in Image Classification: An Empirical Survey",
    "authors": "Zheda Mai, Ruiwen Li, Jihwan Jeong, David Quispe, Hyunwoo Kim, Scott Sanner",
    "year": 2022,
    "venue": "Neurocomputing",
    "type": "Journal",
    "paper": "https://arxiv.org/abs/2101.10423",
    "code": "https://github.com/RaptorMai/online-continual-learning",
    "topic": "learning",
    "tags": [
      "continual",
      "empirical"
    ],
    "figure": "online-survey.png",
    "alt": "Benchmark comparison of continual learning methods on classification tasks.",
    "summary": "We compare online continual learning methods under a common protocol to see what helps classifiers learn from a changing stream of images."
  },
  {
    "id": "clvision",
    "title": "CVPR 2020 Continual Learning in Computer Vision Competition: Approaches, Results, Current Challenges and Future Directions",
    "authors": "Vincenzo Lomonaco, Lorenzo Pellegrini, Pau Rodriguez, Massimo Caccia, Qi She, Yu Chen, Quentin Jodelet, Ruiping Wang, Zheda Mai, David Vazquez, German I. Parisi, Nikhil Churamani, Marc Pickett, Issam Laradji, Davide Maltoni",
    "year": 2022,
    "venue": "AIJ",
    "type": "Journal",
    "paper": "https://arxiv.org/abs/2009.09929",
    "topic": "learning",
    "tags": [
      "continual",
      "benchmark"
    ],
    "figure": "clvision.png",
    "alt": "Examples from a continual object recognition stream.",
    "summary": "We examine how competing approaches handled a stream of new objects and environments in the CVPR continual learning challenge."
  },
  {
    "id": "shapley",
    "title": "Online Class-Incremental Continual Learning with Adversarial Shapley Value",
    "authors": "Dongsub Shim*, Zheda Mai*, Jihwan Jeong*, Scott Sanner, Hyunwoo Kim, Jongseong Jang",
    "year": 2021,
    "venue": "AAAI",
    "type": "Conference",
    "honor": "Oral",
    "paper": "https://ojs.aaai.org/index.php/AAAI/article/view/17159",
    "code": "https://github.com/RaptorMai/ASER",
    "topic": "learning",
    "alias": "ASER",
    "tags": [
      "continual"
    ],
    "figure": "shapley.png",
    "alt": "Training examples selected for replay by different memory strategies.",
    "summary": "Adversarial Shapley values identify which past examples are most useful to replay as a classifier encounters new classes."
  },
  {
    "id": "scr",
    "title": "Supervised Contrastive Replay: Revisiting the Nearest Class Mean Classifier in Online Class-Incremental Continual Learning",
    "authors": "Zheda Mai, Ruiwen Li, Hyunwoo Kim, Scott Sanner",
    "year": 2021,
    "venue": "CVPR",
    "type": "Workshop",
    "paper": "https://openaccess.thecvf.com/content/CVPR2021W/CLVision/html/Mai_Supervised_Contrastive_Replay_Revisiting_the_Nearest_Class_Mean_Classifier_in_CVPRW_2021_paper.html",
    "code": "https://github.com/RaptorMai/online-continual-learning",
    "topic": "learning",
    "alias": "SCR",
    "tags": [
      "continual",
      "understanding"
    ],
    "figure": "scr.jpg",
    "alt": "Training and testing stages of supervised contrastive replay.",
    "summary": "Supervised contrastive replay organizes examples around class prototypes so new classes are less likely to crowd out older ones."
  },
  {
    "id": "replay",
    "challenge": "CLVision Challenge",
    "honor": "🏆 1st Place",
    "title": "Batch-level Experience Replay with Review for Continual Learning",
    "authors": "Zheda Mai, Hyunwoo Kim, Jihwan Jeong, Scott Sanner",
    "year": 2020,
    "venue": "CVPR",
    "type": "Workshop",
    "paper": "https://arxiv.org/abs/2007.05683",
    "code": "https://github.com/RaptorMai/CVPR20_CLVision_challenge",
    "topic": "learning",
    "alias": "ER",
    "tags": [
      "continual"
    ],
    "figure": "replay.jpg",
    "alt": "Object recognition examples from the CORe50 dataset.",
    "summary": "Replaying past examples within each batch and reviewing them before evaluation helped win the CVPR CLVision Challenge."
  },
  {
    "id": "agentic-context",
    "title": "Agentic Context Learning with Self-Discovered Specification",
    "year": 2026,
    "paper": "https://arxiv.org/abs/2607.09794",
    "authors": "Jike Zhong*, Ming Li*, Yuxiang Lai*, Ziyan Yang, Jingyu Xie, Jihyung Kil, Zheda Mai, Shao-Yuan Lo, Xiang Ren, Konstantinos Psounis, Yuanyuan Lei",
    "topic": "reasoning",
    "venue": "NeurIPS",
    "type": "Workshop",
    "workshop": "CLEA",
    "tags": [
      "composition",
      "understanding"
    ],
    "figure": "agentic-context.png",
    "alt": "Comparison between context learning and extracting a task specification.",
    "summary": "We study why language agents miss rules scattered across long contexts and how extracting those rules helps agents solve unfamiliar tasks."
  }
];

for (const p of papers) {
  p.selected = !['forgetting', 'continual-vla', 'industrynav', 'driving'].includes(p.id) &&
    (p.authors.startsWith('Zheda Mai') || p.authors.includes('Zheda Mai*') ||
    Boolean(p.corresponding) || p.tags.includes('robotics'));
}
