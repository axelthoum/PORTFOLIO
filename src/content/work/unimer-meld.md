---
title: "UniMER-MELD: emotion recognition in dialogue"
shortTitle: UniMER-MELD
category: Research reproduction
meta: Reproduction of an EMNLP 2026 paper
year: "2026"
summary: Reproduction of an EMNLP 2026 paper with LoRA fine-tuning of Gemma-3-270M for emotion recognition in conversation.
metric:
  value: 9.3 → 44.7
  label: macro-F1 on the full MELD dataset
cover:
  from: "#2563eb"
  to: "#0e7490"
order: 3
context: >-
  Emotion recognition in conversation means predicting the emotion behind each
  line of a dialogue. I reproduced an EMNLP 2026 paper on this task, using the
  MELD dataset.
built:
  - title: Parameter-efficient fine-tuning
    detail: LoRA on Gemma-3-270M, training only 0.27% of the model's parameters.
  - title: Baseline and full-data runs
    detail: Compared the baseline with training on the full MELD dataset, measured with macro-F1.
result: >-
  Macro-F1 rose from 9.3 (baseline) to 44.7 on the full MELD dataset. The main
  finding: the amount of training data is the real lever.
scores:
  caption: Macro-F1 (out of 100)
  max: 100
  rows:
    - { label: Baseline, value: 9.3 }
    - { label: Full MELD dataset, value: 44.7 }
  note: "+35.4 points over the baseline."
stack:
  - Python
  - PyTorch
  - Hugging Face
  - PEFT / LoRA
links:
  - label: GitHub
    href: https://github.com/axelthoum/UniMER-MELD
---
