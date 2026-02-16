# CI/CD STRATEGY & PIPELINE DOCUMENTATION

This document outlines the automated pipeline for the EnergyPulse SaaS platform.

## 1. PIPELINE OVERVIEW

The EnergyPulse CI/CD is split into two primary workflows:

1.  **CI (The Shield)**: Validates every commit before it hits `main`.
2.  **CD (The Spear)**: Automates the deployment of hardened infrastructure to the target environment.

---

## 2. CI WORKFLOW: [.github/workflows/ci.yml](../.github/workflows/ci.yml)

_Triggered on: Pull Requests & Push to main/develop_

| Stage              | Activity                    | Goal                                                    |
| :----------------- | :-------------------------- | :------------------------------------------------------ |
| **Security Audit** | `scripts/check-security.py` | Stop commits with plaintext secrets or open ports.      |
| **Gitleaks**       | Secret Scanning             | Deep scan of commit history for leaked API keys/tokens. |
| **Backend Test**   | `npm run build`             | Validate TypeScript, Prisma schema, and dependencies.   |
| **Docker Lint**    | `docker-compose config`     | Ensure YAML syntax is valid and registry-ready.         |

---

## 3. CD WORKFLOW: [.github/workflows/cd.yml](../.github/workflows/cd.yml)

_Triggered on: Push to main / Version Tags_

| Stage                | Activity             | Goal                                                          |
| :------------------- | :------------------- | :------------------------------------------------------------ |
| **Build & Push**     | GHCR Login           | Package services as Docker images and push to registry.       |
| **Production Ready** | Secret Verification  | Ensure all required ENV vars are present in GitHub Secrets.   |
| **Remote Deploy**    | SSH + Docker Compose | Atomic rollout of the new configuration on the production VM. |

---

## 4. REQUIRED GITHUB SECRETS

To enable the CD pipeline, the following secrets must be added to `Settings > Secrets and variables > Actions`:

| Secret Name              | Description                   | Example                           |
| :----------------------- | :---------------------------- | :-------------------------------- |
| `PROD_HOST`              | Production Server IP/Hostname | `pulse-prod.domain.com`           |
| `PROD_USER`              | SSH Username                  | `deploy-agent`                    |
| `PROD_SSH_KEY`           | Private SSH Key               | `-----BEGIN RSA PRIVATE KEY-----` |
| `PROD_POSTGRES_PASSWORD` | Secure Production DB Pass     | `********`                        |
| `PROD_GF_ADMIN_PASSWORD` | Secure Grafana Pass           | `********`                        |

---

## 5. BEST PRACTICES & FAILING FAST

- **Pull Request Required**: Branch protection should be set to require "Shield CI" success before merging to `main`.
- **Atomic Rollbacks**: The `docker-compose up -d --force-recreate` command ensures that if the new version fails health checks, the previous container can be quickly restored.
- **Image Pruning**: The pipeline automatically cleans up old Docker images to prevent disk exhaustion on the host.
