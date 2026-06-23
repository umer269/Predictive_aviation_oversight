# AEROSHIELD - Predictive Aviation Oversight Platform

AEROSHIELD is a premium, state-of-the-art **Risk-Based Surveillance & Decision Support Platform** designed for aviation inspectors and regulatory agencies. The platform ingests safety findings, audit history, and operator metadata to calculate predictive risk scores, prioritize inspection resources, and simulate safety interventions.

---

## Project Architecture & Structure

The repository is organized into three major layers:

*   **[data/](file:///C:/Users/mdfq/.gemini/antigravity/scratch/predictive-aviation-oversight/data/)**: Contains raw, mock, and imported aviation records.
    *   `raw_inspections.json`: The source database containing operator profiles and past audit finding details.
*   **[etl/](file:///C:/Users/mdfq/.gemini/antigravity/scratch/predictive-aviation-oversight/etl/)**: Ingestion and analytics pipelines.
    *   `generator.py` / `generator.ps1`: Mock dataset generators simulating diverse aviation sectors and inspection logs.
    *   `etl_pipeline.py` / `etl_pipeline.ps1`: Data processing scripts that calculate risk scores, categorize warning levels, and format outputs for the web dashboard.
*   **[frontend/](file:///C:/Users/mdfq/.gemini/antigravity/scratch/predictive-aviation-oversight/frontend/)**: Modern dark-theme glassmorphism dashboard.
    *   `index.html`: Main HTML entry point containing the Dashboard, Fleet Directory, and Standalone Simulator views.
    *   `styles.css`: Premium animations, color tokens, and responsive layout styling.
    *   `app.js`: Interactive navigation, real-time Chart.js visual redraws, drag-and-drop JSON import wizard, and mitigation calculations.

---

## Getting Started & How to Run

No heavy dependencies or compilation steps are required. Anyone can run this project locally using Python or PowerShell.

### 1. Generate & Process the Dataset
Before launching the frontend, you must build the data files:

#### Using Python (Recommended)
1. Open your terminal in the project root.
2. Generate mock data:
   ```bash
   python etl/generator.py
   ```
3. Process data through the ETL pipeline:
   ```bash
   python etl/etl_pipeline.py
   ```

#### Using PowerShell (Alternative)
1. Open a PowerShell terminal.
2. Run data generation:
   ```powershell
   powershell -ExecutionPolicy Bypass -File etl/generator.ps1
   ```
3. Run the ETL script:
   ```powershell
   powershell -ExecutionPolicy Bypass -File etl/etl_pipeline.ps1
   ```

---

### 2. Launch the Web Dashboard
Since the web dashboard runs entirely client-side, you can host it locally:

1. Start a local HTTP server in the root of the project:
   ```bash
   python -m http.server 8000 --directory frontend
   ```
2. Open your browser and navigate to:
   **[http://localhost:8000](http://localhost:8000)**

---

## Key Features

### 🌟 1. Interactive Surveillance Dashboard
*   **Surveillance Stats**: Highlights the count of High, Medium, and Low-risk operators along with fleet-wide average risk indexes.
*   **Key Risk Drivers Chart**: Doughnut chart indicating unresolved critical/major findings and overdue inspection counts.
*   **Risk Score by Operator Type**: Interactive bar chart comparing averages across Drones, Flight Schools, Cargo, MRO, and Commercial Airlines.
*   **High-Risk Alerts table**: Highlights priority operators needing immediate audits. Clicking "View Profile" instantly redirects you to their profile in the Fleet Directory.

### 📋 2. Fleet Directory & Surveillance Queue
*   **Audits Queue**: Search, sort, and filter operators by sector or risk level.
*   **Explainable AI (XAI)**: Displays bulleted factors explaining the reasons (e.g. unapproved parts, expired type ratings, or long correction delays) behind each score.
*   **Mitigation Simulator**: Drag sliders to see how immediate audits or resolving specific findings would mathematically decrease an operator's predicted risk score.
*   **Chronological Audits Log**: Interactive timeline displaying all historical inspections, findings, and statuses.

### 🧪 3. Standalone Risk Simulator
*   **Sandbox Playground**: Adjust organization types, fleet sizes, unresolved findings, and delay days to predict risk score category changes (Red/Yellow/Green) in real time.
*   **Templates Loader**: Load any existing operator as a baseline preset, make test modifications, and view predictive safety action plans.

### 📥 4. JSON Dataset Importer Wizard
*   **Browser-Based Upload**: Click **Import Dataset** in the header and upload files (drag-and-drop or browse) or paste raw JSON data directly.
*   **Automatic In-Memory Refresh**: Parses JSON, runs structural schema validation, recalculates risk metrics on the fly, and updates stats, charts, and queues immediately in-memory without resetting the backend.
