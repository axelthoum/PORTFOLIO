---
title: End-to-end DevOps project
shortTitle: DevOps pipeline
category: Engineering project
meta: ECE Paris · Spring 2026
year: "2026"
summary: A Node.js and Redis API taken from tests to Kubernetes, with CI/CD, infrastructure as code and containers.
metric:
  value: Commit → K8s
  label: tested, containerised and deployed with 2 replicas
cover:
  from: "#ea580c"
  to: "#9a3412"
order: 4
context: >-
  An engineering project covering the full path of a small web service, from
  code and tests to automated deployment.
built:
  - title: API and tests
    detail: A Node.js API backed by Redis, covered by 9 tests.
  - title: CI/CD
    detail: GitHub Actions pipeline.
  - title: Infrastructure as code
    detail: Provisioning with Vagrant and Ansible.
  - title: Containers and orchestration
    detail: Docker image deployed on Kubernetes with 2 replicas.
result: >-
  A working pipeline from commit to a Kubernetes deployment, with tests,
  provisioning and orchestration all defined as code.
stack:
  - Node.js
  - Redis
  - GitHub Actions
  - Vagrant
  - Ansible
  - Docker
  - Kubernetes
diagram: devops-pipeline
links:
  - label: GitHub
    href: https://github.com/axelthoum/DevOps_project_ece_spring_2026
---
