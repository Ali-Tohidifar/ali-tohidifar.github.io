# Ali TohidiFar: profile data

Single organized record of everything shown on the site, with where each item came from.
Edit here first, then mirror the change in `index.html`.

Sources used (November 2026): the LaTeX CV and dated CV PDFs in the private `CV` repo, the
July 2026 role-specific CVs, the LinkedIn profile export, the research summary PDF, public
GitHub READMEs, and Crossref for DOIs.

## Identity

| Field | Value |
|---|---|
| Name | Ali TohidiFar (published as "Ali Tohidifar") |
| Role | Computer Vision Engineer, Plan0 (full time); PhD, University of Toronto (defended 2026) |
| Lab | Construction Vision Lab, Civil & Mineral Engineering, University of Toronto |
| Advisor | Prof. Daeho Kim |
| Location | Toronto, Canada |
| Email (public) | ali.tohidifar@mail.utoronto.ca |
| GitHub | https://github.com/Ali-Tohidifar |
| Google Scholar | https://scholar.google.com/citations?user=xv31d8wAAAAJ&hl=en |
| LinkedIn | https://www.linkedin.com/in/ali-tohidifar |
| Languages | English, Persian, Azeri |

Deliberately left off the site: phone number, personal Gmail, home address, company
valuation and funding figures, internal dataset sizes.

## Research interests

Synthetic data generation, active learning, domain adaptation, sim-to-real transfer,
inverse graphics, physics-based scene simulation, generative models for realism.

## Research series: "Make it till you fake it"

Thesis: *Make It Till You Fake It: Synthetic data, targeted adaptation, and self-improving Visual AI for construction.*
Core idea: a failure is not an error, it is a specification. Numbers below are from the defense presentation (v7).

| Part | Name | Question | Key results | Paper | Code |
|---|---|---|---|---|---|
| I | BlendCon (random) | Can synthetic data alone match real? | 20K synthetic images, no real image: 71% AP, level with the 20K real model; largest real model 4 points ahead. Synthetic wins past IoU 0.85. 47 site scans (~648,000 m²), 555 avatar and mo-cap combinations, six label modalities. 985,660 images on 260 VMs in two days. | AiC 167 (2024) 105696 | Ali-Tohidifar/BlendCon |
| II | SDAL (targeted) | Can failures steer generation? | Target AP 31.42 → 44.56 after seven cycles (+13.14; random synthetic +3.25). Beats target-only fine-tuning (42.10), SSDA-YOLO and Adaptive Teacher. 663-image labelled probe, 250 worst frames per cycle, none in training. ~$147 GPU vs ~$10,500 annotation. | AiC 190 (2026) 107119 | Ali-Tohidifar/SDAL |
| III | IG-SDAL (reconstructive) | Can reconstruction replace the database? | Active Toronto site, two LiDAR-scanned zones, ten nights: AP0.5 68.7 → 89.5 with zero labels. Active learning with 200 labels: 89.0; supervised ceiling 92.2. Day 10 after site change: frozen 56.9, IG-SDAL 75.0. ~15% of reconstructions fail under heavy occlusion. | Under review | Ali-Tohidifar/IG-SDAL |

## Publications

### Journal
1. Tohidifar, A., Davari, S., Kim, D., Ahn, S. (2026). Make it till you fake it III: Self-evolving construction vision through failure-driven synthetic training. Under review.
2. Tohidifar, A., Kim, D. (2026). Make it till you fake it II: Synthetic deep active learning for construction domain adaptation. *Automation in Construction*, 190, 107119. https://doi.org/10.1016/j.autcon.2026.107119
3. Davari, S., Kim, D., Tohidifar, A. (2025). ControlNet-based domain adaptation for synthetic construction images via graphical simulation and generative AI. *Automation in Construction*, 180, 106562. https://doi.org/10.1016/j.autcon.2025.106562
4. Tohidifar, A., Kim, D., Lee, S. (2024). Make it till you fake it: Construction-centric computational framework for simultaneous image synthetization and multimodal labeling. *Automation in Construction*, 167, 105696. https://doi.org/10.1016/j.autcon.2024.105696
5. Mousavi, M., Tohidifar, A., Alvanchi, A. (2022). Seismic damage prediction for non-structural building systems: A method based on BIM and machine learning. *Automation in Construction*, 104288. https://doi.org/10.1016/j.autcon.2022.104288
6. Tohidifar, A., Mousavi, M., Alvanchi, A. (2021). A hybrid BIM and BN-based model to improve the resiliency of hospitals' utility systems in disasters. *International Journal of Disaster Risk Reduction*, 57, 102176. https://doi.org/10.1016/j.ijdrr.2021.102176
7. Alvanchi, A., Tohidifar, A., Mousavi, M., Azad, R., Rokooei, S. (2021). A critical study of the existing issues in manufacturing maintenance systems: Can BIM fill the gap? *Computers in Industry*, 131, 103484. https://doi.org/10.1016/j.compind.2021.103484

