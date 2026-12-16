---
title: "SWAP: measuring gender bias in AI career guidance"
shortTitle: SWAP
category: Competition · 2nd of 150 participants
meta: Capgemini Positive Futures Challenge 2026 · with Rayan Malki
year: "2026"
summary: A testing pipeline that asks six LLMs the same career question, changing only the first name, to measure gender bias in their advice.
metric:
  value: 40% vs 26%
  label: tech careers suggested to "Lucas" vs "Léa"
cover:
  from: "#7c3aed"
  to: "#db2777"
order: 2
context: >-
  Students now ask AI assistants for career advice. With Rayan Malki,
  I set out to measure whether that advice changes with the student's gender.
  The project took 2nd place out of 150 participants in the Capgemini Positive Futures
  Challenge 2026.
built:
  - title: Controlled test design
    detail: The same career-guidance question is asked to 6 LLMs; only the first name changes (Léa or Lucas).
  - title: Automated testing pipeline
    detail: Up to 2,000 prompts per campaign through the OpenRouter API.
  - title: LLM-based classification
    detail: Each suggested career is classified by an LLM so answers can be compared at scale.
  - title: Statistical analysis
    detail: 95% bootstrap confidence intervals and Fisher's exact tests, explored in a Streamlit dashboard.
  - title: Public web app
    detail: Built with Next.js and TypeScript and deployed on Vercel.
result: >-
  In the campaign of 19 November 2026 (4 AI models), 40% of the careers
  suggested to "Lucas" were in tech, against 26% for "Léa".
stack:
  - Python
  - OpenRouter
  - SQLite
  - Streamlit
  - Next.js
  - TypeScript
  - Vercel
video:
  src: /media/swap-walkthrough.mp4
  poster: /media/swap-walkthrough-poster.webp
  title: "SWAP app walkthrough: a high-school student builds her profile and gets career suggestions"
  caption: Walkthrough of the SWAP app (in French, with subtitles). Voiceover generated with ElevenLabs.
links:
  - label: Live demo
    href: https://swap-orientation.vercel.app
  - label: GitHub
    href: https://github.com/axelthoum/SWAP
---
