# Citation First

**Transforming Indian Tenders into Verifiable Intelligence**

---

## Overview

Citation First is a web application that revolutionizes Indian public procurement by providing zero-hallucination, page-cited, and auditable answers to tender questions. It streamlines tender management by ingesting documents from major portals (CPPP, GeM, state sites), parsing attachments (PDF, Excel BOQ), and equipping users with an AI assistant for clause extraction, corrigendum tracking, and compliance validation.

---

## Frontend

**Tech Stack:**  
- **Framework:** Next.js (React + TypeScript)
- **Styling:** Tailwind CSS
- **UI Libraries:** Custom components, Lucide Icons
- **Analytics:** Vercel Analytics

**Main UI Features:**
- **Hero Section:** Branded introduction with gradient backgrounds, badges, and calls-to-action.
- **Dashboard:** Visual summary (e.g., tenders watched), feature cards, and core metrics.
- **Sidebar Navigation:** Persistent left navigation for main app modules (Tender Viewer, Q&A, Corrigendum Tracker, BOQ Sandbox).
- **Tender Viewer:**  
  - PDF page-by-page display  
  - Highlighted citations  
  - Page thumbnails  
  - Evidence copy-to-clipboard
- **Q&A Assistant:**  
  - Chat interface for querying tender documents  
  - Dual panel: chat and evidence/citations  
  - Confidence scoring, citation previews, export thread
- **Corrigendum Timeline:** Visual diff highlighting, automated alerts for document changes.
- **BoQ Pricing Sandbox:** Interactive spreadsheet for quantity/rate calculations and version control.
- **Global Search:** Topbar search for instant queries across documents.
- **How It Works Section:** Stepwise cards (Upload, Parse, Index, Answer) explaining workflow.
- **Pricing Plans:** Cards for Starter, Growth, and Enterprise plans, each with benefits and feature lists.
- **Footer:** Branded, responsive footer with credits and contact info.

**User Experience:**  
- All actions are designed for tender professionals, with features like real-time alerts, citation confidence, exportable threads, and accessibility for Hindi/regional language users.
- Responsive layout using utility-first CSS (Tailwind), gradient backgrounds, and modern UI cards.