### Conference
8. Tohidifar, A., Kim, D. (2024). An active learning pipeline powered by image synthetization and retrieval techniques: A novel training approach for construction-centric DNNs. ASCE International Conference on Computing in Civil Engineering, pp. 532–538. https://doi.org/10.1061/9780784486115.056
9. Davari, S., Tohidifar, A., Kim, D. (2024). A step from virtual to reality: Investigating the potential of a diffusion-based pipeline for enhancing the realism in synthetic construction imagery. 41st ISARC, Lille, France. https://doi.org/10.22260/ISARC2024/0089
10. Tohidifar, A., Saffari, S. F., Kim, D. (2022). Fake it till you make it: Training deep neural networks for worker detection using synthetic data. 29th EG-ICE International Workshop on Intelligent Computing in Engineering, Aarhus, Denmark. https://doi.org/10.7146/aul.455.c229
11. Alvanchi, A., Azad, R., Mousavi, M., Tohidifar, A. (2020). Investigation of BIM capabilities in facility management in Iran (in Persian). 2nd International Conference on Building Information Modeling, Tehran. https://civilica.com/doc/883954/

## Experience

- **Computer Vision Engineer, Plan0** (2024–now, Toronto). End-to-end ML pipeline on GCP; polygon-based segmentation and multi-modal detection for architectural drawings; containerised model services; LLM-based document extraction; cross-view association and 3D reconstruction; workflow reduced from months to hours.
- **Research Assistant, University of Toronto** (2021–2026). BlendCon, SDAL, Decomposer retrieval, IG-SDAL, ControlNet fine-tuning for realism.
- **Teaching Assistant, University of Toronto** (2022–2024). APS360, CSC384, APS106, APS1001, CIV580, CIV280.
- **MSc Researcher, Sharif University of Technology** (2018–2021, Tehran). ML tools on building information models; BIM for maintenance and hospital resilience.

## Education

- PhD, Deep Learning-based Computer Vision, University of Toronto, 2021–2026
- MSc, Construction Engineering & Management, Sharif University of Technology, 2018–2021
- BSc, Civil & Environmental Engineering, University of Tabriz, 2014–2018
- Coursework: Machine Learning (Stanford, 2021); Deep Learning (DeepLearning.AI, 2022); GANs and How Diffusion Models Work (DeepLearning.AI, 2023)

## Awards

- Wallberg Research Fellowship, University of Toronto (2023)
- 3rd place, CIC Student Competition, University of Alberta (2022)
- Member, Iran's National Elite Foundation
- 7th rank, Iran's Civil Engineering Scientific Olympiad
- 6th place, national MSc university entrance exam

## Skills

- Research: synthetic data, active learning, domain adaptation, sim-to-real, inverse graphics, 3D scene simulation
- Deep learning: PyTorch, CNNs, Transformers, diffusion models, GANs, LoRA, HuggingFace
- Vision: YOLO, Detectron2, SAM, BoundaryFormer, RTMPose, ControlNet, ECON, 3D Gaussian splatting
- ML systems: Python, FastAPI, Docker, CI/CD, W&B, SQL, multi-GPU training, GCP, AWS, Azure
- LLMs: fine-tuning, extraction pipelines, RAG, agentic workflows
- Simulation: Blender, 3D scene composition, Labelbox

## Open-source projects

| Project | Repo | Summary |
|---|---|---|
| GroundedSight | open-vocab-vlm-perception | Open-vocabulary detection + SAM 2 + ByteTrack + Qwen2.5-VL, with calibration and a FastAPI service |
| Agentic LLM mini-course | agentic-llm-prep | Modules and dependency-free exercises on agents, MCP, RAG, evaluation, reliability |
| PyTorch from scratch | pytorch-research-engineer-prep | From-scratch exercises, reference architectures, timed drills |
| AI grading assistant | Agentic-assitant | Chrome MV3 side panel that grades the visible page with Gemini |

## Images

| File | Origin |
|---|---|
| `assets/img/ali-tohidifar.jpg` | Profile picture (supplied 30 Nov 2026) |
| `assets/img/research/blendcon-*` | BlendCon pipeline, samples, AP and IoU charts, rendered clip (paper figures and defense deck) |
| `assets/img/research/sdal-*` | SDAL framework, domain-gap PCA, training curves, comparison table (defense deck) |
| `assets/img/research/ig-sdal-*` | IG-SDAL pipeline, segmentation, avatar clip, site scans, gain, resilience, ablation (defense deck) |

Held back from the site: deck figures that show identifiable workers on the real test site
(the failure-case decomposition grid, before/after detections, the oracle walkthrough video).

## Open questions for Ali

- Preferred name spelling on the site: "TohidiFar" (CV, LinkedIn) or "Tohidifar" (papers, GitHub)?
- Job title at Plan0: the CVs use Computer Vision Engineer, ML Engineer and Applied ML Scientist.
- A downloadable CV PDF is not published yet, because every existing PDF includes a phone number.
- Paper figures are reused from the published articles; check the journal's reuse terms.
