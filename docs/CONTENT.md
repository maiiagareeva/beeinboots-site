# CONTENT: facts and copy

**Copy source of truth:** the text inside `docs/design-reference/*.dc.html`. Copy it verbatim, including punctuation, en dashes, "→" and Cyrillic.

This file is a fact sheet for checking that copy and for building metadata. If this file and a design file disagree, **the design file wins**; flag the difference to the owner.

## Identity
- Name: **Maiia Gareeva** (handle **beeinboots**; logo = her own drawing: Майя → Пчёлка Майя, plus boots)
- Junior, University of Minnesota Twin Cities. B.S. Data Science and B.S. Statistical Science, expected May 2028 (CV: 2024 to May 2028). GPA 3.87.
- Home tagline: "Data science and statistics student. I work with data for robot-assisted stroke treatment."
- Grew up in Ufa and Moscow, lived in Turkey, studies in Minneapolis. This appears on the home abstract only. Do not highlight it elsewhere.

## Contact (public, owner-approved)
- maiiagareeva@gmail.com
- +1 (952) 219-5728 · +7 (926) 718-46-18
- github.com/maiiagareeva · linkedin.com/in/maiia-gareeva · Instagram [@pmaygar] (the brackets mean "confirm before publishing")
- Home contact line: "Research positions, internships, collaborations: eager to be involved"

## Research
**Kowalewski Lab, Minnesota Robotics Institute: undergraduate researcher, since Oct 2026.** Robot-assisted mechanical thrombectomy.
- Python pipelines turn CT angiograms (TopBrain 2025, TopCoW 2024) into vessel trees: centerlines, radii, ICA→MCA routes.
- Grew the lab's simulator from **1 to 25** patient anatomies.
- Currently designing (not finished) a JSON ground-truth format for RL training of catheter navigation, with a schema that also connects the lab's surgical twin apps.
- Paper: E. Foley, A. Reischer, **M. Gareeva**, D. F. Keefe, T. M. Kowalewski. "Predicting robotic catheter navigation success in silico for automated mechanical thrombectomy." *Design of Medical Devices Conference (DMD)*, 2027. **Submitted.**

**GopherEye: Agricultural Robotics Lab (Prof. Ce Yang), Sep 2025 – May 2026.**
- Authors: **M. Gareeva**, C. Shen, N. Padilla, C. Yang.
- BLIP-2 Q-Former + LoRA-tuned Qwen3-1.7B. 4 classes; splits 5840/730/730; 730 test images: **85.3% accuracy, macro F1 0.861**, ROUGE-1 0.49. Writes a short report of the visual evidence.
- Main error: Downy Mildew predicted as Healthy.
- Poster, UROP Spring Symposium, University of Minnesota, 2026; lightning talk, CPPG 2026 Symposium. Related: NSF I-Corps; MSI compute.

**Submission history** (home, section 02):
- [v1] 2025-09 — 2026-05 research analyst, Agricultural Robotics Lab: GopherEye
- [v2] 2026-04 O1 Summit hackathon, healthcare: 3rd / 50+
- [v3] 2026-06 — 2026-08 WeatherRAG, summer project
- [v4] 2026-10 — now Kowalewski Lab, thrombectomy — **current**

**Other (CV page):**
- WeatherRAG (Jun–Aug 2026; RAG validation and groundedness checker; consistency 1.0→3.7/5)
- AI-LEAF (Fall 2025)
- Peer tutor, Tutoring & Academic Success Center, since Aug 2026
- Global Excellence Scholarship; Jawaid and Helen Elahi Scholarship

## Skills and languages
- Methods: statistical modeling, regression, ML evaluation, vision-language models, LoRA fine-tuning
- Tools: python, pytorch, hugging face, r, sql, aws bedrock, git (CV adds Java, C++, Jupyter, Figma, GEE, ArcGIS Pro)
- Languages: Russian (native), English (fluent), German (learning)

## Interests (home, section 04)
Street photography · Trails (hiking, skiing, snowboarding, skating, rafting) · Music: Russian rock and metal. [your bands]

## Photo site
- Hero: Pictured Rocks National Lakeshore, 2025 (three red kayaks on Lake Superior).
- Intro: "Strangers, streets and the light between them."
- Series:
  - **PouringRain**: Moscow; photo 01 at [Moscow, Leninsky Pr.], [08/08/2026]
  - **Superior Hiking Trail**: Duluth
  - **Jake Cook's Park**: Minneapolis
- About ("Hi, I'm Maiia."): copy verbatim from `09-about.dc.html`. Camera: Sony α7 III, Tamron 28–75mm.

## Image alt text and captions
Use the `alt` attributes and the `z(...)` captions in the design files. Examples:
- "Portrait of Maiia Gareeva" / "Maiia Gareeva, 2026."
- "Three axial CT angiography slices with labeled vessel cross-sections"
- "GopherEye poster, UROP Spring Symposium 2026."
- "Pictured Rocks National Lakeshore, 2025."
