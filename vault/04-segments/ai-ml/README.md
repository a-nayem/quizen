# AI & Machine Learning (`ai-ml`)

Machine-readable spec: `data.js` (the checker reads it). This page is the human summary.

## Size
- 500 questions: one bank of 500 questions, no `language` field.
- 100 per tier (easy, medium, hard, superhard, killer).
- Cell = 100 questions: 34 technical, 33 theoretical, 33 scenario.
- Time per question: 60 seconds.
- 5 cells to write. File pattern: `src/data/segments/parts/aiml-<tier>-<chunk>.json`.
- Wired into the app by `src/data/segments/aiMl.js` (generated).

## Kinds in this segment
- **technical**: A snippet, shape trace, metric table or training log plus a concrete behavior: leakage, wrong metric, exploding loss, shape bug, train/test mismatch.
- **theoretical**: Bias-variance, why regularization works, what a loss optimizes, attention mechanics, probability and evaluation reasoning.
- **scenario**: A model review or incident: accuracy looks great but production fails, drift, class imbalance, LLM hallucination, serving cost, fine-tune vs RAG.

## Code rule
- technical questions: `required`
- Technical questions carry a short snippet, tensor shapes, a metric or confusion table, a training log excerpt or a config in `code` (lang "python" or "text"). Compute every number with python3 (numpy is fine) before using it. A claim about training behavior must be one you are sure of: prefer well-established facts over folklore.

## Tier guidance
- **easy**: One clear flaw: leakage, accuracy on imbalanced data, no validation set.
- **medium**: Two ideas interact: scaling plus regularization, metric choice plus threshold.
- **hard**: A trade-off under limits: fine-tune vs RAG, bigger model vs data, precision vs recall at a cost ratio.
- **superhard**: Subtle behavior: gradient flow, normalization placement, label noise, calibration, train/serve skew.
- **killer**: Several explanations survive; only the stated numbers, data size and cost limits pick one.

## Topics (25) with pattern inspiration
Use the topic key exactly. Inspiration is for patterns only, never copy text.

- **Linear & Logistic Regression**: normal equation vs gradient descent; logistic regression decision boundary; regularized regression
- **Loss Functions & Objectives**: MSE vs MAE vs Huber; cross-entropy; focal loss; proxy metrics
- **Gradient Descent & Optimizers**: learning rate; SGD vs Adam; warmup and schedules; batch size effects
- **Backpropagation & Autograd**: chain rule; vanishing and exploding gradients; gradient clipping; detach and no_grad
- **Activations, Initialization & Normalization**: ReLU and dead units; Xavier and He init; BatchNorm vs LayerNorm; train vs eval mode
- **Overfitting, Regularization & Bias-Variance**: L1 vs L2; dropout; early stopping; learning curves
- **Data Leakage & Validation Design**: target leakage; time-based splits; group k-fold; test set reuse
- **Evaluation Metrics**: precision recall F1; ROC AUC vs PR AUC; calibration; metrics for ranking
- **Class Imbalance & Thresholds**: resampling vs weighting; cost-sensitive thresholds; accuracy paradox
- **Features, Scaling & Encoding**: standardization; one-hot vs target encoding; missing values; feature crosses
- **Trees, Ensembles & Boosting**: random forest vs gradient boosting; feature importance caveats; XGBoost overfitting
- **SVMs, Kernels & k-NN**: margin; kernel trick; curse of dimensionality; k choice
- **Clustering & Dimensionality Reduction**: k-means assumptions; PCA; t-SNE and UMAP misreading; choosing k
- **CNNs & Computer Vision**: receptive field; pooling; augmentation; transfer learning
- **Sequence Models & RNNs**: LSTM gates; teacher forcing; exposure bias
- **Attention & Transformers**: self-attention cost O(n^2); positional encoding; masking; multi-head attention
- **Tokenization & Embeddings**: BPE; embedding similarity; out-of-vocabulary; context length
- **LLM Training, Fine-tuning & Alignment**: pretraining vs fine-tuning; LoRA; RLHF and DPO at a high level; catastrophic forgetting
- **RAG, Prompting & LLM Evaluation**: retrieval quality; chunking; prompt injection; eval sets; hallucination causes
- **Inference & Serving**: quantization; batching; KV cache; latency vs throughput; distillation
- **Data Drift, Monitoring & MLOps**: covariate vs concept drift; shadow deploy; feature store; retraining triggers
- **Probability & Bayesian Reasoning for ML**: Bayes rule with base rates; MLE vs MAP; Naive Bayes; uncertainty
- **Reinforcement Learning Basics**: exploration vs exploitation; reward hacking; Q-learning vs policy gradient
- **Experiment Design & A/B Testing**: sample size; peeking; metric guardrails; novelty effect
- **Fairness, Safety & Responsible ML**: proxy features; disparate impact; privacy and memorization; model cards

## Sources for patterns
- Andrew Ng and Stanford CS229 and CS231n
- Dive into Deep Learning (d2l.ai)
- Karpathy lectures
- Hugging Face course
- Chip Huyen ML interview and systems material
- Kaggle forums
- Reddit r/MachineLearning r/learnmachinelearning r/MLQuestions

## Avoid
- folklore stated as fact
- claims about a specific paper result you cannot verify
- asking the player to implement a model

## Cells
`aiml-easy-1`, `aiml-medium-1`, `aiml-hard-1`, `aiml-superhard-1`, `aiml-killer-1`
