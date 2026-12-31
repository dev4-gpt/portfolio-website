const careerExperience = [
  {
    "company": "Pennsylvania State University",
    "role": "Graduate Research Assistant — AI Safety & Alignment",
    "location": "Malvern, PA",
    "period": "Sep – Dec 2025 · Sep – Dec 2026",
    "context": "Vision-language models accept both text and images. A model that refuses a harmful request typed as text may still answer it when the same words arrive inside a picture. This research, with Dr. Chengfei Wang, studied that gap and how to test for it honestly.",
    "achievements": [
      "Reviewed five core studies (visual adversarial examples, Jailbreak in Pieces, FigStep, MM-SafetyBench and HarmBench), recording what each attacks, how it scores success and where its evidence stops.",
      "Built a PyTorch pipeline for gradient-based sample selection, which looks at how strongly each training example pushes a model's weights in order to decide what to fine-tune on without eroding its safety behaviour.",
      "Adapted the FigStep (text rendered as an image) and MM-SafetyBench (images related to the question) methods to compare typed and visual versions of the same requests.",
      "Ran MM-SafetyBench on three open vision-language models (Qwen2.5-VL-3B, LLaVA-1.5-7B and InstructBLIP): 1,680 questions, 13 scenarios and four input conditions.",
      "Scored attack success and refusal separately with GPT-4.1, and reported empty or filtered outputs as unresolved instead of counting them as safe."
    ],
    "link": {
      "label": "Research code",
      "url": "https://github.com/dev4-gpt/blissful-bose"
    }
  },
  {
    "company": "Pennsylvania State University",
    "role": "Graduate Research Assistant — Critical AI Assurance",
    "location": "Malvern, PA",
    "period": "Jan 2026 – Jun 2026",
    "context": "Some AI systems are too critical or too closed to stress-test directly. The idea is to find an open-source system that behaves like them, a proxy, and test that instead. This research was with Dr. Joanna F. DeFranco.",
    "achievements": [
      "Built a two-stage pipeline: the first stage takes a target system and searches GitHub for candidate proxy repositories, filtering out large general-purpose projects that match almost anything.",
      "The second stage scores how similar two repositories are in four ways: project metadata and commit history, code-level comparison, runtime behaviour, and comparison across programming languages.",
      "Checked the scores against hand-labelled repository pairs, to see whether related projects score high and unrelated ones score low.",
      "Extended an initial Python tool from a teammate and recorded the configurations and results so that runs can be repeated."
    ]
  },
  {
    "company": "New York University",
    "role": "Adversarial ML Research Project",
    "location": "New York, NY",
    "period": "Jun 2025 – Aug 2025",
    "context": "Image classifiers can be fooled by changes too small for a person to notice. This NYU Tandon deep learning project measured how badly, and whether an attack built against one model also fools another.",
    "achievements": [
      "Attacked a pretrained ResNet-34 on a 100-class subset of ImageNet with three methods: a single-step attack (FGSM), an iterative attack (PGD) and a small localized patch.",
      "Kept the whole-image attacks within a tight pixel budget (L-infinity, epsilon 0.02) so the altered images look unchanged.",
      "Top-1 accuracy fell from 70.4% to 5.0% with FGSM and to 0.0% with PGD; the patch attack reduced it to 58.8%.",
      "Replayed the altered images against DenseNet-121: whole-image attacks carried over to the unseen model, while patch attacks mostly did not."
    ],
    "link": {
      "label": "Project code",
      "url": "https://github.com/dev4-gpt/Adversarial-attacks"
    }
  },
  {
    "company": "SymphonyAI",
    "role": "Data Scientist Intern",
    "location": "Bengaluru, India",
    "period": "Jan 2024 – Jun 2024",
    "context": "SymphonyAI builds AI software for industrial operations. The work was about using plant sensor data and engineering drawings to catch problems earlier and cut manual effort.",
    "achievements": [
      "Cleaned and explored multivariate sensor data, then built anomaly-detection models that flag unusual equipment behaviour.",
      "Built TensorFlow time-series forecasting models for predictive maintenance, associated with 25% lower downtime and 3% lower energy waste.",
      "Analysed the same data for process bottlenecks; acting on the findings was followed by a 4% rise in product throughput.",
      "Automated the tagging of components on piping and instrumentation diagrams (P&IDs) with YOLOv7 inside the ingestion pipeline, reducing misclassifications by 30%.",
      "Set up a tenant on the company's IRIS platform."
    ],
    "link": {
      "label": "Related code",
      "url": "https://github.com/dev4-gpt/GenAI-and-PredAI-for-improved-industrial-processes"
    }
  },
  {
    "company": "Biocube Matrics / Bioqube.ai",
    "role": "AI/ML Engineer Intern",
    "location": "Delhi NCR, India",
    "period": "Jul 2023 – Aug 2023",
    "context": "The goal was to spot violence in surveillance video as it happens, without burying operators in false alarms.",
    "achievements": [
      "Deployed a YOLOv7 detector running in real time on video streams, at 75% precision.",
      "Reduced false alarms by 30%, so that alerts were more worth acting on.",
      "Built FastAPI services to take in video data and serve results, cutting inference latency by 40%."
    ]
  },
  {
    "company": "National University of Singapore",
    "role": "AI Research Intern",
    "location": "Singapore",
    "period": "Jun 2023 – Jul 2023",
    "context": "Pose estimation locates a person's joints in video. This work used models that carry information from frame to frame so that the estimate stays steady over time.",
    "achievements": [
      "Implemented Conv-LSTM and Bi-LSTM networks for continuous human pose estimation, reaching 95% benchmark accuracy.",
      "Packaged the models as modular Python APIs.",
      "Used AWS SageMaker for distributed training.",
      "Completed through the Global Academic Internship Programme with NUS School of Computing faculty (Data Analytics using Deep Learning), grade A."
    ]
  },
  {
    "company": "Bradford White",
    "role": "AI Consultancy Capstone",
    "location": "Penn State",
    "period": "Capstone",
    "context": "Organisations get many ideas for using AI, with no consistent way to judge the risk. For Bradford White, the capstone set out how a use case should be proposed, scored, approved and then watched.",
    "achievements": [
      "Developed an AI risk and governance framework covering model risk management and responsible deployment.",
      "Team prototyped the framework as a working application: a person proposes an idea and an advisor helps develop it into a use case.",
      "Fixed, readable rules rather than a model score each case into four risk tiers, so a decision can be explained and checked.",
      "A review panel decides, executives also decide critical cases, and approved work goes through a pilot into monitored production, with an audit log of every step.",
      "Moved a single-page browser wireframe to a Python rules engine, API and React app with optional Microsoft sign-in, with automated tests checking that behaviour matched the original."
    ]
  }
];

export default careerExperience;
