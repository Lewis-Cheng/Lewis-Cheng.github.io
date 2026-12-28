export interface ProjectTab {
  label: string;
  code: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface PinnedProject {
  id: string;
  index: string;
  repoName: string;
  title: string;
  oneLineDesc: string;
  year: string;
  tag: string;
  language: string;
  domain: "quant" | "nlp" | "vision" | "speech";
  url: string;
  abstract: string;
  metrics: ProjectMetric[];
  tabs: ProjectTab[];
  methodology: string[];
  stack: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Lewis Cheng",
    legalName: "Cheng Cho Yu",
    location: "Hong Kong SAR",
    github: "https://github.com/Lewis-Cheng",
    linkedin: "https://www.linkedin.com/in/lewis-chengccy",
    email: "dataworkch@gmail.com",
    gmailCompose:
      "https://mail.google.com/mail/?view=cm&fs=1&to=dataworkch@gmail.com&su=Opportunity%20%2F%20Research%20Inquiry%20-%20Lewis%20Cheng",
    targetRoles: [
      "Public-Health & Medical Data Science",
      "Computer Vision & 3D AI Research",
      "Applied ML / NLP Engineering",
    ],
    selfDescription: {
      chips: [
        "Top 10% CityU Capstone",
        "CityU Research (May 2025–Present)",
        "3D & Medical Vision",
        "Digital Watermarking",
        "Evidence-First ML",
      ],
    },
  },

  // Exact sequence pinned on https://github.com/Lewis-Cheng
  pinnedProjects: [
    {
      id: "aapl-arima-lstm-option-pricing",
      index: "01",
      repoName: "aapl-arima-lstm-option-pricing",
      title: "AAPL ARIMA-LSTM & Option Pricing",
      oneLineDesc: "Weekly forecasting (Auto-ARIMA, Hybrid LSTM) and Monte Carlo GBM vs. Black-Scholes option pricing.",
      year: "2025",
      tag: "Quant",
      language: "Python",
      domain: "quant" as const,
      url: "https://github.com/Lewis-Cheng/aapl-arima-lstm-option-pricing",
      abstract:
        "10-year AAPL equity study (2015–2025, 2,575 trading days) comparing Auto-ARIMA against a residual Hybrid ARIMA-LSTM forecaster, alongside Parkinson volatility estimation and Monte Carlo GBM vs. analytical Black-Scholes European option pricing.",
      metrics: [
        { label: "Horizon", value: "2,575 trading days" },
        { label: "Forecasting", value: "Auto-ARIMA + Hybrid LSTM" },
        { label: "Derivatives", value: "Monte Carlo GBM vs. BSM" },
        { label: "Volatility", value: "Parkinson + Rolling Est." },
      ],
      tabs: [
        {
          label: "Pipeline",
          code: `1. Series   : 10-year AAPL OHLCV (2015–2025, weekly resampled)
2. Linear   : Auto-ARIMA baseline on stationary log returns
3. Residual : PyTorch LSTM modeling nonlinear ARIMA residuals
4. Pricing  : Antithetic Monte Carlo GBM benchmarked against BSM`,
        },
        {
          label: "Stack",
          code: `Python · PyTorch · statsmodels · pmdarima · NumPy · pandas · SciPy`,
        },
      ],
      methodology: [
        "Tested stationarity (ADF) and fitted Auto-ARIMA baselines before training an LSTM on out-of-sample residuals.",
        "Estimated historical and Parkinson range-based volatility to parameterize stochastic price paths.",
        "Verified Monte Carlo Geometric Brownian Motion convergence against closed-form Black-Scholes-Merton prices.",
      ],
      stack: ["Python", "PyTorch", "Auto-ARIMA", "Monte Carlo GBM", "Black-Scholes", "pandas"],
    },
    {
      id: "finbert-lora-rag-sentiment",
      index: "02",
      repoName: "finbert-lora-rag-sentiment",
      title: "FinBERT LoRA & Weaviate RAG",
      oneLineDesc: "Production sentiment NLP with ~9 MB LoRA adapter, Optuna, Weaviate RAG, pytest & Docker CI/CD.",
      year: "2025",
      tag: "NLP / MLOps",
      language: "Python",
      domain: "nlp" as const,
      url: "https://github.com/Lewis-Cheng/finbert-lora-rag-sentiment",
      abstract:
        "Production ML upgrade of ProsusAI/FinBERT featuring automated label-integrity diagnostics, Weaviate vector retrieval, parameter-efficient LoRA fine-tuning (2.36M / 109.48M params), Optuna search, Flask serving, pytest suites, and Docker Compose CI/CD.",
      metrics: [
        { label: "Custom Test (n=995)", value: "96.28%*" },
        { label: "PhraseBank Ref", value: "85.0% (n=585)" },
        { label: "Trainable Params", value: "2.36M (−97.85%)" },
        { label: "Serving", value: "16.91 QPS · 59.1ms" },
      ],
      tabs: [
        {
          label: "Metrics",
          code: `# Custom Expanded Tech-Sentiment Split (n = 995)
Accuracy         : 96.28%  (PhraseBank ref: 85.0%, n=585)
Macro F1         : 0.9620  (Neg 0.972 · Neu 0.948 · Pos 0.965)
Trainable Params : 2.36M / 109.48M  (~9 MB adapter vs 438 MB)
Serving          : 59.1 ms mean  |  70.3 ms P95  |  16.91 QPS`,
        },
        {
          label: "CLI",
          code: `python scripts/lora/diagnose_model_issue.py
python scripts/rag/setup_weaviate_schema.py
python scripts/production/train_lora_optuna.py
pytest tests/ && docker compose up --build`,
        },
      ],
      methodology: [
        "Built automated label-mapping diagnostics and schema/leakage/balance validators before fine-tuning.",
        "Integrated Weaviate vector search for context-grounded financial sentiment classification.",
        "Trained 2.36M LoRA parameters (~9 MB adapter) with Optuna, served via Flask + Docker Compose + GitHub Actions CI.",
      ],
      stack: ["PyTorch", "Hugging Face", "PEFT / LoRA", "Weaviate RAG", "Optuna", "Docker", "pytest"],
    },
    {
      id: "finbert-sentiment-baseline-audit",
      index: "03",
      repoName: "finbert-sentiment-baseline-audit",
      title: "FinBERT Baseline & Architecture Audit",
      oneLineDesc: "Baseline ProsusAI FinBERT inference API with label-integrity and ML engineering audit.",
      year: "2025",
      tag: "ML Audit",
      language: "Python",
      domain: "nlp" as const,
      url: "https://github.com/Lewis-Cheng/finbert-sentiment-baseline-audit",
      abstract:
        "Systematic baseline implementation and engineering audit of ProsusAI/FinBERT — exposing silent label-index mismatches, data-leakage vectors, container bloat, and serving bottlenecks that motivated the LoRA + RAG production rebuild.",
      metrics: [
        { label: "Baseline Ref", value: "85.0% PhraseBank" },
        { label: "Audit Scope", value: "Labels · Data · Serving" },
        { label: "Checkpoint", value: "109.48M (438 MB)" },
        { label: "Output", value: "Flask REST + Audit Report" },
      ],
      tabs: [
        {
          label: "Audit",
          code: `1. Label Alignment : Verified id2label vs dataset target encoding
2. Leakage Check   : Deduplicated overlapping news headlines across splits
3. Serving Bench   : Profiled cold-start, batching & P95 latency
4. Architecture    : Documented prioritized refactor roadmap -> LoRA/RAG`,
        },
        {
          label: "Stack",
          code: `Python · PyTorch · Transformers · Flask · pytest`,
        },
      ],
      methodology: [
        "Established a clean, reproducible ProsusAI/FinBERT inference endpoint before introducing model complexity.",
        "Audited preprocessing, split integrity, label ordering, and latency percentiles to pinpoint highest-impact fixes.",
      ],
      stack: ["PyTorch", "Transformers", "Flask", "ML Systems Audit", "pytest"],
    },
    {
      id: "kaggle-umud",
      index: "04",
      repoName: "kaggle_UMUD",
      title: "Ultrasound Muscle Architecture (UMUD)",
      oneLineDesc: "Dual ResNet34 U-Nets with classical muscle geometry and leak-free nested LOOCV calibration.",
      year: "2026",
      tag: "Medical CV",
      language: "Python",
      domain: "vision" as const,
      url: "https://github.com/Lewis-Cheng/kaggle_UMUD",
      abstract:
        "Biomedical ultrasound pipeline estimating pennation angle (pa_deg), fascicle length (fl_mm), and muscle thickness (mt_mm). Enforces dHash duplicate-group splits and held-out expert LOOCV calibration (n=35) to guard against hidden-test drift.",
      metrics: [
        { label: "Public LB (↓)", value: "0.29895" },
        { label: "Nested LOOCV S (↓)", value: "0.13449 (n=35)" },
        { label: "Segmentation", value: "ResNet34 U-Net (384×576)" },
        { label: "Safety Gate", value: "dHash Group + LOOCV" },
      ],
      tabs: [
        {
          label: "Metrics",
          code: `# Metric (lower is better): S = mean(MAE_PA/6°, MAE_FL/12mm, MAE_MT/3mm)
Best Public LB (texture_rl) : 0.29895
Honest Nested MultExp S     : 0.13449  (n = 35 expert consensus)
Key Finding: Offline Dice gains did not guarantee hidden LB transfer`,
        },
        {
          label: "Pipeline",
          code: `1. Segmentation : SMP ResNet34 U-Net (apo + fasc maps, 384×576)
2. Geometry     : Apo-curve fit · Hough/texture PA · sin_w FL · MT
3. Calibration  : Strict LOOCV affine on PA + MT (FL kept raw)
4. Validation   : dHash group splits; MultExp held out of training`,
        },
      ],
      methodology: [
        "Predicted aponeurosis and fascicle maps at 384×576 via SMP ResNet34 U-Nets.",
        "Extracted muscle geometry deterministically and applied nested LOOCV affine calibration on PA and MT only.",
        "Documented honest negative results where offline segmentation Dice gains failed to transfer to hidden LB.",
      ],
      stack: ["PyTorch", "SMP ResNet34 U-Net", "OpenCV", "Classical Geometry", "LOOCV", "dHash"],
    },
    {
      id: "meme-caption-ai",
      index: "05",
      repoName: "meme-caption-ai",
      title: "Meme Caption AI (Qwen2-VL-7B)",
      oneLineDesc: "4-bit NF4 QLoRA multimodal captioning with CLIP K-Means splits and 4-signal HumorScorer.",
      year: "2026",
      tag: "Multimodal VLM",
      language: "Python",
      domain: "nlp" as const,
      url: "https://github.com/Lewis-Cheng/meme-caption-ai",
      abstract:
        "Fine-tunes Qwen2-VL-7B-Instruct to generate style-controlled meme captions rather than literal descriptions. Prevents template leakage via CLIP ViT-B/32 + K-Means (k=30) splits, integrates a 4-signal HumorScorer into SFT, and ships L40 / 8 GB / HF Spaces profiles.",
      metrics: [
        { label: "Backbone", value: "Qwen2-VL-7B (NF4)" },
        { label: "LoRA Scope", value: "7 Projections (r=16)" },
        { label: "Split Gate", value: "CLIP K-Means (k=30)" },
        { label: "Decoding", value: "6 Humor Styles" },
      ],
      tabs: [
        {
          label: "QLoRA",
          code: `Base Model   : Qwen/Qwen2-VL-7B-Instruct (NF4 4-bit + double quant)
Compute      : bf16 · paged_adamw_8bit · gradient checkpointing
LoRA Config  : r=16 · alpha=32 · dropout=0.05 (all 7 linear layers)
Vision Bound : min_pixels=256 · max_pixels=1280`,
        },
        {
          label: "Humor SFT",
          code: `Split Gate   : CLIP ViT-B/32 -> K-Means (k=30) -> 70/15/15 split
HumorScorer  : SST-2 contrast + incongruity + meme formats + length
Objective    : L = SFT Loss + Humor Penalty
Styles (6)   : default · sarcastic · absurd · relatable · narrator · deadpan`,
        },
      ],
      methodology: [
        "Clustered CLIP ViT-B/32 embeddings with K-Means (k=30) into stratified splits to block template leakage.",
        "Applied 4-bit NF4 QLoRA (r=16, alpha=32) across all 7 attention and SwiGLU MLP projections.",
        "Integrated a 4-signal HumorScorer into SFT loss and built a Gradio HF Spaces TimeLimitedTrainer.",
      ],
      stack: ["PyTorch", "Qwen2-VL-7B", "4-Bit QLoRA", "CLIP ViT-B/32", "PEFT", "Gradio"],
    },
    {
      id: "speaker-recognition-conformer-voxceleb",
      index: "06",
      repoName: "speaker-recognition-conformer-voxceleb",
      title: "600-Speaker Conformer (VoxCeleb1)",
      oneLineDesc: "From-scratch 6-layer Conformer with relative positional bias and attentive statistics pooling.",
      year: "2025",
      tag: "Speech DL",
      language: "Python",
      domain: "speech" as const,
      url: "https://github.com/Lewis-Cheng/speaker-recognition-conformer-voxceleb",
      abstract:
        "Speaker identification across 600 VoxCeleb1 speakers (61,642 mel-spectrogram utterances), progressing systematically from a Transformer encoder baseline to a custom 6-layer Conformer (d=256) with Macaron FFN, depthwise convolution, relative positional bias, and attentive statistics pooling.",
      metrics: [
        { label: "Speakers", value: "600 (VoxCeleb1)" },
        { label: "Corpus", value: "61,642 utterances" },
        { label: "Architecture", value: "6-Layer Conformer (d=256)" },
        { label: "4k-Step Baseline", value: "31.86% Top-1" },
      ],
      tabs: [
        {
          label: "Architecture",
          code: `Input     : Log Mel-Spectrogram tensors (61,642 utterances)
Encoder   : 6× Conformer blocks (d=256, Macaron FFN, DW-Conv, RelPos)
Pooling   : Attentive Statistics Pooling (mean + std utterance embed)
Baseline  : 31.86% @ 4k steps documented transparently`,
        },
        {
          label: "Stack",
          code: `Python · PyTorch · torchaudio · Custom Conformer · SpecAugment`,
        },
      ],
      methodology: [
        "Implemented Conformer blocks from scratch with Macaron feed-forward modules, multi-head self-attention, and depthwise separable convolutions.",
        "Replaced naive average pooling with attentive statistics pooling to capture speaker-discriminative frames.",
      ],
      stack: ["PyTorch", "Conformer", "Relative Pos Bias", "Attentive Pooling", "VoxCeleb1"],
    },
  ] as PinnedProject[],

  moreRepos: [
    {
      name: "cityu-3d-motion-watermarking",
      title: "CityU 3D/4D Motion Recovery & Watermarking (Research)",
      tag: "3D Vision",
      note: "Supervised sparse 4D karate pose recovery & watermarking robustness (May 2025–Present).",
      url: "https://github.com/Lewis-Cheng",
    },
    {
      name: "imbalanced-tabular-classification-pytorch",
      title: "Imbalanced Rare-Event Tabular ML",
      tag: "Tabular ML",
      note: "17.1:1 skew PyTorch MLP · 0.8020 ± 0.0194 5-fold AUC (0.8296 best).",
      url: "https://github.com/Lewis-Cheng/imbalanced-tabular-classification-pytorch",
    },
    {
      name: "hk-border-traffic-analytics",
      title: "HK Cross-Border Mobility Analytics",
      tag: "Public Data",
      note: "11,210 daily HK land-border passenger records (2021–2024).",
      url: "https://github.com/Lewis-Cheng/hk-border-traffic-analytics",
    },
    {
      name: "nerf-gan-eg3d-distillation-losses",
      title: "EG3D NeRF-GAN Distillation Prototypes",
      tag: "3D Vision",
      note: "Two-stage Smooth L1 + VGG16 perceptual & dual-discriminator loss design.",
      url: "https://github.com/Lewis-Cheng/nerf-gan-eg3d-distillation-losses",
    },
    {
      name: "sentiment-analysis-phrased-w2v-bilstm",
      title: "Phrased Word2Vec + Attention Bi-LSTM",
      tag: "NLP",
      note: "100k-text corpus · 90.70% ± 0.60% 5-fold validation accuracy.",
      url: "https://github.com/Lewis-Cheng/sentiment-analysis-phrased-w2v-bilstm",
    },
    {
      name: "flower-classification-moco-resnet50",
      title: "MoCo v2 Self-Supervised ResNet-50",
      tag: "CV / SSL",
      note: "Contrastive SSL pre-training, Optuna MedianPruner, 6-fold CV & TTA.",
      url: "https://github.com/Lewis-Cheng/flower-classification-moco-resnet50",
    },
    {
      name: "llm-esr-sequential-recommendation-toys",
      title: "LLM-ESR Sequential RecSys Extension",
      tag: "RecSys",
      note: "Amazon Toys & Games sequential recommendation with MiniLM embeddings.",
      url: "https://github.com/Lewis-Cheng/llm-esr-sequential-recommendation-toys",
    },
  ],

  architecture: {
    leftPillars: [
      {
        title: "Biomedical & Public-Health Data",
        items: ["Ultrasound Muscle Segmentation", "Rare-Event Imbalanced Modeling", "HK Cross-Border Mobility Data", "Leak-Free LOOCV & dHash Splits"],
      },
      {
        title: "3D Reconstruction & Splatting",
        items: ["3D Gaussian Splatting", "Sparse Video 4D Pose Recovery", "Camera Calibration Modeling", "Joint Orientation & Timing Eval"],
      },
      {
        title: "Computer Vision & Tracking",
        items: ["SMP ResNet34 U-Net", "Gait Recognition", "Motion Capture & Tracking", "Dynamic Time Warping"],
      },
      {
        title: "Content Integrity & Security",
        items: ["Digital Watermarking", "Threat-Model Review", "Manipulation Robustness Tests", "Evidence-Aligned Reporting"],
      },
    ],
    rightPillars: [
      {
        title: "LLMs, LoRA & RAG Systems",
        items: ["PEFT / LoRA (2.36M Params)", "Weaviate Vector Indexing", "Prompt Engineering", "Sequential RecSys (LLM-ESR)"],
      },
      {
        title: "Speech & Sequence Models",
        items: ["Custom 6-Layer Conformer", "Relative Positional Bias", "Attentive Statistics Pooling", "Phrased Word2Vec & Bi-LSTM"],
      },
      {
        title: "MLOps, Docker & CI/CD",
        items: ["Docker & Docker Compose", "GitHub Actions CI Pipelines", "pytest Unit & Regression Suites", "Flask REST · Optuna · W&B"],
      },
      {
        title: "Quantitative & Statistical ML",
        items: ["Hybrid ARIMA-LSTM Forecasting", "Monte Carlo GBM vs. BSM", "Threshold Calibration (F1/AUC)", "SQL · C++ · Python · pandas"],
      },
    ],
  },

  certifications: [
    { title: "Build & Deploy AI Applications with Python & Flask", issuer: "IBM", date: "Dec 2026", credentialId: "9O67O5ZB57G2" },
    { title: "Python for Data Science & AI: Hands-On Development", issuer: "IBM", date: "Dec 2026", credentialId: "3OYB1A9RP1XK" },
    { title: "Prompt Engineering for Generative AI: Build Better AI Prompts", issuer: "IBM", date: "Dec 2026", credentialId: "G9ZUFFD669EB" },
    { title: "Generative AI Essentials: From Fundamentals to Real-World Applications", issuer: "IBM", date: "Nov 2026", credentialId: "60T5KIT6I6L7" },
    { title: "AI Foundations: How Artificial Intelligence Works", issuer: "IBM", date: "Nov 2026", credentialId: "Z0KJCUSH3NFJ" },
  ],

  education: [
    {
      institution: "City University of Hong Kong",
      degree: "Bachelor of Data Science",
      period: "Sep 2022 – Aug 2026",
      location: "Hong Kong SAR",
      details: "Top-10% Capstone in CV & geometric modeling · 3D Vision, GenAI, LLMs, Statistics.",
    },
  ],

  experience: [
    {
      role: "Undergraduate Research Assistant (Supervised Research)",
      organization: "Department of Data Science, City University of Hong Kong",
      localName: "香港城市大學",
      type: "Research",
      period: "May 2025 – Present",
      location: "Hong Kong SAR · On-site",
      description:
        "Sparse 3D/4D motion recovery (kata karate), joint-orientation evaluation, and watermarking robustness experiments.",
      skills: ["3D/4D Vision", "Motion Recovery", "Digital Watermarking", "Experiment Design"],
    },
    {
      role: "Digital Marketing Intern",
      organization: "R-Digital Limited",
      localName: "",
      type: "Internship",
      period: "Jul 2024 – Aug 2024",
      location: "Hong Kong SAR · Hybrid",
      description:
        "Campaign analytics, webpage development, SEO/SEM reporting, and Excel data analysis.",
      skills: ["Data Analysis", "Web Development", "SEO / SEM", "Excel"],
    },
  ],
};
