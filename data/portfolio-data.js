/**
 * Portfolio Data Store — Lewis Cheng (Cheng Cho Yu)
 * Edit this file to update bio, projects, experience, certifications, or skills.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Lewis Cheng",
    legalName: "Cheng Cho Yu",
    monogram: "LC",
    headline: "Data Science Graduate | Computer Vision, 3D Reconstruction & Generative AI",
    roleTag: "Data Science · ML Research · Applied AI",
    location: "Hong Kong SAR",
    university: "City University of Hong Kong",
    degree: "Bachelor of Data Science (2022–2026)",
    status: "Open to ML / AI Research & Engineering Roles",
    summary:
      "Data Science graduate from City University of Hong Kong focused on building rigorous, reproducible machine learning systems across 3D reconstruction, computer vision, generative AI, NLP/LLMs, and quantitative modeling. I enjoy taking ideas from mathematical formulation and careful offline validation through to clean, benchmarked pipelines.",
    github: "https://github.com/Lewis-Cheng",
    linkedin: "https://www.linkedin.com/in/lewis-chengccy",
    emails: [
      {
        label: "Work & Research",
        address: "dataworkch@gmail.com",
        note: "Collaborations, roles & research inquiries",
      },
      {
        label: "Personal",
        address: "chengchoyu2003@gmail.com",
        note: "Direct correspondence & networking",
      },
    ],
    highlights: [
      { value: "11", label: "Public ML Repositories" },
      { value: "96.28%", label: "LoRA FinBERT Accuracy" },
      { value: "90.70%", label: "5-Fold CV Sentiment Acc" },
      { value: "5", label: "IBM AI Certifications" },
    ],
  },

  researchPillars: [
    {
      index: "01",
      title: "3D Reconstruction & Generative AI",
      description:
        "Neural radiance fields (NeRF-GAN / EG3D), 3D Gaussian Splatting, camera calibration, and two-stage perceptual/adversarial knowledge distillation into real-time 2D generators.",
      tags: ["Gaussian Splatting", "EG3D / NeRF-GAN", "Diffusion & GANs", "Knowledge Distillation"],
    },
    {
      index: "02",
      title: "Computer Vision & Medical Imaging",
      description:
        "Self-supervised representation learning (MoCo v2), ultrasound muscle-architecture segmentation with geometry-faithful post-processing, gait recognition, and motion tracking.",
      tags: ["ResNet34 U-Net", "MoCo v2 SSL", "Dynamic Time Warping", "Motion Tracking"],
    },
    {
      index: "03",
      title: "NLP, LLMs & Applied ML Systems",
      description:
        "Parameter-efficient fine-tuning (LoRA), Weaviate RAG pipelines, semi-supervised text classification, Conformer speech encoders, and reproducible Docker/CI evaluation.",
      tags: ["FinBERT & LoRA", "Weaviate RAG", "Conformer Speech", "LLM-ESR RecSys"],
    },
    {
      index: "04",
      title: "Statistical & Quantitative Modeling",
      description:
        "Hybrid time-series forecasting (ARIMA-LSTM), stochastic option pricing (Monte Carlo GBM vs. Black-Scholes), imbalanced tabular modeling, and transport analytics.",
      tags: ["ARIMA-LSTM", "Monte Carlo GBM", "Black-Scholes", "Imbalanced CV"],
    },
  ],

  categories: ["All", "CV & 3D", "NLP & LLMs", "Speech & DL", "ML & Quant"],

  projects: [
    {
      id: "finbert-lora-rag-sentiment",
      index: "01",
      title: "FinBERT LoRA & RAG Sentiment System",
      shortTitle: "FinBERT LoRA & RAG",
      category: "NLP & LLMs",
      repoName: "finbert-lora-rag-sentiment",
      url: "https://github.com/Lewis-Cheng/finbert-lora-rag-sentiment",
      featured: true,
      year: "2025",
      metricHeadline: "96.28% Acc · 0.9620 Macro F1",
      oneLiner:
        "Production-ready extension of ProsusAI/FinBERT with LoRA fine-tuning, Optuna tuning, Weaviate RAG, fair benchmarking, Docker Compose, and GitHub Actions CI.",
      abstract:
        "Upgrades a baseline financial sentiment classifier into a 5-phase ML engineering system tailored for technology-sector news and filings. Emphasis is placed on evaluation integrity—diagnosing and fixing base-model label-ordering mismatches before benchmarking accuracy, calibration perplexity, and serving latency.",
      methodology: [
        "Phase 0 diagnostics verify label mappings and classifier head integrity before any fine-tuning comparison.",
        "Weaviate vector database ingests FNSPID, SEC filings, and financial news for retrieval-augmented sentiment context.",
        "PEFT/LoRA fine-tuning tuned with Optuna trims trainable weights from 109.48M to 2.36M (97.85% reduction, ~9 MB adapter).",
        "Includes automated data validators (leakage/schema/balance checks), pytest unit & regression suites, Docker Compose, and CI/CD.",
      ],
      metrics: [
        { label: "Test Accuracy (n=995)", value: "96.28%" },
        { label: "Macro F1", value: "0.9620" },
        { label: "Trainable Params", value: "2.36M (-97.85%)" },
        { label: "Mean / P95 Latency", value: "59.1 / 70.3 ms" },
        { label: "Throughput", value: "16.91 QPS" },
        { label: "Perplexity", value: "1.3527" },
      ],
      stack: ["PyTorch", "Hugging Face", "PEFT / LoRA", "Optuna", "Weaviate", "Flask", "Docker", "pytest", "GitHub Actions"],
    },
    {
      id: "kaggle-umud",
      index: "02",
      title: "Ultrasound Muscle Architecture (Kaggle UMUD)",
      shortTitle: "Kaggle UMUD Ultrasound",
      category: "CV & 3D",
      repoName: "kaggle_UMUD",
      url: "https://github.com/Lewis-Cheng/kaggle_UMUD",
      featured: true,
      year: "2026",
      metricHeadline: "LB 0.29895 · Honest S 0.1345",
      oneLiner:
        "Medical ultrasound pipeline estimating pennation angle, fascicle length, and muscle thickness via ResNet34 U-Nets and host-faithful classical geometry.",
      abstract:
        "Developed for the Kaggle UMUD Challenge (muscle architecture in ultrasound data), predicting pa_deg, fl_mm, and mt_mm per image. Prioritizes leak-free, duplicate-aware (dHash) validation and held-out expert calibration over fragile leaderboard chasing.",
      methodology: [
        "Uses ResNet34 U-Net segmentation models (Frundles SMP recipe) to generate aponeurosis and fascicle probability maps at 384×576.",
        "Extracts geometric measurements via apo-curve fitting, Hough/texture pennation angle estimation, fascicle sin-weighted length, and apo separation for thickness.",
        "Calibrates PA and MT with strict LOOCV affine mapping on held-out expert consensus data (MultExpData, n=35), leaving FL raw to prevent overfitting.",
        "Documents honest negative results—showing offline Dice gains and MultExp-lowest grids do not always transfer to hidden public LB scores.",
      ],
      metrics: [
        { label: "Best Public LB Score", value: "0.29895" },
        { label: "Honest Nested MultExp S", value: "0.13449" },
        { label: "Frundles Baseline Floor", value: "~0.13294" },
        { label: "Evaluation Protocol", value: "dHash + LOOCV" },
      ],
      stack: ["PyTorch", "SMP ResNet34 U-Net", "OpenCV", "Classical Geometry", "LOOCV", "Medical Imaging"],
    },
    {
      id: "speaker-recognition-conformer-voxceleb",
      index: "03",
      title: "600-Speaker Recognition with Custom Conformer",
      shortTitle: "VoxCeleb1 Conformer",
      category: "Speech & DL",
      repoName: "speaker-recognition-conformer-voxceleb",
      url: "https://github.com/Lewis-Cheng/speaker-recognition-conformer-voxceleb",
      featured: true,
      year: "2025",
      metricHeadline: "From-Scratch 6-Layer Conformer",
      oneLiner:
        "VoxCeleb1 600-class speaker identification progressing from a Transformer encoder baseline to a custom PyTorch Conformer with relative positional bias and attentive pooling.",
      abstract:
        "Models 600 speakers directly from 40-dimensional log-mel spectrograms across 61,642 preprocessed VoxCeleb1 utterances. Transitions from a lightweight PyTorch Transformer baseline to a fully hand-built Macaron-style Conformer architecture tailored for combined global and local acoustic context.",
      methodology: [
        "Baseline: Linear(40→80) prenet + TransformerEncoder (d_model=80, nhead=2) with cosine warmup achieving 31.86% validation accuracy at 4,000 steps.",
        "Custom Conformer: Swish, half-step Macaron FeedForwardModules, MultiHeadSelfAttention with learned RelativePositionBias (max_rel_dist=512), and depthwise-separable Conv1d (kernel=31, GLU).",
        "Stacked 6 layers deep (d_model=256, nhead=8, dropout=0.15) with AttentivePooling and LabelSmoothingLoss trained via AdamW.",
        "Includes a dedicated 20-step smoke-test harness (myDataset_Sample) for rapid shape and pipeline validation before full GPU runs.",
      ],
      metrics: [
        { label: "Target Classes", value: "600 Speakers" },
        { label: "Baseline Val Acc (4k steps)", value: "31.86%" },
        { label: "Conformer Depth / Width", value: "6 Layers · d=256" },
        { label: "Dataset Scale", value: "61,642 Utterances" },
      ],
      stack: ["PyTorch", "Conformer", "Relative Pos Bias", "Attentive Pooling", "Mel-Spectrograms", "VoxCeleb1"],
    },
    {
      id: "nerf-gan-eg3d-distillation-losses",
      index: "04",
      title: "NeRF-GAN (EG3D) Knowledge Distillation & Loss Prototypes",
      shortTitle: "EG3D NeRF-GAN Distillation",
      category: "CV & 3D",
      repoName: "nerf-gan-eg3d-distillation-losses",
      url: "https://github.com/Lewis-Cheng/nerf-gan-eg3d-distillation-losses",
      featured: true,
      year: "2025",
      metricHeadline: "2-Stage 3D → 2D GAN Distillation",
      oneLiner:
        "Architecture design and custom PyTorch perceptual, super-resolution, and dual-discriminator adversarial loss prototypes for distilling EG3D into a 2D StyleGAN student.",
      abstract:
        "Explores accelerating 3D-aware volumetric rendering by distilling a frozen pre-trained NVIDIA EG3D teacher into a pose-conditioned 2D convolutional GAN student (StyleGAN2/3). Separates own research prototypes and experiment specification cleanly from upstream EG3D code.",
      methodology: [
        "Stage 1 (Reconstruction): Low- and high-resolution distillation losses combining Smooth L1 feature matching with VGG16 perceptual layers (conv2_2, conv3_3, conv4_3).",
        "Stage 2 (Adversarial Refinement): Adds dual-discriminator adversarial loss (weight 0.1) to enforce multi-resolution realism and viewpoint compliance.",
        "Pose-attribute correlation mitigation on FFHQ via balanced real/EG3D-rendered mixing (λ = 0.5).",
        "Companion study visualizes KL divergence (x²/2) vs. Wasserstein distance (x²) behavior for generative modeling intuition.",
      ],
      metrics: [
        { label: "Training Paradigm", value: "2-Stage Teacher-Student" },
        { label: "Perceptual Layers", value: "VGG16 [3, 8, 15]" },
        { label: "Adversarial Weight", value: "λ_adv = 0.1" },
        { label: "Target Benchmarks", value: "FFHQ · AFHQ · Cars" },
      ],
      stack: ["PyTorch", "EG3D", "StyleGAN2/3", "NeRF", "VGG16 Perceptual Loss", "3D Computer Vision"],
    },
    {
      id: "sentiment-analysis-phrased-w2v-bilstm",
      index: "05",
      title: "Semi-Supervised Sentiment: Phrased Word2Vec & Bi-LSTM",
      shortTitle: "Phrased W2V & Bi-LSTM",
      category: "NLP & LLMs",
      repoName: "sentiment-analysis-phrased-w2v-bilstm",
      url: "https://github.com/Lewis-Cheng/sentiment-analysis-phrased-w2v-bilstm",
      featured: false,
      year: "2025",
      metricHeadline: "90.70% Mean 5-Fold Val Acc",
      oneLiner:
        "Semi-supervised binary sentiment pipeline combining phrase-aware Word2Vec on 100,001 sentences, Self-Attention Bi-LSTM, Optuna search, pseudo-labeling, and 5-fold ensembling.",
      abstract:
        "Leverages a large unlabeled in-domain corpus (50,001 sentences) alongside 25,000 labeled and 25,000 test texts to learn richer multi-word sentiment embeddings and iteratively expand training signal through confidence-thresholded pseudo-labeling.",
      methodology: [
        "Trains Gensim Phrases + Word2Vec embeddings across all 100,001 sentences with Weights & Biases tracking.",
        "Tunes a Self-Attention Bi-LSTM classifier via 50 Optuna trials with automated end-to-end orchestration (ALL.sh).",
        "Combines 5-fold stratified cross-validation predictions with automated format and class-balance verification.",
      ],
      metrics: [
        { label: "Mean 5-Fold Val Acc", value: "90.70%" },
        { label: "Best Fold (Fold 5)", value: "91.48%" },
        { label: "Word2Vec Corpus", value: "100,001 Sentences" },
        { label: "Test Split Balance", value: "50.2% / 49.8%" },
      ],
      stack: ["PyTorch", "Bi-LSTM", "Self-Attention", "Gensim Word2Vec", "Optuna", "Weights & Biases"],
    },
    {
      id: "flower-classification-moco-resnet50",
      index: "06",
      title: "Flower Classification with MoCo v2 Self-Supervised ResNet-50",
      shortTitle: "MoCo v2 ResNet-50",
      category: "CV & 3D",
      repoName: "flower-classification-moco-resnet50",
      url: "https://github.com/Lewis-Cheng/flower-classification-moco-resnet50",
      featured: false,
      year: "2025",
      metricHeadline: "MoCo v2 SSL · 6-Fold CV + TTA",
      oneLiner:
        "9-class flower image classification pipeline integrating Momentum Contrast (MoCo v2) pre-training, Optuna MedianPruner, AMP multi-GPU training, and test-time augmentation.",
      abstract:
        "Combines contrastive self-supervised representation learning with supervised 6-fold fine-tuning to maximize accuracy under limited labels, backed by fault-tolerant checkpoint resuming and exploratory Lion optimizer / attention CNN experiments.",
      methodology: [
        "MoCo v2 contrastive pre-training on ResNet-50 with TwoCropsTransform, momentum queue, and cosine warmup.",
        "Optuna hyperparameter optimization with MedianPruner to cut unpromising multi-GPU runs early.",
        "6-fold stratified CV using PyTorch AMP (autocast/GradScaler), DataParallel, and a custom CheckpointManager.",
        "Ensemble inference merges fold checkpoints with test-time augmentation for Kaggle-format submissions.",
      ],
      metrics: [
        { label: "Classes", value: "9 Categories" },
        { label: "Backbone", value: "ResNet-50 (MoCo v2)" },
        { label: "Validation Strategy", value: "6-Fold Stratified CV" },
        { label: "Inference", value: "Ensemble + TTA" },
      ],
      stack: ["PyTorch", "MoCo v2", "ResNet-50", "Optuna", "AMP", "Lion Optimizer", "TorchVision"],
    },
    {
      id: "llm-esr-sequential-recommendation-toys",
      index: "07",
      title: "LLM-ESR Sequential Recommendation — Toys & Games",
      shortTitle: "LLM-ESR RecSys Extension",
      category: "NLP & LLMs",
      repoName: "llm-esr-sequential-recommendation-toys",
      url: "https://github.com/Lewis-Cheng/llm-esr-sequential-recommendation-toys",
      featured: false,
      year: "2025",
      metricHeadline: "SASRec / BERT4Rec / GRU4Rec",
      oneLiner:
        "Reproduction of LLM-ESR for long-tail sequential recommendation extended with a custom Amazon Toys & Games sentence-transformer pipeline and live monitoring tools.",
      abstract:
        "Adapts the MIT-licensed LLM-ESR framework—which enhances collaborative sequential recommenders with dual-view semantic embeddings—to the Amazon Toys & Games dataset using local all-MiniLM-L6-v2 representations and resilient preprocessing observability.",
      methodology: [
        "Preserves upstream SASRec, BERT4Rec, and GRU4Rec training loops and Yelp/Fashion/Beauty benchmark scripts.",
        "Builds custom preprocessing (preprocess_toys.py/.sh, step1_only.py) using sentence-transformers/all-MiniLM-L6-v2 embeddings.",
        "Adds monitoring utilities (check_progress.py, check_status.py, monitor.py, watch_progress.sh) and environment-variable secret hygiene.",
      ],
      metrics: [
        { label: "Backbones", value: "SASRec · BERT4Rec · GRU4Rec" },
        { label: "Embedding Model", value: "all-MiniLM-L6-v2" },
        { label: "New Dataset Target", value: "Amazon Toys & Games" },
        { label: "License", value: "MIT" },
      ],
      stack: ["PyTorch", "Sentence Transformers", "Sequential RecSys", "NLP Embeddings", "Bash"],
    },
    {
      id: "imbalanced-tabular-classification-pytorch",
      index: "08",
      title: "Imbalanced Tabular Binary Classification (PyTorch)",
      shortTitle: "Imbalanced Tabular MLP",
      category: "ML & Quant",
      repoName: "imbalanced-tabular-classification-pytorch",
      url: "https://github.com/Lewis-Cheng/imbalanced-tabular-classification-pytorch",
      featured: false,
      year: "2025",
      metricHeadline: "0.8296 Val AUC · 0.4646 F1",
      oneLiner:
        "Iterative neural-network study on severely imbalanced tabular data (~17:1 ratio) using RobustScaler, PCA, interaction features, class weights, and threshold tuning.",
      abstract:
        "Tackles 14,971 training rows with 40 anonymized features and only 5.52% positive targets (827 vs. 14,144). Demonstrates why accuracy is deceptive under skew and systematically optimizes ROC-AUC and F1 through principled preprocessing and decision-threshold calibration.",
      methodology: [
        "Exploratory analysis identifies top correlated predictors: F39 (0.231), F28 (0.140), F40 (0.138), F26 (0.108), and F4 (0.102).",
        "Applies RobustScaler, PCA (95% retained variance), inverse-frequency class weights, and polynomial/pairwise interaction terms.",
        "Evaluates 5-fold stratified CV with per-fold F1 threshold optimization (0.8020 mean AUC) and a stabilized final architecture (0.8296 Val AUC).",
      ],
      metrics: [
        { label: "Best Validation AUC", value: "0.8296" },
        { label: "Best Validation F1", value: "0.4646" },
        { label: "5-Fold Mean AUC", value: "0.8020" },
        { label: "Class Imbalance", value: "17.1 : 1 (5.52% Pos)" },
      ],
      stack: ["PyTorch", "scikit-learn", "PCA", "RobustScaler", "Stratified K-Fold", "pandas"],
    },
    {
      id: "aapl-arima-lstm-option-pricing",
      index: "09",
      title: "AAPL Hybrid ARIMA-LSTM & Option Pricing Simulation",
      shortTitle: "AAPL Forecast & Option Pricing",
      category: "ML & Quant",
      repoName: "aapl-arima-lstm-option-pricing",
      url: "https://github.com/Lewis-Cheng/aapl-arima-lstm-option-pricing",
      featured: false,
      year: "2025",
      metricHeadline: "10-Yr AAPL · MC GBM vs. BSM",
      oneLiner:
        "Quantitative finance & stochastic simulation suite combining weekly Auto-ARIMA and residual-augmented Hybrid ARIMA-LSTM forecasting with Monte Carlo vs. Black-Scholes pricing.",
      abstract:
        "Evaluates classical econometric forecasting alongside hybrid deep learning on a decade of AAPL data (2015–2025), pairs Parkinson volatility estimation with European option pricing comparisons, and includes a clean OOP Blackjack discrete-event simulation.",
      methodology: [
        "Resamples 2,264 daily training rows (2015–2023) and 311 test rows (2024–2025) to weekly series with Parkinson range-based volatility.",
        "Hybrid ARIMA-LSTM captures linear structure via Auto-ARIMA, augments residuals with Gaussian noise, and trains a Keras LSTM for recursive residual forecasts.",
        "Benchmarks Monte Carlo Geometric Brownian Motion option prices against closed-form Black-Scholes analytical solutions.",
      ],
      metrics: [
        { label: "Training Horizon", value: "2015–2023 (2,264d)" },
        { label: "Test Horizon", value: "2024–2025 (311d)" },
        { label: "Option Models", value: "MC GBM vs. Black-Scholes" },
        { label: "Bonus Module", value: "OOP Blackjack Sim" },
      ],
      stack: ["TensorFlow / Keras", "statsmodels", "pmdarima", "SciPy", "Monte Carlo", "Black-Scholes"],
    },
    {
      id: "finbert-sentiment-baseline-audit",
      index: "10",
      title: "FinBERT Baseline API & Architecture Audit",
      shortTitle: "FinBERT Engineering Audit",
      category: "NLP & LLMs",
      repoName: "finbert-sentiment-baseline-audit",
      url: "https://github.com/Lewis-Cheng/finbert-sentiment-baseline-audit",
      featured: false,
      year: "2025",
      metricHeadline: "46 KB ML Engineering Review",
      oneLiner:
        "Baseline ProsusAI/FinBERT Flask inference codebase paired with an in-depth software engineering and MLOps architecture audit that drove the LoRA/RAG rewrite.",
      abstract:
        "Documents a structured code review of the upstream FinBERT repository after executing every notebook cell—identifying architectural debt, hard-coded configs, missing data validators, and lack of CI/testing, along with concrete refactoring blueprints.",
      methodology: [
        "Evaluates modularity and proposes decomposing the monolithic FinBert class into core/, data/, training/, evaluation/, inference/, and utils/.",
        "Defines migration path for YAML/Hydra configuration, schema/leakage validators, pytest suites, LoRA adapters, and containerized serving.",
        "Directly informs the production upgrades implemented in finbert-lora-rag-sentiment.",
      ],
      metrics: [
        { label: "Audit Document", value: "46 KB Technical Review" },
        { label: "API Surface", value: "Flask REST (Port 8080)" },
        { label: "License", value: "Apache 2.0" },
        { label: "Follow-Up Repo", value: "finbert-lora-rag" },
      ],
      stack: ["PyTorch", "BERT / FinBERT", "Flask REST", "Docker", "System Design", "Code Review"],
    },
    {
      id: "hk-border-traffic-analytics",
      index: "11",
      title: "Hong Kong Border Control Point Traffic Analytics",
      shortTitle: "HK Border Traffic Analytics",
      category: "ML & Quant",
      repoName: "hk-border-traffic-analytics",
      url: "https://github.com/Lewis-Cheng/hk-border-traffic-analytics",
      featured: false,
      year: "2024",
      metricHeadline: "11,210 Rows · +76.12 pax/day",
      oneLiner:
        "Post-reopening passenger traffic analysis and trend forecasting across 5 Hong Kong land border control points from January 2021 to January 2024.",
      abstract:
        "Analyzes daily arrivals and departures for Hong Kong Residents, Mainland Visitors, and Other Visitors across Lo Wu, Heung Yuen Wai, Lok Ma Chau, Man Kam To, and Shenzhen Bay—isolating active reopening regimes for regression modeling and decision-tree reporting.",
      methodology: [
        "Consolidates 11,210 daily records across 5 checkpoints with passenger-segment disaggregation and master Excel workbook.",
        "Filters closure-era zeros (Total > 5,090 / 5,089) to fit clean LinearRegression recovery slopes on active operating regimes.",
        "Pairs visual trend plots with companion decision-tree classification PDF reports.",
      ],
      metrics: [
        { label: "Dataset Records", value: "11,210 Rows" },
        { label: "Checkpoints Covered", value: "5 Land Borders" },
        { label: "Lo Wu Dep. Slope", value: "+76.12 pax/day" },
        { label: "Date Range", value: "2021-01 to 2024-01" },
      ],
      stack: ["Python", "pandas", "scikit-learn", "Linear Regression", "matplotlib", "Jupyter"],
    },
  ],

  education: [
    {
      institution: "City University of Hong Kong",
      degree: "Bachelor of Data Science",
      field: "Major in Data Science",
      period: "Sep 2022 – Aug 2026",
      location: "Hong Kong SAR",
      details:
        "Focused coursework and applied research spanning Computer Vision, 3D Reconstruction, Gaussian Splatting, Generative AI (Diffusion & GANs), Natural Language Processing, Large Language Models, Reinforcement Learning, Statistics, and Big Data.",
    },
  ],

  experience: [
    {
      role: "Operations / Sales Associate (Part-Time)",
      organization: "Swire Properties",
      localName: "太古地產",
      type: "Part-time",
      period: "May 2026 – Dec 2026",
      location: "Hong Kong SAR",
      description:
        "Supported day-to-day commercial operations and stakeholder engagement at one of Hong Kong's leading property developers while completing final academic work and technical certifications.",
      skills: ["Operations", "Communication", "Client Engagement"],
    },
    {
      role: "Digital Marketing Intern",
      organization: "R-Digital Limited",
      localName: "",
      type: "Internship",
      period: "Jul 2024 – Aug 2024",
      location: "Hong Kong SAR · Hybrid",
      description:
        "Assisted in developing and executing digital marketing campaigns, conducting market research on consumer trends, and producing promotional materials. Managed brand promotion across digital platforms with hands-on experience in social media management, webpage design & creation, SEO/SEM, and data analysis.",
      skills: ["Data Analysis", "Web Development", "SEO / SEM", "Microsoft Excel"],
    },
    {
      role: "Internship Trainee",
      organization: "iStudy Tour",
      localName: "愛學遊",
      type: "Internship",
      period: "Jun 2021 – Jul 2021",
      location: "Hong Kong SAR · On-site",
      description:
        "Supported operations and logistics for educational seminars and online study tours, preparing tailored handouts, presentations, and promotional assets for each event.",
      skills: ["Event Support", "Presentation Design", "Coordination"],
    },
  ],

  certifications: [
    {
      title: "Build & Deploy AI Applications with Python & Flask",
      issuer: "IBM",
      date: "Dec 2026",
      credentialId: "9O67O5ZB57G2",
    },
    {
      title: "Python for Data Science & AI: Hands-On Development",
      issuer: "IBM",
      date: "Dec 2026",
      credentialId: "3OYB1A9RP1XK",
    },
    {
      title: "Prompt Engineering for Generative AI: Build Better AI Prompts",
      issuer: "IBM",
      date: "Dec 2026",
      credentialId: "G9ZUFFD669EB",
    },
    {
      title: "Generative AI Essentials: From Fundamentals to Real-World Applications",
      issuer: "IBM",
      date: "Nov 2026",
      credentialId: "60T5KIT6I6L7",
    },
    {
      title: "AI Foundations: How Artificial Intelligence Works",
      issuer: "IBM",
      date: "Nov 2026",
      credentialId: "Z0KJCUSH3NFJ",
    },
  ],

  skillGroups: [
    {
      group: "Computer Vision & 3D",
      accent: "cyan",
      items: [
        "3D Reconstruction",
        "Gaussian Splatting",
        "Computer Vision",
        "Camera Calibration",
        "Gait Recognition",
        "Motion Capture & Tracking",
        "Dynamic Time Warping",
        "EG3D / NeRF-GAN",
        "MoCo v2 SSL",
      ],
    },
    {
      group: "Generative AI & NLP",
      accent: "gold",
      items: [
        "Large Language Models (LLM)",
        "Diffusion Models / Flux",
        "GANs",
        "Natural Language Processing",
        "Sentiment Analysis",
        "PEFT / LoRA",
        "Weaviate RAG",
        "Prompt Engineering",
        "Word2Vec & Transformers",
      ],
    },
    {
      group: "Core ML & Theory",
      accent: "indigo",
      items: [
        "Deep Learning",
        "Machine Learning Algorithms",
        "Reinforcement Learning",
        "Sequential Recommendation",
        "Statistics & Probability",
        "Mathematics",
        "Time-Series (ARIMA / LSTM)",
        "Monte Carlo & Black-Scholes",
      ],
    },
    {
      group: "Engineering & Analytics",
      accent: "emerald",
      items: [
        "Python",
        "PyTorch",
        "TensorFlow / Keras",
        "C++",
        "SQL",
        "Flask",
        "Docker & CI/CD",
        "Optuna & W&B",
        "Big Data & Data Analysis",
        "Web Development",
      ],
    },
  ],
};
