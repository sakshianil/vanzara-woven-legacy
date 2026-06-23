# Vanzara Woven Legacy

Digital transformation case study for **Vanzara**, a small hosiery and knitwear business in Ludhiana, Punjab.

Live website: [vanzara.in](https://vanzara.in)  
Prototype repository: [sakshianil/vanzara-woven-legacy](https://github.com/sakshianil/vanzara-woven-legacy)

## Project Summary

Vanzara Woven Legacy is the first digital step in a larger AI transformation project for an unorganized hosiery factory in Ludhiana. The current public website is hosted on WordPress at [vanzara.in](https://vanzara.in), built with AI-assisted design and content workflows. This GitHub repository captures the Lovable/TanStack prototype used to explore the brand direction, product storytelling, wholesale flow, and digital identity.

The larger goal is to move the business from informal, paper-heavy, multilingual factory operations toward structured, machine-readable data and eventually AI-assisted decision support.

## Why This Project Matters

Many small manufacturing businesses in Ludhiana still run on:

- Handwritten production sheets
- WhatsApp messages and voice notes
- Informal worker/vendor notes
- Excel or Google Sheets maintained inconsistently
- Mixed Hindi, Punjabi, Bihari/Bhojpuri-style spoken inputs, and English product terms
- Factory knowledge stored in people’s memory rather than systems

This project asks a practical question:

> How can AI be introduced into a small, traditional hosiery factory without forcing the business to become “enterprise software ready” from day one?

The website is step one: make the business visible, credible, and digitally presentable. The next steps are data capture, document digitization, multilingual understanding, retrieval-augmented knowledge systems, and eventually AI-assisted operations.

## Current Stage

### Completed

- AI-assisted brand and website concept
- Public WordPress website hosted at [vanzara.in](https://vanzara.in)
- Lovable prototype in this repository
- Product and wholesale storytelling for a Ludhiana knitwear/hosiery context
- Early digital positioning around craftsmanship, capacity, catalogue requests, and B2B wholesale

### In Progress / Planned

- Factory data audit
- Conversion of handwritten and sheet-based records into structured formats
- Multilingual data capture workflows for Hindi, Punjabi, and Bihari/Bhojpuri-influenced shop-floor language
- RAG system over business documents, orders, product information, supplier notes, and production history
- AI assistant for factory owners/operators to query business data in natural language

## Repository Role

This repository is not the live WordPress production site. It is a prototype and portfolio artifact showing:

- Visual design exploration
- Knitwear brand storytelling
- Wholesale/B2B user journey
- Product catalogue presentation
- Contact and enquiry flows
- Future-ready direction for AI-enabled small business digitization

The live site is currently managed separately through WordPress.

## Business Context

Vanzara operates in the hosiery/knitwear ecosystem of Ludhiana, one of India’s important textile and garment manufacturing hubs. The business context includes:

- Small-batch and wholesale production
- Cardigans and knitwear-related product storytelling
- B2B buyers, boutiques, traders, and wholesale partners
- Factory and shop-floor processes that are only partly digitized
- Operational knowledge distributed across owners, workers, vendors, and handwritten records

This makes it an interesting AI project because the challenge is not only “build a chatbot.” The real challenge is transforming messy, multilingual, informal operational data into usable knowledge.

## AI Transformation Vision

The long-term vision is to build a practical AI layer for a small manufacturing business.

```mermaid
flowchart LR
    A["Handwritten sheets, notebooks, WhatsApp, voice notes, Google Sheets"] --> B["Digitization and data capture"]
    B --> C["OCR, speech-to-text, translation, transliteration"]
    C --> D["Cleaning, schema mapping, validation, human review"]
    D --> E["Structured database and document store"]
    E --> F["Embeddings and RAG knowledge base"]
    F --> G["Multilingual AI assistant"]
    G --> H["Owner queries, order tracking, production summaries, vendor/customer insights"]
```

## Data Sources to Digitize

Expected factory data sources include:

- Daily production sheets
- Order notebooks
- Buyer and wholesaler records
- Product style notes
- Size, colour, and material details
- Worker task allocation
- Vendor/supplier records
- Dispatch and packing notes
- Payment reminders
- WhatsApp chats and images
- Voice notes in Hindi, Punjabi, and Bihari/Bhojpuri-influenced shop-floor language
- Existing Google Sheets or Excel files

## Planned Data Pipeline

### 1. Data Discovery

Understand what records exist, who creates them, what language they use, and which decisions depend on them.

### 2. Capture Layer

Convert paper and informal records into digital inputs:

- Mobile photo upload for handwritten sheets
- WhatsApp export or manual upload
- Google Sheets connector
- Voice note upload
- CSV/Excel import

### 3. OCR and Speech Processing

Use OCR and speech-to-text to convert images and audio into text.

Important requirements:

- Handle mixed Hindi, Punjabi, Bihari/Bhojpuri-style speech, and English product terms
- Preserve original language where useful
- Generate normalized English/Hindi summaries where needed
- Keep confidence scores and unclear fields for human review

### 4. Structuring and Validation

Convert raw extracted text into structured business objects:

- Orders
- Products
- Sizes
- Colours
- Quantities
- Buyer names
- Delivery dates
- Worker assignments
- Vendor entries
- Payment status
- Dispatch notes

Human review is essential because factory data can be ambiguous, abbreviated, and context-dependent.

### 5. Storage Layer

Maintain both structured and unstructured data:

- Relational database for orders, products, customers, workers, vendors, payments, and dispatches
- Document store for scanned sheets, WhatsApp exports, notes, and voice transcripts
- Vector database for retrieval-augmented search

### 6. RAG and AI Assistant

Build a retrieval-augmented AI system that can answer questions such as:

- “Last month ka total production kitna tha?”
- “Is buyer ka pending order kya hai?”
- “Kaunse colour cardigan sabse zyada chale?”
- “Aaj kis worker ko kaunsa kaam diya gaya?”
- “Payment pending kis-kis party se hai?”
- “Winter season ke liye kaunsa stock repeat karna chahiye?”

The assistant should support Hindi/Punjabi-style queries and return simple, business-friendly answers.

## Proposed AI Architecture

```mermaid
flowchart TB
    subgraph Input["Input Channels"]
      P["Paper sheets / notebook photos"]
      W["WhatsApp text, images, voice notes"]
      S["Google Sheets / Excel"]
      M["Manual forms"]
    end

    subgraph Processing["Processing Layer"]
      OCR["OCR for handwriting and printed sheets"]
      STT["Speech-to-text for voice notes"]
      NLP["Translation, transliteration, entity extraction"]
      QA["Human review and validation"]
    end

    subgraph Data["Data Layer"]
      DB["Structured database"]
      DOC["Document storage"]
      VEC["Vector database"]
    end

    subgraph AI["AI Layer"]
      RAG["RAG retrieval"]
      AGENT["Operations assistant"]
      REPORT["Daily/weekly summaries"]
    end

    Input --> Processing
    Processing --> Data
    Data --> AI
    AI --> OUT["Owner dashboard, WhatsApp replies, reports, search, decisions"]
```

## Skills Demonstrated

This project showcases:

- AI-assisted website creation
- WordPress-based small business deployment
- Lovable/TanStack prototype exploration
- Brand positioning for a traditional manufacturing business
- B2B wholesale user journey thinking
- Small business digital transformation strategy
- Data architecture planning for unstructured and handwritten records
- RAG system design for non-English, multilingual operational data
- Human-in-the-loop AI workflow planning
- Practical AI adoption for a factory environment

## Tech Stack in This Repository

- React
- TypeScript
- TanStack Router / TanStack Start
- Vite
- Tailwind CSS
- shadcn/ui components
- Lucide icons
- Cloudflare/Wrangler configuration

## Live Website vs Prototype

| Layer | Status | Purpose |
| --- | --- | --- |
| WordPress website | Live at [vanzara.in](https://vanzara.in) | Public business presence and first digital step |
| Lovable prototype | This repository | Design exploration and portfolio/code artifact |
| Data digitization | Planned | Convert handwritten/sheet data into machine-readable records |
| RAG/AI assistant | Planned | Query factory data and support business decisions |
| Operations dashboard | Future | Track orders, production, buyers, workers, payments, and dispatches |

## Roadmap

### Phase 1: Digital Presence

- Launch public website
- Establish business identity
- Present products, wholesale story, and contact channels

### Phase 2: Data Audit

- Identify all current record types
- Map paper sheets, WhatsApp flows, Google Sheets, and verbal processes
- Define priority business questions

### Phase 3: Machine-Readable Data

- OCR handwritten sheets
- Process WhatsApp and voice notes
- Normalize multilingual text
- Create structured order/product/customer schemas
- Add human review before saving critical records

### Phase 4: RAG Knowledge Base

- Store documents and transcripts
- Create embeddings
- Build retrieval workflows
- Support Hindi/Punjabi/Bihari-influenced natural language queries

### Phase 5: AI Operations Assistant

- Daily production summaries
- Order status lookup
- Buyer/payment reminders
- Vendor and stock insights
- Seasonal demand summaries
- WhatsApp-friendly responses for factory owners/operators

## Project Positioning

This project is meant to show how AI can enter a real small business in stages:

1. Build trust through a useful website.
2. Digitize what already exists.
3. Preserve local language and working habits.
4. Add human review where data is messy.
5. Use RAG and AI only after the information base is reliable.

That staged approach is important because small businesses do not need abstract AI demos. They need systems that respect their language, workflow, constraints, and pace of adoption.

## Contact

For project discussion or collaboration:

- GitHub: [sakshianil](https://github.com/sakshianil)
- Live website: [vanzara.in](https://vanzara.in)

