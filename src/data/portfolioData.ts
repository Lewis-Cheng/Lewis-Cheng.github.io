/**
 * Portfolio Data Store — Lewis Cheng (Cheng Cho Yu)
 * Tailored for Public-Health / Medical Data Science, Computer Vision & Applied AI
 */
export interface KpiItem { val: string; lbl: string }
export interface ProjectTab { label: string; code: string }
export interface ProjectMetric { label: string; value: string }
export interface FlagshipProject {
  id: string; index: string; badge: string; badgeTone: string; title: string; year: string; category: string;
  pipelineSrc: string; pipelineAlt: string; pipelineCaption: string;
  empiricalSrc?: string; empiricalAlt?: string; empiricalCaption?: string;
  url: string; urlLabel: string; kpis: KpiItem[]; oneLiner: string; abstract: string;
  tabs: ProjectTab[]; methodology: string[]; metrics: ProjectMetric[]; stack: string[];
  domain: "vision" | "nlp" | "ml";
}
export const PORTFOLIO_DATA = {
  profile: {
    name: "Lewis Cheng",
    legalName: "Cheng Cho Yu",
    subtitle: "Health & Applied Data Science",
    location: "Hong Kong SAR",
    university: "City University of Hong Kong",
    degree: "Bachelor of Data Science (2022–2026)",
    github: "https://github.com/Lewis-Cheng",
    linkedin: "https://www.linkedin.com/in/lewis-chengccy",
    cvUrl: "cv.html",
    email: "dataworkch@gmail.com",
    gmailCompose:
      "https://mail.google.com/mail/?view=cm&fs=1&to=dataworkch@gmail.com&su=Opportunity%20%2F%20Research%20Inquiry%20-%20Lewis%20Cheng",
    targetRoles: [
      "Public-Health & Medical Data Science",
      "Computer Vision & 3D AI Research",
      "Applied ML / NLP Engineering",
    ],
    selfDescription: {
      eyebrow: "About & Research Profile",
      title: "Self-Description",
      lead: "Data Science graduate from City University of Hong Kong (top-10% final-year capstone in computer vision and geometric modeling), focused on honest, reproducible analytics and applied AI for health, public-sector, and vision problems.",
      paragraphs: [
        "Since May 2025, I have contributed to supervised research in CityU's Department of Data Science across two connected threads: recovering human motion from sparse, uncalibrated consumer video (applied to kata karate) and evaluating digital watermarking robustness under common manipulations.",
        "My work prioritizes scientific judgment over headline scores—explicitly stating model assumptions, using leak-free validation (dHash group splits, LOOCV, stratified CV), diagnosing weak runs plainly, and redesigning cleaner follow-up experiments so every claim matches the evidence."
      ],
      chips: [
        "Top 10% CityU Capstone",
        "CityU Research (May 2025–Present)",
        "Biomedical & 3D Vision",
        "Digital Watermarking",
        "Evidence-First ML"
      ],
    },
  },

  // 5 Curated High-Signal Flagship Projects (Zig-Zag Spine)
  flagshipProjects: [
    {
      id: "cityu-3d-motion-watermarking",
      domain: "vision" as const,
      index: "01",
      badge: "Active Research",
      badgeTone: "chip-purple",
      title: "3D/4D Human Motion Recovery & Digital Watermarking",
      year: "May 2025 – Present",
      category: "CityU Supervised Research",
      pipelineSrc: "assets/pipelines/pipeline-01-cityu-3d-motion.svg",
      pipelineAlt: "FIG. 1: 3D/4D human motion recovery and digital watermarking dual-track research pipeline diagram",
      pipelineCaption: "FIG. 1 · Conceptual dual-track research pipeline (unpublished manuscript under supervision)",
      url: "https://github.com/Lewis-Cheng",
      urlLabel: "GitHub Profile →",
      kpis: [
        { val: "May 2025+", lbl: "Research Tenure" },
        { val: "2 Threads", lbl: "4D Pose · Watermark" },
        { val: "In Prep", lbl: "Manuscript Draft" },
      ],
      oneLiner:
        "Supervised research in CityU's Department of Data Science spanning sparse uncalibrated 3D/4D human motion recovery (kata karate) and digital watermarking robustness.",
      abstract:
        "Conducted under faculty supervision in CityU's Department of Data Science since May 2025. Encompasses literature synthesis, experiment planning, code review, diagnostic ablations, and manuscript drafting across two intersecting vision & security threads.",
      tabs: [
        {
          label: "3D Motion",
          code: `Setting  : Sparse, uncalibrated consumer video (kata karate)
Problem  : Generative 4D baselines brittle on fine pose & timing
Approach : Rebuilt reliable reconstruction + evaluation pipeline
Metrics  : Temporal timing alignment + joint orientation error
Status   : Draft report under faculty supervision (validation ongoing)`,
        },
        {
          label: "Watermarking",
          code: `Focus    : Content protection & robustness under manipulations
Work     : Literature & threat-model review; controlled robustness tests
Habit    : Organized experimental records aligned strictly to evidence
Synergy  : Bridges 3D vision representations with content integrity`,
        },
        {
          label: "Role",
          code: `Lab Cadence : Weekly meetings · Experiment design · Code review
Ownership   : Baseline audits, diagnostic checks & follow-up ablations
Philosophy  : Report failed runs plainly before claiming improvements`,
        },
      ],
      methodology: [
        "Audited generative 4D reconstruction baselines on uncalibrated consumer video, pinpointing fine-pose and timing failure modes.",
        "Rebuilt an evaluation pipeline measuring both temporal timing consistency and joint orientation accuracy.",
        "Ran watermarking robustness experiments under common manipulations with disciplined threat-model documentation.",
        "Prepared organized research drafts clearly distinguishing validated findings from claims awaiting further verification.",
      ],
      metrics: [
        { label: "Institution", value: "CityU Dept. of Data Science" },
        { label: "Duration", value: "May 2025 – Present" },
        { label: "Primary Application", value: "Kata Karate Video → 3D/4D" },
        { label: "Secondary Thread", value: "Watermarking Robustness" },
      ],
      stack: ["3D Reconstruction", "4D Motion Recovery", "Pose Evaluation", "Digital Watermarking", "Research Writing"],
    },
    {
      id: "kaggle-umud",
      domain: "vision" as const,
      index: "02",
      badge: "Biomedical CV",
      badgeTone: "chip-blue",
      title: "Ultrasound Muscle Architecture (Kaggle UMUD)",
      year: "2026",
      category: "Medical Imaging",
      pipelineSrc: "assets/pipelines/pipeline-02-kaggle-umud.svg",
      pipelineAlt: "FIG. 2: Biomedical ultrasound muscle architecture segmentation, classical geometry, and LOOCV calibration pipeline",
      pipelineCaption: "FIG. 2 · Dual ResNet34 U-Net + classical geometry + leak-free LOOCV (lower S is better)",
      url: "https://github.com/Lewis-Cheng/kaggle_UMUD",
      urlLabel: "View on GitHub →",
      kpis: [
        { val: "0.29895", lbl: "Public LB (↓)" },
        { val: "0.1345", lbl: "LOOCV S (↓)" },
        { val: "384×576", lbl: "U-Net Res" },
      ],
      oneLiner:
        "Biomedical ultrasound pipeline estimating pennation angle (pa_deg), fascicle length (fl_mm), and muscle thickness (mt_mm) using ResNet34 U-Nets and classical geometry.",
      abstract:
        "Developed for the Kaggle UMUD Challenge (ultrasound muscle architecture). Official metric S ≈ mean(MAE_PA/6°, MAE_FL/12mm, MAE_MT/3mm) — lower is better. Enforces duplicate-aware (dHash) splits and held-out expert calibration (MultExpData, n=35) to prevent overfitting.",
      tabs: [
        {
          label: "Metrics",
          code: `# Metric (lower is better): S = mean(MAE_PA/6°, MAE_FL/12mm, MAE_MT/3mm)
Best Public LB (texture_rl) : 0.29895  (best verified submission)
Honest Nested MultExp S     : 0.13449  (n = 35 expert consensus)
Frundles FL-Post Floor      : ~0.13294
Key Insight: Offline Dice gains did not guarantee hidden LB transfer`,
        },
        {
          label: "Pipeline",
          code: `1. Segmentation : SMP ResNet34 U-Net (apo + fasc maps, 384×576)
2. Geometry     : Apo-curve fit · Hough/texture PA · sin_w FL
3. Thickness    : Aponeurosis boundary separation (MT)
4. Calibration  : Strict LOOCV affine on PA + MT (FL kept raw)
5. Safety Gate  : dHash group splits; MultExp held out of training`,
        },
        {
          label: "Stack",
          code: `Vision   : PyTorch · SMP ResNet34 U-Net
Geometry : Classical CV · Hough Transform · Curve Fitting
Protocol : LOOCV · dHash Duplicate Groups · Honest Negative Results`,
        },
      ],
      methodology: [
        "Generates aponeurosis and fascicle probability maps at 384×576 using ResNet34 U-Nets.",
        "Extracts pennation angle, fascicle length, and muscle thickness via classical host-faithful geometry.",
        "Applies strict LOOCV affine calibration on PA and MT only using held-out expert data (n=35), leaving FL raw.",
        "Documents transparent negative findings showing offline Dice improvements did not transfer directly to LB.",
      ],
      metrics: [
        { label: "Metric Direction", value: "Normalized MAE (Lower = Better)" },
        { label: "Best Public LB", value: "0.29895 (texture_rl)" },
        { label: "Honest Nested MultExp S", value: "0.13449 (n=35)" },
        { label: "Validation Gate", value: "dHash Group + LOOCV" },
      ],
      stack: ["PyTorch", "SMP ResNet34 U-Net", "OpenCV", "Classical Geometry", "LOOCV", "Biomedical Imaging"],
    },
    {
      id: "meme-caption-ai",
      domain: "nlp" as const,
      index: "03",
      badge: "Multimodal VLM",
      badgeTone: "chip-emerald",
      title: "Humor-Aware Meme Caption AI (Qwen2-VL-7B)",
      year: "2026",
      category: "Vision-Language & PEFT",
      pipelineSrc: "assets/pipelines/pipeline-03-meme-caption-ai.svg",
      pipelineAlt: "FIG. 3: Humor-aware Qwen2-VL-7B 4-bit QLoRA, CLIP template splitting, HumorScorer SFT, and Gradio HF Spaces pipeline",
      pipelineCaption: "FIG. 3 · CLIP template-aware splitting, 4-bit NF4 QLoRA (7 projections), HumorScorer SFT & 6-style decoding",
      url: "https://github.com/Lewis-Cheng/meme-caption-ai",
      urlLabel: "View on GitHub →",
      kpis: [
        { val: "7B · NF4", lbl: "4-bit QLoRA" },
        { val: "7 Proj", lbl: "LoRA r=16" },
        { val: "6 Styles", lbl: "Humor SFT" },
      ],
      oneLiner:
        "End-to-end multimodal fine-tuning of Qwen2-VL-7B-Instruct combining 4-bit NF4 QLoRA, CLIP K-Means template splitting, a multi-signal HumorScorer, and a Gradio HF Spaces trainer.",
      abstract:
        "Fine-tunes Qwen/Qwen2-VL-7B-Instruct to generate witty, style-controlled meme captions rather than literal image descriptions. Prevents meme-template leakage via CLIP (ViT-B/32) + K-Means (k=30) stratified splits, integrates a 4-signal HumorScorer into SFT, evaluates across 5 automatic pillars, and ships profiles for L40, RTX 4060 8 GB, and Hugging Face Spaces.",
      tabs: [
        {
          label: "QLoRA",
          code: `Base Model   : Qwen/Qwen2-VL-7B-Instruct (NF4 4-bit + double quant)
Compute      : bf16 · paged_adamw_8bit · gradient checkpointing
LoRA Config  : r=16 · alpha=32 · dropout=0.05
Projections  : q/k/v/o_proj + gate/up/down_proj (all 7 linear layers)
Vision Bound : min_pixels=256 · max_pixels=1280 (VRAM-controllable)`,
        },
        {
          label: "Humor SFT",
          code: `Split Gate   : CLIP ViT-B/32 -> K-Means (k=30) -> 70/15/15 split
HumorScorer  : SST-2 contrast + incongruity + meme formats + length
Objective    : L = Standard SFT Loss + Humor Penalty
Best Model   : metric_for_best_model = "humor_score"
Styles (6)   : default · sarcastic · absurd · relatable · narrator · deadpan`,
        },
        {
          label: "Profiles",
          code: `L40 Server   : 5 epochs · bs=2 x grad_accum=8 (eff. 16) · bf16/tf32
Local 8 GB   : 4 epochs · bs=1 x grad_accum=8 (eff. 8) · RTX 4060
HF Spaces    : Gradio app + TimeLimitedTrainer + 20-step ckpt saves
Eval Suite   : CLIP Sim · BLEU/ROUGE/METEOR · Distinct · GPT-2 PPL`,
        },
      ],
      methodology: [
        "Clustered CLIP ViT-B/32 image embeddings via K-Means (k=30) into stratified 70/15/15 splits to prevent meme-template leakage across train, validation, and test sets.",
        "Applied 4-bit NF4 QLoRA (r=16, alpha=32) across all 7 attention and SwiGLU MLP projections with bf16 compute, paged_adamw_8bit, and bounded vision resolution (256–1280 px).",
        "Integrated a 4-signal HumorScorer (DistilBERT SST-2 sentiment contrast, image-text incongruity, meme-format regex, and length heuristics) into SFT loss and checkpoint selection.",
        "Built 6-style creative decoding (T=0.9, top_p=0.9, top_k=50), a 5-pillar evaluation + grid-sweep suite, and a Gradio HF Spaces TimeLimitedTrainer with 20-step checkpointing.",
      ],
      metrics: [
        { label: "Backbone", value: "Qwen2-VL-7B (NF4)" },
        { label: "LoRA Coverage", value: "7 Projections (r=16)" },
        { label: "Split Strategy", value: "CLIP K-Means (k=30)" },
        { label: "Deployment", value: "L40 · 8 GB · HF Spaces" },
      ],
      stack: ["PyTorch", "Qwen2-VL-7B", "4-Bit QLoRA", "CLIP ViT-B/32", "PEFT", "Gradio", "HF Spaces", "TensorBoard"],
    },
    {
      id: "imbalanced-tabular-classification-pytorch",
      domain: "ml" as const,
      index: "04",
      badge: "Rare-Event ML",
      badgeTone: "chip-blue",
      title: "Imbalanced Rare-Event Tabular Classification",
      year: "2025",
      category: "Statistical ML",
      pipelineSrc: "assets/pipelines/pipeline-04-imbalanced-tabular.svg",
      pipelineAlt: "FIG. 4: Rare-event imbalanced tabular classification PyTorch MLP, weighted BCE, and 5-fold CV pipeline",
      pipelineCaption: "FIG. 4 · 17.1:1 skew handling, PCA, class-weighted BCE & stratified 5-fold F1 calibration",
      empiricalSrc: "assets/figures/tabular-correlation-heatmap.png",
      empiricalAlt: "Correlation heatmap of 40 tabular features against binary target variable",
      empiricalCaption: "Empirical EDA figure: 40-feature correlation matrix (top signal: F39 r=0.231)",
      url: "https://github.com/Lewis-Cheng/imbalanced-tabular-classification-pytorch",
      urlLabel: "View on GitHub →",
      kpis: [
        { val: "17.1:1", lbl: "Class Skew" },
        { val: "0.8296", lbl: "Best Val AUC" },
        { val: "0.8020", lbl: "5-Fold Mean" },
      ],
      oneLiner:
        "Modeled severe 17.1:1 class skew (5.52% positive rate — typical of health screening & rare-event risk) using RobustScaler, PCA, class weights, and F1 threshold tuning.",
      abstract:
        "Evaluates 14,971 training rows × 40 numeric features where naive all-zero prediction achieves 94.5% accuracy while missing every positive case. Optimizes ROC-AUC and F1 via stratified cross-validation and calibrated decision thresholds.",
      tabs: [
        {
          label: "Metrics",
          code: `Dataset      : 14,971 train · 9,982 test · 40 numeric features
Imbalance    : 14,144 neg (94.48%) vs 827 pos (5.52%) -> 17.1 : 1
5-Fold AUC   : 0.8125, 0.8099, 0.7700, 0.7985, 0.8192
Mean ± SD    : 0.8020 ± 0.0194 ROC-AUC  (F1 mean: 0.3678)
Best Single  : 0.8296 Val AUC  |  0.4646 Val F1`,
        },
        {
          label: "Method",
          code: `1. Correlation screen: F39 (0.231), F28 (0.140), F40 (0.138)
2. Preprocessing: RobustScaler + PCA (95% retained variance)
3. Imbalance handling: Inverse-frequency class-weighted loss
4. Calibration: Per-fold F1 decision-threshold optimization`,
        },
        {
          label: "Stack",
          code: `Tools : PyTorch · scikit-learn · PCA · RobustScaler · pandas`,
        },
      ],
      methodology: [
        "Audited severe 17.1:1 class imbalance to motivate ROC-AUC, Precision, Recall, and F1 over raw accuracy.",
        "Applied RobustScaler, PCA (95% variance), polynomial/interaction features, and class-weighted BCE loss.",
        "Evaluated stability across 5-fold stratified CV with explicit mean ± sample SD reporting.",
        "Calibrated classification thresholds per fold to balance false negatives against false alarms.",
      ],
      metrics: [
        { label: "Class Imbalance", value: "17.1 : 1 (5.52% Pos)" },
        { label: "5-Fold Mean ± SD", value: "0.8020 ± 0.0194 AUC" },
        { label: "Best Val AUC", value: "0.8296" },
        { label: "Best Val F1", value: "0.4646" },
      ],
      stack: ["PyTorch", "scikit-learn", "PCA", "RobustScaler", "Stratified K-Fold", "pandas"],
    },
    {
      id: "finbert-lora-rag-sentiment",
      domain: "nlp" as const,
      index: "05",
      badge: "ML Engineering",
      badgeTone: "chip-gold",
      title: "Production Domain NLP & Weaviate RAG (FinBERT LoRA)",
      year: "2025",
      category: "NLP & MLOps",
      pipelineSrc: "assets/pipelines/pipeline-05-finbert-lora-rag.svg",
      pipelineAlt: "FIG. 5: Production FinBERT PEFT/LoRA, Weaviate RAG, pytest CI/CD, and Docker Compose serving pipeline",
      pipelineCaption: "FIG. 5 · Phase 0 audit, Weaviate RAG, PEFT/LoRA bypass & containerized serving pipeline",
      empiricalSrc: "assets/figures/finbert-lora-summary.png",
      empiricalAlt: "LoRA FinBERT performance and parameter efficiency summary chart",
      empiricalCaption: "Empirical summary: Custom expanded tech-sentiment test split (n=995; PhraseBank ref: 85.0%)",
      url: "https://github.com/Lewis-Cheng/finbert-lora-rag-sentiment",
      urlLabel: "View on GitHub →",
      kpis: [
        { val: "96.28%*", lbl: "Custom Test" },
        { val: "−97.85%", lbl: "Params (LoRA)" },
        { val: "~9 MB", lbl: "Adapter Size" },
      ],
      oneLiner:
        "End-to-end MLOps upgrade of ProsusAI/FinBERT featuring PEFT/LoRA, Optuna tuning, Weaviate RAG, automated data-leakage validators, pytest, Docker Compose, and CI/CD.",
      abstract:
        "Demonstrates production ML engineering discipline: label-mapping diagnostics, leakage checks, vector retrieval (Weaviate), parameter-efficient LoRA fine-tuning (2.36M / 109.48M params), containerization, and automated CI. *Note: 96.28% accuracy is evaluated on a custom expanded tech-sentiment test set (n=995), distinct from the standard Financial PhraseBank reference baseline (85.0%, n=585).",
      tabs: [
        {
          label: "Metrics",
          code: `# Custom Expanded Tech-Sentiment Test Split (n = 995)
Accuracy         : 96.28%  (ref PhraseBank baseline: 85.0%, n=585)
Macro F1         : 0.9620  (Neg 0.972 · Neu 0.948 · Pos 0.965)
Trainable Params : 2.36M / 109.48M  (-97.85% trainable, ~9 MB adapter)
Serving (LoRA)   : 59.1 ms mean  |  70.3 ms P95  |  16.91 QPS`,
        },
        {
          label: "Pipeline",
          code: `python scripts/lora/diagnose_model_issue.py      # Label integrity
python scripts/rag/setup_weaviate_schema.py      # Weaviate RAG
python scripts/production/train_lora_optuna.py   # LoRA + Optuna
pytest tests/ && docker compose up --build       # Automated CI & API`,
        },
        {
          label: "Stack",
          code: `ML   : PyTorch · Hugging Face · PEFT/LoRA · Optuna · Weaviate
Ops  : Flask REST · Docker Compose · pytest · GitHub Actions CI`,
        },
      ],
      methodology: [
        "Built automated label-integrity diagnostics and schema/leakage/balance data validators.",
        "Integrated Weaviate vector retrieval for grounded context-aware domain classification.",
        "Fine-tuned 2.36M LoRA parameters (~9 MB adapter vs ~438 MB full checkpoint) via Optuna.",
        "Packaged with Flask REST serving, Docker Compose, pytest unit/regression tests, and GitHub Actions CI.",
      ],
      metrics: [
        { label: "Custom Test Acc (n=995)", value: "96.28%*" },
        { label: "PhraseBank Baseline Ref", value: "85.0% (n=585)" },
        { label: "Trainable Params", value: "2.36M / 109.48M" },
        { label: "Adapter Size", value: "~9 MB (−97.9%)" },
      ],
      stack: ["PyTorch", "Hugging Face", "PEFT / LoRA", "Weaviate RAG", "Optuna", "Docker", "pytest", "CI/CD"],
    },
  ],

  // Compact Additional Open-Source Repositories (keeps focus on top 5 while crediting breadth)
  moreRepos: [
    {
      name: "hk-border-traffic-analytics",
      title: "Hong Kong Cross-Border Mobility Analytics",
      tag: "Public Data",
      note: "11,210 official daily passenger records (2021–2024) across 5 HK land borders; regression & decision trees.",
      url: "https://github.com/Lewis-Cheng/hk-border-traffic-analytics",
    },
    {
      name: "speaker-recognition-conformer-voxceleb",
      title: "600-Speaker Custom Conformer (VoxCeleb1)",
      tag: "Speech & DL",
      note: "From-scratch 6-layer Conformer (d=256, relative pos bias, attentive pooling); baseline 31.86% @ 4k steps.",
      url: "https://github.com/Lewis-Cheng/speaker-recognition-conformer-voxceleb",
    },
    {
      name: "nerf-gan-eg3d-distillation-losses",
      title: "EG3D NeRF-GAN Distillation Prototypes",
      tag: "3D Vision",
      note: "2-stage Smooth L1 + VGG16 perceptual & dual-discriminator loss design prototypes atop NVIDIA EG3D.",
      url: "https://github.com/Lewis-Cheng/nerf-gan-eg3d-distillation-losses",
    },
    {
      name: "sentiment-analysis-phrased-w2v-bilstm",
      title: "Phrased Word2Vec + Attention Bi-LSTM",
      tag: "NLP",
      note: "100,001-sentence corpus, pseudo-labeling, Optuna & 5-fold CV (90.70% ± 0.60% val acc).",
      url: "https://github.com/Lewis-Cheng/sentiment-analysis-phrased-w2v-bilstm",
    },
    {
      name: "flower-classification-moco-resnet50",
      title: "MoCo v2 Self-Supervised ResNet-50",
      tag: "CV / SSL",
      note: "Contrastive pre-training, Optuna MedianPruner, 6-fold CV, AMP & test-time augmentation.",
      url: "https://github.com/Lewis-Cheng/flower-classification-moco-resnet50",
    },
    {
      name: "llm-esr-sequential-recommendation-toys",
      title: "LLM-ESR Sequential RecSys Extension",
      tag: "RecSys",
      note: "MIT reproduction extended with custom Amazon Toys & Games MiniLM embedding pipeline.",
      url: "https://github.com/Lewis-Cheng/llm-esr-sequential-recommendation-toys",
    },
    {
      name: "aapl-arima-lstm-option-pricing",
      title: "Hybrid ARIMA-LSTM & Option Pricing",
      tag: "Quant",
      note: "10-year AAPL weekly forecasting, Parkinson volatility, Monte Carlo GBM vs. Black-Scholes.",
      url: "https://github.com/Lewis-Cheng/aapl-arima-lstm-option-pricing",
    },
  ],

  // Verified Datasets for Statistically Proper Graphs
  charts: {
    perClassFinbert: [
      { cls: "Negative (n=342)", precision: 96.54, recall: 97.95, f1: 97.24 },
      { cls: "Neutral (n=297)", precision: 97.51, recall: 92.26, f1: 94.81 },
      { cls: "Positive (n=356)", precision: 95.10, recall: 98.03, f1: 96.54 },
    ],
    latencyPercentiles: [
      { label: "Min", ms: 47.4, color: "#22C55E" },
      { label: "P50", ms: 58.3, color: "#EAB308" },
      { label: "Mean", ms: 59.1, color: "#CA8A04" },
      { label: "P95", ms: 70.3, color: "#C084FC" },
      { label: "P99", ms: 74.4, color: "#F87171" },
    ],
    cvTabular: {
      title: "Tabular Imbalanced MLP (ROC-AUC)",
      folds: ["F1", "F2", "F3", "F4", "F5"],
      values: [81.25, 80.99, 77.00, 79.85, 81.92],
      mean: 80.20,
      sd: 1.94,
      color: "#CA8A04",
    },
    cvSentiment: {
      title: "Sentiment Bi-LSTM (Val Accuracy)",
      folds: ["F1", "F2", "F3", "F4", "F5"],
      values: [90.62, 91.06, 89.90, 90.42, 91.48],
      mean: 90.70,
      sd: 0.60,
      color: "#C084FC",
    },
    loraParams: [
      { label: "Trainable LoRA", value: 2.36, pct: 2.15, color: "#CA8A04" },
      { label: "Frozen Base BERT", value: 107.12, pct: 97.85, color: "#5C3D2E" },
    ],
    domainMix: [
      { label: "NLP & LLMs", value: 4, pct: 33.3, color: "#CA8A04" },
      { label: "CV, VLM & 3D", value: 4, pct: 33.3, color: "#A855F7" },
      { label: "ML & Quant", value: 3, pct: 25.0, color: "#22C55E" },
      { label: "Speech & DL", value: 1, pct: 8.4, color: "#EF4444" },
    ],
  },

  benchmarks: {
    accuracy: {
      note: "Verified evaluation scores across separate datasets (not directly comparable across tasks). *FinBERT 96.28% is on a custom expanded tech-sentiment test split (n=995); PhraseBank baseline reference is 85.0% (n=585).",
      max: 100,
      items: [
        { label: "FinBERT LoRA · Custom Test Acc (n=995)*", value: 96.28, display: "96.28%*", highlight: true },
        { label: "FinBERT · PhraseBank Baseline Ref", value: 85.00, display: "85.00%", highlight: false },
        { label: "Sentiment Bi-LSTM · 5-Fold Mean ± SD", value: 90.70, display: "90.70% ± 0.60%", highlight: false },
        { label: "Tabular MLP (17:1) · Best Val AUC", value: 82.96, display: "0.8296", highlight: false },
        { label: "Tabular MLP (17:1) · 5-Fold Mean ± SD", value: 80.20, display: "80.20% ± 1.94%", highlight: false },
      ],
    },
    efficiency: {
      note: "Architecturally verified LoRA adapter footprint & serving throughput from finbert-lora-rag-sentiment (note: unmerged/merged LoRA targets memory & update efficiency, not raw inference speedup).",
      max: 100,
      items: [
        { label: "Trainable Parameter Reduction (LoRA)", value: 97.85, display: "97.85% (2.36M)", highlight: true },
        { label: "Adapter Disk Reduction (~9 MB vs 438 MB)", value: 97.9, display: "97.9% smaller", highlight: true },
        { label: "Serving Throughput (LoRA Adapter)", value: 72, display: "16.91 QPS", highlight: false },
        { label: "Mean Inference Latency", value: 59.1, display: "59.1 ms", highlight: false },
        { label: "P95 Inference Latency", value: 70.3, display: "70.3 ms", highlight: false },
      ],
    },
    scale: {
      note: "Scale of training and evaluation corpora across public-sector, speech, tabular, and NLP studies.",
      max: 100001,
      items: [
        { label: "Sentiment Word2Vec Unlabeled+Labeled", value: 100001, display: "100,001 texts", highlight: true },
        { label: "VoxCeleb1 Mel-Spectrogram Tensors", value: 61642, display: "61,642 uttr", highlight: true },
        { label: "Imbalanced Tabular Training Split", value: 14971, display: "14,971 rows", highlight: false },
        { label: "HK Border Traffic Official Records", value: 11210, display: "11,210 rows", highlight: false },
        { label: "AAPL Daily Series (2015–2025)", value: 2575, display: "2,575 days", highlight: false },
      ],
    },
  },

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
    centerLayers: [
      { label: "Health, Public-Sector & 3D Vision Applications", tone: "purple" },
      { label: "Generative AI · Diffusion, EG3D & Watermarking", tone: "blue" },
      { label: "LLMs, PEFT/LoRA & Weaviate RAG Pipelines", tone: "gold" },
      { label: "Deep Learning · PyTorch, U-Net, Conformer, SSL", tone: "emerald" },
      { label: "Statistics, Honest Validation & Scientific Care", tone: "slate" },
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
      details:
        "Top-10% graduating-cohort capstone project in computer vision and geometric modeling. Coursework spanning CV, 3D Reconstruction, Gaussian Splatting, Generative AI, NLP, LLMs, Reinforcement Learning, Statistics, and Big Data.",
    },
  ],

  // Targeted ONLY to CityU Research Assistant + R-Digital
  experience: [
    {
      role: "Undergraduate Research Assistant (Supervised Research)",
      organization: "Department of Data Science, City University of Hong Kong",
      localName: "香港城市大學",
      type: "Research",
      period: "May 2025 – Present",
      location: "Hong Kong SAR · On-site",
      description:
        "Active contributor in lab meetings, literature synthesis, experiment planning, code review, and manuscript drafting under faculty supervision. Central role recovering human motion from sparse, uncalibrated consumer video (kata karate), rebuilding reliable evaluation covering both temporal timing and joint orientation, and running robustness experiments for digital watermarking.",
      skills: ["3D/4D Vision", "Motion Recovery", "Digital Watermarking", "Experiment Design", "Code Review"],
    },
    {
      role: "Digital Marketing Intern",
      organization: "R-Digital Limited",
      localName: "",
      type: "Internship",
      period: "Jul 2024 – Aug 2024",
      location: "Hong Kong SAR · Hybrid",
      description:
        "Assisted in developing and executing digital campaigns, conducting market research on consumer trends, creating promotional materials, webpage design & development, SEO/SEM reporting, and Excel-based data analysis across digital channels.",
      skills: ["Data Analysis", "Web Development", "SEO / SEM", "Market Research", "Excel"],
    },
  ],
};
