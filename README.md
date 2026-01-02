# Pashto-Semantic-Graph

## 🚀 Project Overview

Pashto-Semantic-Graph is an end-to-end, data-intensive intelligent software system designed to address the scarcity of structured linguistic resources for low-resource Indo-European languages (Pashto). It transforms raw text into a machine-readable Knowledge Graph using Semantic Web technologies (RDF/OWL) and supports context-aware retrieval via RAG.

## 📅 Milestones & Progress

### ✅ Section 1: Data Acquisition & Preprocessing

_Goal: Engineering Layer - Ingest and clean raw data._

- [x] **Pipeline**: Built Python-based data ingestion pipeline (`backend/data_pipeline`).
- [x] **Normalization**: Implemented Pashto-specific character normalization (handling 'Ye' variations).
- [x] **Data**: successfully processed initial dummy dataset.

### ✅ Section 2: Lexicographic Modeling

_Goal: Linguistic Layer - Model data as Linguistic Linked Data._

- [x] **Knowledge Graph**: Converted Terms to RDF (`skos:Concept`).
- [x] **Ontology**: Mapped data to SKOS core vocabulary.

### 🟡 Section 3: Knowledge Management & Vectorization

_Goal: AI Layer - Semantic Search and RAG._

- [x] **Arch**: Designed Supabase Schema & Migrations.
- [x] **Code**: Implemented Embedding & Indexing logic.
- [ ] **Verification**: Pending installation of large AI dependencies.

### 🚧 Section 4: Semantic UI & Insights (Current)

_Goal: Visualization Layer - "Mathematics of Meaning" Dashboard._

- [ ] **Graph UI**: Visualizing the Knowledge Graph.
- [ ] **AI Chat**: Human-Centered AI interface.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, TailwindCSS, Framer Motion, React-Force-Graph
- **Backend**: Python (FastAPI)
- **Data**: Pandas, RDFLib, Supabase (Vector DB), Sentence-Transformers
