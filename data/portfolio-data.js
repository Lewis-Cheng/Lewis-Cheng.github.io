/**
 * Portfolio Data Store — Lewis Cheng (Cheng Cho Yu)
 * Bright Gallery Sans Edition · GelData Layout · Verified Metrics & Charts
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Lewis Cheng",
    legalName: "Cheng Cho Yu",
    subtitle: "Data Science & AI",
    headline: "Data Science Graduate | Computer Vision, 3D Reconstruction & Generative AI",
    location: "Hong Kong SAR",
    university: "City University of Hong Kong",
    degree: "Bachelor of Data Science (2022–2026)",
    github: "https://github.com/Lewis-Cheng",
    linkedin: "https://www.linkedin.com/in/lewis-chengccy",
    emails: [
      {
        label: "Work & Research",
        address: "dataworkch@gmail.com",
        note: "Roles, research collaborations & technical inquiries",
      },
      {
        label: "Personal",
        address: "chengchoyu2003@gmail.com",
        note: "Direct correspondence & networking",
      },
    ],
    selfDescription: {
      eyebrow: "About & Research Profile",
      title: "Self-Description",
      lead: "A Data Science graduate shaped by hands-on rebuilding of mathematical and computational foundations—culminating in a top-10% final-year capstone in computer vision and geometric modeling at City University of Hong Kong.",
      paragraphs: [
        "Since May 2025, I have contributed to supervised research in CityU's Department of Data Science across two intersecting threads: recovering human motion from sparse, uncalibrated consumer video (applied to kata karate) and evaluating digital watermarking robustness under common manipulations.",
        "I care deeply about scientific judgment over headline numbers—stating what a model assumes, diagnosing where generative 4D or ML baselines break on fine pose, timing, or generalization, and redesigning cleaner follow-up experiments so every claim matches the evidence."
      ],
      chips: [
        "Top 10% CityU Capstone",
        "CityU Research (May 2025–Present)",
        "3D Vision & 4D Motion",
        "Digital Watermarking",
        "Evidence-First ML"
      ],
    },
  },

  flagshipIds: [
    "finbert-lora-rag-sentiment",
    "kaggle-umud",
    "speaker-recognition-conformer-voxceleb",
    "nerf-gan-eg3d-distillation-losses",
  ],

  categories: ["All", "CV & 3D", "NLP & LLMs", "Speech & DL", "ML & Quant"],

  projects: [
    {
      id: "finbert-lora-rag-sentiment",
      index: "01",
      badge: "Featured",
      title: "FinBERT LoRA & RAG Sentiment System",
      category: "NLP & LLMs",
      repoName: "finbert-lora-rag-sentiment",
      url: "https://github.com/Lewis-Cheng/finbert-lora-rag-sentiment",
      featured: true,
      year: "2025",
      metricHeadline: "96.28% Acc · 0.9620 Macro F1",
      kpis: [
        { val: "96.28%", lbl: "Test Acc" },
        { val: "0.962", lbl: "Macro F1" },
        { val: "59.1ms", lbl: "Latency" },
      ],
      oneLiner:
        "Production-ready extension of ProsusAI/FinBERT with LoRA fine-tuning, Optuna optimization, Weaviate RAG, fair benchmarking, Docker Compose, and GitHub Actions CI.",
      abstract:
        "Upgrades a baseline financial sentiment classifier into a 5-phase ML engineering system tailored for technology-sector news and filings. Diagnoses and resolves base-model label-ordering mismatches before reporting accuracy, calibration perplexity, and serving latency.",
      tabs: [
        {
          label: "Metrics",
          code: `# Held-Out Tech Sentiment Test Set (n = 995)
Accuracy           : 96.28%
Macro F1           : 0.9620  (Neg 0.972 · Neu 0.948 · Pos 0.965)
Cross-Entropy Loss : 0.3021  (Perplexity: 1.3527)
Trainable Params   : 2.36M / 109.48M  (-97.85%, ~9 MB adapter)
Serving Latency    : 59.1 ms mean  |  70.3 ms P95  |  16.91 QPS`,
        },
        {
          label: "Pipeline",
          code: `# 5-Phase Engineering Workflow
python scripts/lora/diagnose_model_issue.py      # Phase 0: label integrity
python scripts/rag/setup_weaviate_schema.py      # Phase 1: Weaviate RAG
python scripts/production/train_lora_optuna.py   # Phase 3: LoRA + Optuna
python scripts/production/fair_benchmark.py      # Phase 4: fair benchmark
pytest tests/ && docker compose up --build       # Automated CI & serving`,
        },
        {
          label: "Stack",
          code: `Core      : PyTorch 2.6 · Hugging Face Transformers · PEFT / LoRA
Tuning    : Optuna · Weights & Biases
Retrieval : Weaviate Vector DB (FNSPID + SEC filings corpus)
Ops       : Flask REST · Docker Compose · pytest · GitHub Actions`,
        },
      ],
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
      badge: "Featured",
      title: "Ultrasound Muscle Architecture (Kaggle UMUD)",
      category: "CV & 3D",
      repoName: "kaggle_UMUD",
      url: "https://github.com/Lewis-Cheng/kaggle_UMUD",
      featured: true,
      year: "2026",
      metricHeadline: "LB 0.29895 · Honest S 0.1345",
      kpis: [
        { val: "0.29895", lbl: "Public LB" },
        { val: "0.1345", lbl: "LOOCV S" },
        { val: "384×576", lbl: "U-Net Res" },
      ],
      oneLiner:
        "Medical ultrasound pipeline estimating pennation angle, fascicle length, and muscle thickness via ResNet34 U-Nets and host-faithful classical geometry.",
      abstract:
        "Developed for the Kaggle UMUD Challenge (muscle architecture in ultrasound data), predicting pa_deg, fl_mm, and mt_mm per image. Prioritizes leak-free, duplicate-aware (dHash) validation and held-out expert calibration over fragile leaderboard chasing.",
      tabs: [
        {
          label: "Metrics",
          code: `# Official Metric: S1 = mean(MAE_PA/6, MAE_FL/12, MAE_MT/3)
Best Public LB (texture_rl)   : 0.29895
Honest Nested MultExp S       : 0.13449  (n=35 expert consensus)
Frundles FL-Post Floor        : ~0.13294
Finding: Offline Dice gain != reliable LB transfer`,
        },
        {
          label: "Pipeline",
          code: `1. Segmentation : ResNet34 U-Net (apo + fasc maps, 384×576)
2. Geometry     : Apo-curve fitting · Hough/texture PA · sin_w FL
3. Thickness    : Vertical aponeurosis boundary separation (MT)
4. Calibration  : Strict LOOCV affine on PA + MT only (FL kept raw)
5. Safety Gate  : dHash duplicate-group splits; MultExp held out`,
        },
        {
          label: "Stack",
          code: `Vision    : PyTorch · Segmentation Models PyTorch (ResNet34 U-Net)
Geometry  : Classical CV · Hough Transform · Curve Fitting
Protocol  : LOOCV Calibration · dHash Group Validation · MultExpData
Domain    : Biomedical Ultrasound · Muscle Architecture Estimation`,
        },
      ],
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
      badge: "Deep Learning",
      title: "600-Speaker Recognition with Custom Conformer",
      category: "Speech & DL",
      repoName: "speaker-recognition-conformer-voxceleb",
      url: "https://github.com/Lewis-Cheng/speaker-recognition-conformer-voxceleb",
      featured: true,
      year: "2025",
      metricHeadline: "From-Scratch 6-Layer Conformer",
      kpis: [
        { val: "600", lbl: "Speakers" },
        { val: "61.6k", lbl: "Utterances" },
        { val: "6×256", lbl: "Conformer" },
      ],
      oneLiner:
        "VoxCeleb1 600-class speaker identification progressing from a Transformer encoder baseline to a custom PyTorch Conformer with relative positional bias and attentive pooling.",
      abstract:
        "Models 600 speakers directly from 40-dimensional log-mel spectrograms across 61,642 preprocessed VoxCeleb1 utterances. Transitions from a lightweight PyTorch Transformer baseline to a fully hand-built Macaron-style Conformer architecture.",
      tabs: [
        {
          label: "Architecture",
          code: `class ConformerBlock(nn.Module):
    # 1. Macaron FFN (half-step residual)
    # 2. MHSA + learned RelativePositionBias (max_dist=512)
    # 3. ConvModule (GLU -> Depthwise k=31 -> BN -> Swish)
    # 4. Macaron FFN (half-step residual) -> LayerNorm
# Stacked 6× (d_model=256, nhead=8) -> AttentivePooling`,
        },
        {
          label: "Metrics",
          code: `Dataset                : VoxCeleb1 (61,642 .pt mel-spectrograms)
Target Classes         : 600 Speakers (40-dim log-mel input)
Transformer Baseline   : 31.86% val acc @ 4,000 steps (d=80, h=2)
Conformer Config       : d_model=256, nhead=8, 6 layers, dropout=0.15
Loss & Optimization    : LabelSmoothingLoss + AdamW + cosine warmup`,
        },
        {
          label: "Stack",
          code: `Notebooks : 01_transformer_baseline.ipynb
            02_conformer_speaker_classifier.ipynb
            03_conformer_smoke_test.ipynb (20-step check)
Libraries : PyTorch · NumPy · tqdm · VoxCeleb1 (CC BY 4.0)`,
        },
      ],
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
      badge: "3D Vision",
      title: "NeRF-GAN (EG3D) Distillation & Loss Prototypes",
      category: "CV & 3D",
      repoName: "nerf-gan-eg3d-distillation-losses",
      url: "https://github.com/Lewis-Cheng/nerf-gan-eg3d-distillation-losses",
      featured: true,
      year: "2025",
      metricHeadline: "2-Stage 3D → 2D GAN Distillation",
      kpis: [
        { val: "2-Stage", lbl: "Training" },
        { val: "0.10", lbl: "Adv Weight" },
        { val: "λ=0.5", lbl: "Bias Mix" },
      ],
      oneLiner:
        "Architecture design and custom PyTorch perceptual, super-resolution, and dual-discriminator adversarial loss prototypes for distilling EG3D into a 2D StyleGAN student.",
      abstract:
        "Explores accelerating 3D-aware volumetric rendering by distilling a frozen pre-trained NVIDIA EG3D teacher into a pose-conditioned 2D convolutional GAN student (StyleGAN2/3). Cleanly separates original loss prototypes from upstream EG3D code.",
      tabs: [
        {
          label: "Losses",
          code: `# Stage 1 — Knowledge Distillation Reconstruction
L_stage1 = L_LR(SmoothL1 + VGG16) + L_HR(SmoothL1 + VGG16)
# Perceptual Layers: conv2_2 [3], conv3_3 [8], conv4_3 [15]

# Stage 2 — Adversarial Refinement
L_stage2 = L_stage1 + 0.1 * L_adv (Dual Discriminator, λ_mix=0.5)`,
        },
        {
          label: "Pipeline",
          code: `Teacher : Frozen EG3D NeRF-GAN -> (w, I_LR, I_f, I_HR)
Student : Mapping Net (z, c) -> w'
          S2D Low-Res Predictor -> (I'_LR, I'_f)
          Super-Resolution Net  -> I'_HR
Metrics : FID · KID · Pose Accuracy · ID Preservation · 3D Landmarks`,
        },
        {
          label: "Stack",
          code: `Own Modules : idea/idea.py · idea_Ladv.py · loss_lowhigh.py
              idea/idea_loss_usage.py · Assignment_4.py (KL vs W)
Design Spec : docs/nerf_gan_distillation_pipeline.docx
Upstream    : NVIDIA EG3D (FFHQ · AFHQ Cats · ShapeNet Cars)`,
        },
      ],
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
      badge: "NLP",
      title: "Semi-Supervised Sentiment: Phrased W2V & Bi-LSTM",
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
      badge: "CV / SSL",
      title: "Flower Classification with MoCo v2 ResNet-50",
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
      badge: "RecSys",
      title: "LLM-ESR Sequential RecSys — Toys & Games",
      category: "NLP & LLMs",
      repoName: "llm-esr-sequential-recommendation-toys",
      url: "https://github.com/Lewis-Cheng/llm-esr-sequential-recommendation-toys",
      featured: false,
      year: "2025",
      metricHeadline: "SASRec · BERT4Rec · GRU4Rec",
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
      badge: "Tabular ML",
      title: "Imbalanced Tabular Classification (PyTorch)",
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
      badge: "Quant",
      title: "AAPL Hybrid ARIMA-LSTM & Option Pricing",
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
      badge: "Audit",
      title: "FinBERT Baseline API & Architecture Audit",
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
      badge: "Analytics",
      title: "HK Border Control Point Traffic Analytics",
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

  // Verified Datasets for Interactive SVG Graphs
  charts: {
    perClassFinbert: [
      { cls: "Negative (n=342)", precision: 96.54, recall: 97.95, f1: 97.24 },
      { cls: "Neutral (n=297)", precision: 97.51, recall: 92.26, f1: 94.81 },
      { cls: "Positive (n=356)", precision: 95.10, recall: 98.03, f1: 96.54 },
    ],
    latencyPercentiles: [
      { label: "Min", ms: 47.4, color: "#16A34A" },
      { label: "P50", ms: 58.3, color: "#2563EB" },
      { label: "Mean", ms: 59.1, color: "#CA8A04" },
      { label: "P95", ms: 70.3, color: "#7C3AED" },
      { label: "P99", ms: 74.4, color: "#DC2626" },
    ],
    fiveFoldCV: {
      folds: ["Fold 1", "Fold 2", "Fold 3", "Fold 4", "Fold 5"],
      sentimentAcc: [90.62, 91.06, 89.90, 90.42, 91.48],
      sentimentMean: 90.70,
      tabularAuc: [81.25, 80.99, 77.00, 79.85, 81.92],
      tabularMean: 80.20,
    },
    loraParams: [
      { label: "Trainable LoRA", value: 2.36, pct: 2.15, color: "#CA8A04" },
      { label: "Frozen Base BERT", value: 107.12, pct: 97.85, color: "#CBD5E1" },
    ],
    domainMix: [
      { label: "NLP & LLMs", value: 4, pct: 36.4, color: "#CA8A04" },
      { label: "CV & 3D Vision", value: 3, pct: 27.3, color: "#6D28D9" },
      { label: "ML & Quant", value: 3, pct: 27.3, color: "#2563EB" },
      { label: "Speech & DL", value: 1, pct: 9.0, color: "#16A34A" },
    ],
  },

  architecture: {
    leftPillars: [
      {
        title: "3D Reconstruction & Splatting",
        items: ["3D Gaussian Splatting", "Camera Calibration Modeling", "Volumetric Rendering", "Multi-view Consistency"],
      },
      {
        title: "Computer Vision & Tracking",
        items: ["Gait Recognition", "Motion Capture Modeling", "Motion Tracking Algorithms", "Dynamic Time Warping"],
      },
      {
        title: "Generative AI & Distillation",
        items: ["Diffusion Models · Stable Diffusion · Flux", "EG3D / NeRF-GANs", "Two-Stage Knowledge Distillation", "VGG16 Perceptual & Dual-D Losses"],
      },
      {
        title: "Medical Ultrasound Imaging",
        items: ["SMP ResNet34 U-Net Maps", "Apo Curve & Fascicle Geometry", "dHash Duplicate-Safe Splits", "LOOCV Expert Calibration"],
      },
    ],
    centerLayers: [
      { label: "3D Reconstruction & Gaussian Splatting", tone: "purple" },
      { label: "Generative AI · Diffusion, Flux & GANs", tone: "blue" },
      { label: "LLMs, LoRA Fine-Tuning & Weaviate RAG", tone: "gold" },
      { label: "Deep Learning · PyTorch, Conformer, MoCo v2", tone: "emerald" },
      { label: "Statistics, Math & Leak-Free Validation", tone: "slate" },
    ],
    rightPillars: [
      {
        title: "LLMs, LoRA & RAG Systems",
        items: ["PEFT / LoRA (-97.85% Params)", "Weaviate Vector Indexing", "Prompt Engineering (IBM Certified)", "Sequential RecSys (LLM-ESR)"],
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
        items: ["Hybrid ARIMA-LSTM Forecasting", "Monte Carlo GBM vs. Black-Scholes", "Imbalanced Tabular CV (AUC 0.83)", "SQL · C++ · Python · pandas"],
      },
    ],
  },

  benchmarks: {
    accuracy: {
      note: "Verified test accuracy, Macro F1, and validation ROC-AUC across primary repositories (higher is better).",
      max: 100,
      items: [
        { label: "FinBERT LoRA · Test Accuracy (n=995)", value: 96.28, display: "96.28%", highlight: true },
        { label: "FinBERT LoRA · Macro F1 Score", value: 96.20, display: "0.9620", highlight: true },
        { label: "Sentiment Bi-LSTM · Best Fold (Fold 5)", value: 91.48, display: "91.48%", highlight: false },
        { label: "Sentiment Bi-LSTM · 5-Fold Mean Acc", value: 90.70, display: "90.70%", highlight: false },
        { label: "Tabular PyTorch MLP · Best Val AUC", value: 82.96, display: "0.8296", highlight: false },
        { label: "Tabular PyTorch MLP · 5-Fold Mean AUC", value: 80.20, display: "0.8020", highlight: false },
      ],
    },
    efficiency: {
      note: "Measured parameter efficiency and serving speed from finbert-lora-rag-sentiment benchmarks.",
      max: 100,
      items: [
        { label: "Trainable Parameter Reduction (LoRA)", value: 97.85, display: "97.85% (2.36M)", highlight: true },
        { label: "Speedup vs. Unaligned Base (102→59ms)", value: 78, display: "1.72× faster", highlight: true },
        { label: "Serving Throughput (LoRA Adapter)", value: 72, display: "16.91 QPS", highlight: false },
        { label: "Mean Inference Latency", value: 59.1, display: "59.1 ms", highlight: false },
        { label: "P95 Inference Latency", value: 70.3, display: "70.3 ms", highlight: false },
      ],
    },
    scale: {
      note: "Scale of training and evaluation corpora across NLP, Speech, Tabular, and Transport Analytics studies.",
      max: 100001,
      items: [
        { label: "Sentiment Word2Vec Unlabeled+Labeled", value: 100001, display: "100,001 texts", highlight: true },
        { label: "VoxCeleb1 Mel-Spectrogram Tensors", value: 61642, display: "61,642 uttr", highlight: true },
        { label: "Imbalanced Tabular Training Split", value: 14971, display: "14,971 rows", highlight: false },
        { label: "HK Border Traffic Analytics Corpus", value: 11210, display: "11,210 rows", highlight: false },
        { label: "AAPL Daily Series (2015–2025)", value: 2575, display: "2,575 days", highlight: false },
      ],
    },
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
        "Coursework and applied research across Computer Vision, 3D Reconstruction, Gaussian Splatting, Generative AI (Diffusion, Flux & GANs), Natural Language Processing, LLMs, Reinforcement Learning, Statistics, and Big Data.",
    },
  ],

  experience: [
    {
      role: "Operations / Sales Associate",
      organization: "Swire Properties",
      localName: "太古地產",
      type: "Part-time",
      period: "May 2026 – Dec 2026",
      location: "Hong Kong SAR",
      description:
        "Supported commercial operations and stakeholder engagement at a leading Hong Kong property developer alongside final-year research and IBM AI certifications.",
      skills: ["Operations", "Communication", "Stakeholders"],
    },
    {
      role: "Digital Marketing Intern",
      organization: "R-Digital Limited",
      localName: "",
      type: "Internship",
      period: "Jul 2024 – Aug 2024",
      location: "Hong Kong SAR · Hybrid",
      description:
        "Assisted in executing digital marketing campaigns, market trend research, brand promotion, webpage design & development, SEO/SEM, and data analysis.",
      skills: ["Data Analysis", "Web Dev", "SEO / SEM", "Excel"],
    },
    {
      role: "Internship Trainee",
      organization: "iStudy Tour",
      localName: "愛學遊",
      type: "Internship",
      period: "Jun 2021 – Jul 2021",
      location: "Hong Kong SAR · On-site",
      description:
        "Supported school seminars and online study tours by creating tailored handouts, presentations, and promotional assets for each event.",
      skills: ["Coordination", "Presentations", "Events"],
    },
  ],
};