[Live Demo](https://citation-first.vercel.app)

---

## Key Features

| Issue                         | Feature                                  | Benefit                                      |
|-------------------------------|------------------------------------------|----------------------------------------------|
| Multi-portal heterogeneity    | Native connectors (CPPP, GeM, State)     | Automatically unify source data              |
| BOQ template rules            | Excel + PDF BOQ parser + validator       | Detect structural modifications early        |
| DSC errors & compliance       | DSC validation & checklist               | Prevent last-minute submission rejections    |
| Corrigenda updates            | Corrigenda tracker + alert               | Never miss crucial amendments                |
| Local insights                | Tender Knowledge Graph across India      | Search by state, buyer, sector, etc.         |
| Zero hallucination            | Dual verification, verbatim citations    | Trustworthy answers & audit-ready evidence   |
| Local language support        | Multilingual extraction & display        | Accessibility for Hindi and regional users   |

---

## Problem Statement

Indian tendering is fragmented, high-risk, and manual:
- Tenders and amendments are spread across national/state portals in PDFs, scanned docs, Excel sheets.
- Corrigenda (amendments) are frequent; missing one can mean disqualification.
- Digital Signature Certificates (DSC, Class 3) are mandatory; failures are common.
- BOQ templates have strict formats—modifications can render a bid non-compliant.
- Knowledge is scattered; manual review is slow and error-prone.

---

## Opportunity

- GeM (Govt e-Marketplace) crossed ₹5 lakh crore GMV in FY24-25 ([PIB][2]).
- Over **1.6 lakh buyers** and **22.5+ lakh sellers** transact on GeM ([PIB][4]).
- Public procurement is ~15–20% of India’s GDP ([Centre for Public Impact][5]).
- High addressable market among EPC firms, MSMEs, consulting, and government departments.

---

## Solution Approach

**Pipeline Architecture:**
1. **Ingestion connectors** (CPPP, GeM, State portals)
2. **Attachment fetcher** (BOQ Excel, Corrigenda PDFs, tender PDFs)
3. **OCR & layout parsing** (e.g., LayoutLMv3)
4. **Canonicalizer** (JSON schema: dates, BOQ, eligibility, DSC rules)
5. **Indexing** (Elasticsearch + Vector DB)
6. **Retriever & Reranker** (Bi-encoder + Cross-encoder)
7. **Extractive QA + Verifier** (Longformer/RoBERTa + NLI)
8. **Calibration & abstain logic**
9. **UI / Alerts / Audit Trail** (PDF viewer, alert feed, citation display)

**India-specific modules:**
- DSC validator for submission
- BOQ Excel structure validator
- Corrigendum diff & alerting
- Multilingual support (Hindi, regional languages)

---

## Zero-Hallucination Guarantee

- Every answer is either a verbatim quote (with location) from the tender or the system abstains.
- Dual verification (semantic + entailment) ensures correctness.
- Provenance for every extracted fact, enabling audit and dispute resolution.

---

## Implementation Roadmap (Pilot)

| Weeks | Focus                              | Key Deliverables                                                 |
|-------|------------------------------------|------------------------------------------------------------------|
| 1–2   | Foundation & Ingestion             | Portal connectors, OCR pipeline, DB schema                       |
| 3–4   | Canonicalization & Structuring     | Canonical JSON, Multilingual support, BOQ parser, Corrigendum tracker |
| 5     | Core AI – Retriever + QA + Verifier| Hybrid retrieval, Extractive QA, Dual verification, Calibration  |
| 6     | Compliance Modules                 | DSC validator, EMD/BG extractor, Compliance dashboard            |
| 7     | UI & Corrigenda Diff Viewer        | React dashboard, Alert panel, PDF highlight viewer               |
| 8     | Testing & Handoff                  | Extraction/citation evaluation, stress test, docs, demo          |

**Success Metrics:**  
- >90% extraction F1 score  
- <2% hallucination rate  
- 70% drop in submission errors  
- 60–80% time savings

---

## Market & Monetization

- **Customers:** EPC, MSMEs, consultancies, PWD, government departments.
- **Pricing:** SME tier (₹5,000–₹25,000/month), Enterprise (₹10L+/year).
- **Expansion:** Bid analytics, legal/insurance/regulatory docs.
- **India as hub:** Proven model for other procurement-heavy markets.

---

## Impact (India Pilot)

- **Extraction accuracy:** >90% for dates, deadlines, BOQ fields
- **Citation correctness:** >90% of answers contain ground-truth span
- **Submission error reduction:** ~70% (DSC/BOQ)
- **Time savings:** ~60–80% for procurement teams

---

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js (for frontend)
- Elasticsearch & Milvus (optional but recommended for scale)
- Credentials for CPPP/GeM/state portals

### Setup

```bash
# Backend setup
cd backend/
pip install -r requirements.txt

# Frontend setup
cd frontend/
npm install
npm start

# Environment
cp .env.example .env
# Fill in portal API keys, DB credentials, etc.
```

### Usage

- **Ingest tenders:** Use the ingestion module to fetch and parse tenders from portals.
- **Ask questions:** Use the web UI to query tenders and get page-cited answers.
- **Track amendments:** Get alerts for corrigenda affecting your tenders.
- **Validate submissions:** Use DSC and BOQ validators before uploading your bid.

---

## Contributing

We welcome contributions to improve connectors, parsers, language support, and QA models. Please raise issues or PRs with details.

---

## License

MIT License

---

## References

- [PIB: GeM GMV Surpasses ₹5 Lakh Crore][2]
- [IBEF: GeM Procurement Statistics][3]
- [PIB: Buyer/Seller Counts][4]
- [Centre for Public Impact: Public Procurement %GDP][5]
- [eProcure: DSC Requirements][1]
- [CPPP Guidelines][6]
- [GOI BOQ Procurement Manual][7]
- [CPPP Corrigendum Guide][8]

[1]: https://eprocure.gov.in/eprocure/app?page=DSCInfo&service=page&utm_source=chatgpt.com
[2]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2111862&utm_source=chatgpt.com
[3]: https://www.ibef.org/news/government-e-marketplace-gem-procurement-crosses-rs-4-lakh-crore-us-46-31-billion-during-april-january-period-of-fy25?utm_source=chatgpt.com
[4]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2095901&utm_source=chatgpt.com
[5]: https://centreforpublicimpact.org/public-impact-fundamentals/the-indian-governments-e-marketplace-gem/?utm_source=chatgpt.com
[6]: https://eprocure.gov.in/cppp/sites/default/files/guidelines/cppp_guidelines.pdf?utm_source=chatgpt.com
[7]: https://doe.gov.in/files/circulars_document/Manual_Goods_2024.pdf?utm_source=chatgpt.com
[8]: https://pwd.tripura.gov.in/images/downloads/E-Procurement/3.CPPP_corrigendums_User_Guide.pdf?utm_source=chatgpt.com
