---
title: Internal survey platform with a three-level AI layer
shortTitle: Internal survey platform
category: Client work
meta: "AI Partners · Client: an international food group"
year: "2026"
summary: An annual internal survey platform designed and shipped end to end for an international food group, with AI for translation, anonymisation and admin support.
metric:
  value: 4–12 weeks
  label: of work saved for the client on the campaign
cover:
  from: "#0f766e"
  to: "#134e4a"
order: 1
context: >-
  An international food group runs an annual internal survey of its employees.
  As both consultant and engineer at AI Partners, I designed and delivered the
  platform for this campaign end to end, from the client's needs to production.
built:
  - title: Multilingual survey for 774 employees
    detail: One platform in 5 languages, with live participation tracking.
  - title: Anonymised results and comments
    detail: Results and free-text comments are published without identifying anyone.
  - title: "AI level 1: translation"
    detail: Translation with Gemini, hosted in Europe.
  - title: "AI level 2: name detection and masking"
    detail: Names are detected and masked before anything is published.
  - title: "AI level 3: admin assistant"
    detail: An assistant for the administrators, built on Mistral.
  - title: Automated reporting and follow-up
    detail: PowerPoint reports generated in Python, and tracking of the resulting action plans.
  - title: Production deployment
    detail: Google Cloud Run (Paris region), GitLab CI/CD, emails through Scaleway, sign-in with Microsoft Entra ID.
result: >-
  The platform saved the client 4 to 12 weeks of work on the survey campaign.
stack:
  - Python
  - Gemini
  - Mistral
  - Google Cloud Run
  - GitLab CI/CD
  - Scaleway
  - Microsoft Entra ID
note: The code belongs to the client and is confidential, so there is no public repository. The diagram below shows the architecture at a high level.
diagram: survey-platform
---
