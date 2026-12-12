# Mahmoud Alyosify — CV

## Contact

- **Email:** mahmoud.alyosify@gmail.com
- **Phone:** +20 114 555 7959
- **Location:** New Cairo, Egypt · Open to Relocation
- **LinkedIn:** [linkedin.com/in/mahmoudalyosify](https://linkedin.com/in/mahmoudalyosify)
- **GitHub:** [github.com/MahmoudAlyosify](https://github.com/MahmoudAlyosify)
- **Portfolio:** [mahmoudalyosifysite.github.io](https://mahmoudalyosifysite.github.io/)
- **Hugging Face:** [huggingface.co/mahmoudalyosify](https://huggingface.co/mahmoudalyosify)
- **Kaggle:** [kaggle.com/mahmoudalyosify](https://kaggle.com/mahmoudalyosify)

## Professional Summary

AI & Machine Learning Engineer building end-to-end intelligent systems across **LLM fine-tuning and inference optimisation**, **multi-agent systems**, **self-supervised learning**, and **reinforcement learning**. Completed an **MSc in Artificial Intelligence at Queen's University, Canada** (October 2026, **GPA 4.30 / 4.30**) on a **Digilians Presidential Scholarship**, with a master's thesis on training-free, decoding-time efficiency for large language models. Delivered production-oriented systems on **AWS** spanning autonomous OSINT threat intelligence, retrieval-ready vision pipelines, deep-RL cloud autoscaling, and satellite collision risk prediction; taught **10,000+ learners** (**700K+ views**). Seeking AI/ML engineering roles in LLM systems, MLOps, and efficient inference at scale.

## Education

### MSc in Artificial Intelligence — Queen's University, Kingston, Canada
**Sep 2025 – Oct 2026** | Completed 27 Oct 2026 · GPA 4.30 / 4.30 · degree conferred Spring 2027

- **Digilians Presidential Scholarship** — competitive national AI graduate fellowship.
- **Master's Thesis:** *MinimalLM: Verbosity-Aware Decoding for Token-Efficient Language Model Inference* — Supervisor: Dr. Rahatara Ferdousi; industry mentor: Deloitte's AI team (Jun – Oct 2026).
- Coursework: **Large Language Models, Generative AI, Deep Learning, Reinforcement Learning, Cloud Computing, End-to-End ML Pipelines**.

### B.Sc. Computer & Information Science (Bioinformatics) — Assiut University, Egypt
**Sep 2019 – Jul 2023** | GPA: 3.53 / 4.00

- Graduation Project: [**Vitalism Solution**](https://vitalismsolution.github.io/) — contactless vital-sign estimation via rPPG. **Grade A+**; **Semi-Finalist, Microsoft Imagine Cup 2023**.

## Publications

- **Mahmoud Alyosify**, Mirna Imbabi, Eman Elkhamisi. *Beyond Truncation: When Can LLMs Safely Omit Generated Text?* Accepted at ACLing 2026 (8th International Conference on AI in Computational Linguistics), Procedia Computer Science (Elsevier). Preprint: [arXiv:2611.08975](https://arxiv.org/abs/2611.08975) (cs.CL), November 2026.
- **Mahmoud Alyosify**, Mirna Imbabi, Natalie Nashed, Hazem M. Abbas. *Where Do Scarce Labels Belong? Evaluating Contrastive Pretraining under Equal Compute and Realistic Label Budgets.* Submitted to *Neural Networks*. Preprint: [arXiv:2612.02929](https://arxiv.org/abs/2612.02929) (cs.CV, cs.LG), December 2026.
- **Mahmoud Alyosify**. *BA: Right Words, Wrong Dialect. Standard Metrics Pick the Wrong Model for Egyptian Arabic Voice Cloning.* Submitted to VarDial 2027. Preprint: [arXiv:2612.01343](https://arxiv.org/abs/2612.01343) (cs.SD, cs.CL, eess.AS), December 2026.
- **Mahmoud Alyosify**, Mirna Imbabi, Eman Elkhamisi, Rahatara Ferdousi. *Say Less, Mean Better: Training-Free Verbosity Control for Language Models.* arXiv preprint [arXiv:2611.04107](https://arxiv.org/abs/2611.04107) (cs.CL), November 2026.

## Technical Skills

| Category | Skills |
|----------|--------|
| **AI & LLM Systems** | Large Language Models, Fine-Tuning (LoRA, QLoRA, PEFT), RAG, Transformers, Hugging Face, LangChain, Multi-Agent Systems, Agentic Workflows, Prompt Engineering, Custom Decoding, Knowledge Graphs |
| **ML & Deep Learning** | PyTorch, TensorFlow, Scikit-learn, XGBoost, LightGBM, CNNs, Computer Vision, NLP, Self-Supervised & Contrastive Learning, Reinforcement Learning (PPO, DQN), Optuna, SHAP |
| **Data & MLOps** | Pandas, NumPy, PySpark, ETL Pipelines, Feature Engineering, AWS, Docker, CI/CD, ONNX, FastAPI, Streamlit, FAISS, ChromaDB, MySQL, MongoDB, Git/GitHub, Linux |
| **Evaluation & Research** | Benchmarking (MT-Bench, AlpacaEval, Arena-Hard-Auto), BERTScore, ROUGE, LLM-as-Judge, Statistical Testing, Ablation Studies, Reproducible Experiment Design |
| **Programming** | Python, C++, C, C#, Go, JavaScript, SQL, MATLAB, Bash |

## Professional Experience

### Machine Learning Instructor — National Telecommunication Institute (NTI)
**Jul 2025 – Sep 2025** | Cairo, Egypt

- Delivered a **90-hour** hands-on ML program for engineering and CS students covering supervised learning, PCA, and neural networks, with practical lab sessions throughout.

### AI in Cybersecurity Intern — e& Egypt (via NTI, On-the-Job Training)
**Jun 2025 – Jul 2025** | Cairo, Egypt

- Applied AI-driven security tooling across threat intelligence, digital forensics, and enterprise security analysis.

### Systems Engineer (Military Service) — National Company for Roads Building & Development
**Feb 2024 – Mar 2025** | Cairo, Egypt

- Supported backend systems for national toll infrastructure serving **50%+ of Egyptian vehicles** across **70%+ of national roads**.
- Co-developed an internal data-management and reporting desktop application in **C#, .NET, Entity Framework, SQL Server,** and **Crystal Reports**.

### Online Instructor — AI, Algorithms & Data Science — Udemy & YouTube
**2020 – Present** | Remote

- Built and taught Arabic-language technical curricula reaching **10,000+ learners** and **700K+ YouTube views**.

## Selected Research & Engineering Projects

### BA — Personalised Voice Generation in Egyptian Arabic, English & French (in development)
**Python · Text-to-Speech · VoxCPM2 · Whisper · AudioSeal · Gradio (ZeroGPU)** | Nov 2026 – Present
[Model](https://huggingface.co/mahmoudalyosify/BA) · [Demo Space](https://huggingface.co/spaces/mahmoudalyosify/BA)

- Speaks any text in the user's own voice from a **10–15 s recording**, built around **voice ownership and consent**: generation is blocked until the user confirms the voice is theirs, and every output carries an inaudible **AudioSeal watermark** (detected in **60/60** files, even after 64 kbit/s MP3).
- Chose **VoxCPM2** (weights unchanged) in a **bake-off of eight voice-cloning systems** on Egyptian Arabic, then built the engine around it: reference cleaning, **Whisper** transcription, Egyptian/English/French text normalisation (numbers, prices, loanwords), per-chunk checks with regeneration, loudness normalisation.
- On held-out Egyptian sentences: character error rate **0.069 → 0.030**, share labelled Egyptian **0.82 → 0.89**, **no failed output** (automatic metrics; native-listener review still to come).

### MinimalLM: Verbosity-Aware Decoding for Token-Efficient Language Model Inference
**MSc Thesis, Queen's University · Supervisor: Dr. Rahatara Ferdousi · Industry mentor: Deloitte's AI team** | Jun – Oct 2026
[GitHub](https://github.com/MahmoudAlyosify/minimal-lm)

- Fewer generated tokens are a real saving only when the answer is still complete. **MinimalLM gives both, without training**: a guardrail instruction, an entropy-gated stop-token **LogitsProcessor**, a completeness gate and a final check make unchanged **Mistral-7B, Llama-3.1-8B and Qwen2.5-3B** generate **47.6% fewer tokens** and answer **19–68% faster** on 330 questions (MT-Bench, AlpacaEval, Arena-Hard-Auto), with **no answer cut off**.
- LLM-judge score **8.04/10** against 8.42 for the unmodified models (cutting the original answers to the same length: 6.46); **45.6%** fewer tokens in six other languages. The stop-token boost alone saves 32.6% but cuts off **59.3%** of answers, so the guardrails make the saving usable.
- Cost: shorter answers more often leave out part of a broad question. The evaluation is internal; no independent human study.

### HORUS Sentinel — Autonomous Multi-Agent OSINT & Threat-Intelligence Platform
**Python · Multi-Agent Systems · Fine-Tuned LLM · Knowledge Graphs · Self-Hosted Inference** | May 2026 – July 2026
[GitHub](https://github.com/MahmoudAlyosify/horus-sentinel)

- Architected an autonomous intelligence analyst in which a **swarm of specialised passive agents** continuously collects open-source intelligence and correlates every finding into a **living Intelligence Knowledge Graph**.
- A **self-hosted, fine-tuned language model** reasons over the graph to deliver **prioritised, evidence-backed intelligence reports**, compressing hours of manual analyst work into minutes.

### RL-Cloud-Autoscaler — Autonomous Cloud Resource Provisioning via Deep Reinforcement Learning
**Python · PPO · DQN · Gymnasium · Cloud Cost Optimisation** | May 2026 – Jun 2026
[GitHub](https://github.com/MahmoudAlyosify/RL-Cloud-Autoscaler)

- Built a **custom Gymnasium environment** simulating cloud workload dynamics and trained **PPO** and **DQN** agents to make autonomous provisioning decisions in real time.
- Optimised the **cost–latency trade-off** under fluctuating demand, benchmarking both algorithms against static and reactive threshold-based autoscaling baselines.

### SimCLR-Vision-SSL — Self-Supervised Contrastive Representation Learning
**PyTorch · SimCLR · SupCon · ONNX · FAISS** | Apr 2026 – Jun 2026
[GitHub](https://github.com/MahmoudAlyosify/SimCLR-Vision-SSL)

- Built a self-supervised vision pipeline with a **42-experiment augmentation sweep**, a semi-supervised **SupCon** extension and deployment-ready **ONNX/FAISS** retrieval, reaching **84.30% top-1 accuracy** on classification and image-retrieval evaluation.

### Horus-OSINT — Cloud-Based Threat-Intelligence Assistant
**Python · Meta-Llama-3-8B · Fine-Tuning · AWS** | Mar 2026 – Apr 2026
[GitHub](https://github.com/MahmoudAlyosify/Horus-OSINT)

- Fine-tuned **Meta-Llama-3-8B** on **159,826** GTD/GDELT records and deployed it on **AWS** as an interactive assistant for querying global event and terrorism intelligence.

### Additional Projects

- **[Automated Multimodal Agent](https://github.com/MahmoudAlyosify/Automated-Multimodal-Agent-PDF-to-Narrated-PowerPoint)** — autonomous agentic workflow converting PDFs into narrated PowerPoint decks by coordinating content extraction, slide generation and audio narration end to end.
- **[SCRAP](https://github.com/MahmoudAlyosify/SCRAP-Satellite-Collision-Risk-Assessment-and-Prediction)** — supervised ML pipeline predicting satellite collision risk from conjunction data available **48+ hours** before closest approach.
- **[Human vs. Agentic Pull Requests](https://github.com/MahmoudAlyosify/Analyzing-Review-Effort-in-Human-vs.-Agentic-Pull-Requests)** — reproducible GitHub-mining pipeline comparing code-review effort on agent-generated versus human-authored pull requests.
- **[AudioShield](https://github.com/MahmoudAlyosify/AudioShield)** — CNN-based deepfake audio detection served through a Streamlit application.
- Also: Vitalism Solution (rPPG) · Diabetes Onset Prediction · ATM Transaction Analysis · E-Commerce Web App · Mini-FAT File System.

## Certifications

| Certification | Issuer |
|---------------|--------|
| **Professional certifications** | |
| [AWS Certified Cloud Practitioner](https://cp.certmetrics.com/amazon/en/public/verify/credential/5a3adcfa56824d2d99888e036cc2e657) (Nov 2026 – Nov 2029) | Amazon Web Services |
| [IBM AI Developer Professional Certificate](https://www.credly.com/badges/3a5caec0-71d8-4da4-bfbe-1ec17a073899) (10 courses, Oct 2026) | IBM / Coursera |
| [Fortinet Certified Associate in Cybersecurity](https://training.fortinet.com/admin/tool/certificate/index.php?code=5452474953MS) (Apr 2025 – Apr 2027) | Fortinet |
| **Courses and training** | |
| Deep Learning Specialization | DeepLearning.AI |
| AWS Academy — ML Foundations, ML for NLP, Data Engineering | Amazon |
| Machine Learning Specialization | DeepLearning.AI |
| HCIP — AI | Huawei |
| Microsoft Certified: Data Analyst Associate | Microsoft |
| AI in Cybersecurity (420 hrs) | NTI |
| ML Internship (200 hrs) | ITIDA / Egypt Makes Electronics |
| Generative AI & Prompt Engineering | IBM / Coursera |
| Full Stack Diploma — .NET & Angular | Route Academy |

## Achievements & Awards

- **1st Place** — Smart Cities Hackathon 2022 (reported by [El Balad](https://www.elbalad.news/5218702), [Dar Al Maaref](https://daralmaref.com/News/1006626.aspx) and [El Balad](https://www.elbalad.news/5237635))
- **Semi-Finalist** — Microsoft Imagine Cup 2023
- **Ideal Student Award** — Assiut University, 2022–2023
- **1st Place** — Science & Technology Content Competition

## Leadership & Languages

- **Secretary**, Higher Scientific & Technological Committee, Student Union, Assiut University
- **Ambassador**, Information Technology Institute (ITI), Assiut
- **Volunteer Team Leader**, USAID University Center for Career Development

### Languages
- **Arabic:** Native
- **English:** Professional Working Proficiency
