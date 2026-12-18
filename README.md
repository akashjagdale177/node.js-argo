# Node.js GitOps CI/CD

A Node.js dashboard demonstrating a GitHub Actions CI pipeline and Argo CD GitOps delivery to Kubernetes.

## Technology flow

GitHub → GitHub Actions (test) → Docker build → Docker Hub → update `k8s/deployment.yaml` → Argo CD sync → Kubernetes.

## Local run

```bash
npm install
npm test
npm start
```

Open http://localhost:3000 and http://localhost:3000/health.

## Required GitHub Actions secrets

- `DOCKERHUB_USERNAME`: Docker Hub username.
- `DOCKERHUB_TOKEN`: Docker Hub access token (not your Docker Hub password).

## Before deployment

1. Replace `YOUR_GITHUB_USERNAME` in `argocd/application.yaml`.
2. Confirm the Docker Hub username in the initial image reference in `k8s/deployment.yaml`.
3. Push the project to the `main` branch.
4. Apply `argocd/application.yaml` to the cluster after Argo CD is installed.

The dashboard displays the configured toolchain and actual Node.js process health/runtime data. It does not pretend to report live GitHub Actions or Kubernetes metrics.
