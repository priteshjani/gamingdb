# Deployment Guide: Databases of Gaming Demo on Google Cloud Platform

This document outlines the steps to deploy the "Databases of Gaming" Next.js demo application and its underlying databases to Google Cloud Platform (GCP).

## Prerequisites
1.  **Google Cloud Project:** An active GCP project with billing enabled.
2.  **Google Cloud CLI (`gcloud`):** Installed and authenticated locally (`gcloud auth login`).
3.  **Docker:** Installed for building the container image.
4.  **APIs Enabled:** Ensure the following APIs are enabled in your GCP project:
    *   Cloud Run API (`run.googleapis.com`)
    *   Artifact Registry API (`artifactregistry.googleapis.com`)
    *   Cloud Spanner API (`spanner.googleapis.com`)
    *   AlloyDB API (`alloydb.googleapis.com`)
    *   Vertex AI API (`aiplatform.googleapis.com`) (if integrating real Google AI calls)

---

## Part 1: Database Provisioning

### 1.1 Cloud Spanner (Global Leaderboard & Match History)
Cloud Spanner is ideal for high-throughput, globally consistent game state and leaderboards.

1.  **Create an Instance:**
    ```bash
    gcloud spanner instances create gaming-spanner-demo \
      --config=regional-us-central1 \
      --description="Gaming Demo Spanner Instance" \
      --nodes=1
    ```
2.  **Create a Database:**
    ```bash
    gcloud spanner databases create gaming-db \
      --instance=gaming-spanner-demo
    ```
3.  **Apply Schema:** Apply the `db/schema.sql` (Spanner specific parts) using the Google Cloud Console or the `gcloud spanner databases execute-sql` command.

### 1.2 AlloyDB for PostgreSQL (Player Profiles & AI NPCs)
AlloyDB is used for complex transactional workloads and, crucially, for `pgvector` to enable AI-native NPC interactions.

1.  **Create a Cluster:**
    ```bash
    gcloud alloydb clusters create gaming-alloydb-cluster \
      --password="YOUR_STRONG_PASSWORD" \
      --network="default" \
      --region=us-central1
    ```
2.  **Create a Primary Instance:**
    ```bash
    gcloud alloydb instances create gaming-alloydb-primary \
      --cluster=gaming-alloydb-cluster \
      --region=us-central1 \
      --instance-type=PRIMARY \
      --cpu-count=2
    ```
3.  **Enable pgvector:** Connect to your AlloyDB instance (e.g., using `psql` via a Compute Engine VM in the same VPC) and run:
    ```sql
    CREATE EXTENSION IF NOT EXISTS vector;
    ```
4.  **Apply Schema:** Execute the remaining parts of `db/schema.sql` to create the `players` and `npc_interactions` tables.

---

## Part 2: Frontend Deployment (Next.js to Cloud Run)

We will package the Next.js application into a Docker container and deploy it to Cloud Run for serverless, highly scalable execution.

### 2.1 Update Environment Variables
In your Next.js project root (`demo-gaming-site`), create a `.env.production` file (or set these directly in Cloud Run later):
```env
# Database Connection Strings (Replace with your actual GCP endpoints/credentials)
SPANNER_PROJECT_ID=your-gcp-project-id
SPANNER_INSTANCE_ID=gaming-spanner-demo
SPANNER_DATABASE_ID=gaming-db

ALLOYDB_USER=postgres
ALLOYDB_PASSWORD=YOUR_STRONG_PASSWORD
ALLOYDB_HOST=your-alloydb-private-ip
ALLOYDB_DBNAME=postgres
```

### 2.2 Create Artifact Registry Repository
```bash
gcloud artifacts repositories create gaming-demo-repo \
  --repository-format=docker \
  --location=us-central1 \
  --description="Docker repository for Gaming Demo"
```

### 2.3 Build and Push the Docker Image
Google Cloud Build can build the Next.js Dockerfile directly. *Note: Ensure your `demo-gaming-site` directory has a standard Next.js Dockerfile. If not, Cloud Build packs can also be used.*

Using Cloud Build packs (easiest for Next.js):
```bash
cd demo-gaming-site

gcloud builds submit --pack image=us-central1-docker.pkg.dev/YOUR_PROJECT_ID/gaming-demo-repo/gaming-site:latest
```
*(Replace `YOUR_PROJECT_ID` with your actual GCP project ID).*

### 2.4 Deploy to Cloud Run
Deploy the built container image to a fully managed Cloud Run service.

```bash
gcloud run deploy gaming-demo-site \
  --image=us-central1-docker.pkg.dev/YOUR_PROJECT_ID/gaming-demo-repo/gaming-site:latest \
  --region=us-central1 \
  --allow-unauthenticated \
  --port=3000 \
  --set-env-vars="NODE_ENV=production"
  # Add other environment variables here using --set-env-vars="KEY=VALUE,KEY2=VALUE2"
```

### 2.5 Access the Demo
Once the deployment completes, the `gcloud` CLI will output a Service URL (e.g., `https://gaming-demo-site-xxxxx-uc.a.run.app`).

Open this URL in your browser to interact with the "Databases of Gaming" demo powered by Google Cloud!

---

## Best Practices Checklist for Production
*   **VPC Peering:** Ensure Cloud Run is connected to your VPC using Serverless VPC Access connectors so it can securely reach AlloyDB's private IP.
*   **Secret Manager:** Store database passwords and API keys in Google Cloud Secret Manager, not in plaintext environment variables.
*   **IAM Permissions:** Assign the principle of least privilege. The Cloud Run service account should only have the roles necessary to read/write to Spanner and AlloyDB.
*   **Vertex AI Integration:** For the AI NPC, integrate Vertex AI Text Embeddings API securely by assigning the `Vertex AI User` role to the Cloud Run service account.