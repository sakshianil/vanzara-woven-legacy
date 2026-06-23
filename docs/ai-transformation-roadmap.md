# AI Transformation Roadmap for Vanzara

This document expands the roadmap for introducing AI into a small, unorganized hosiery factory in Ludhiana.

## Goal

Build an AI-ready operational knowledge system from messy factory data, while preserving how the business actually works today.

The factory data is expected to be distributed across:

- Handwritten sheets
- Notebooks
- WhatsApp messages
- Voice notes
- Google Sheets
- Excel files
- Informal worker/vendor/customer records
- Owner memory and verbal instructions

The language environment is multilingual and mixed:

- Hindi
- Punjabi
- Bihari/Bhojpuri-influenced shop-floor speech
- English product and business terms

## Guiding Principles

1. Start with the business workflow, not the AI model.
2. Preserve original documents and speech wherever possible.
3. Convert information into structured records only after human review.
4. Support local language queries.
5. Build trust through small, useful workflows before automating decisions.
6. Keep the system lightweight enough for a small business.

## Phase 1: Data Audit

Questions to answer:

- What records are created daily?
- Who writes them?
- Which records are handwritten?
- Which records are already in sheets?
- Which records are only in WhatsApp?
- What language or abbreviations are commonly used?
- Which business decisions depend on this data?

Priority business entities:

- Buyer
- Order
- Product/style
- Size
- Colour
- Quantity
- Worker
- Vendor
- Material
- Payment
- Dispatch

## Phase 2: Digitization

Capture methods:

- Mobile photos for handwritten sheets
- Scanned PDFs
- WhatsApp exports
- Voice note upload
- Google Sheets import
- Manual correction forms

Output:

- Raw document archive
- Extracted text
- Metadata such as date, source, uploader, language, confidence score

## Phase 3: OCR, Speech, and Language Processing

Required capabilities:

- Handwriting OCR
- Printed invoice/sheet OCR
- Speech-to-text for Hindi/Punjabi/Bihari-style speech
- Transliteration where useful
- Translation or bilingual summary generation
- Entity extraction
- Unclear field detection

Example extracted entities:

- Buyer name
- Style number
- Colour
- Size
- Quantity
- Due date
- Payment amount
- Worker assignment
- Vendor name

## Phase 4: Human Review

Human review should happen before saving uncertain or high-impact records.

Review interface should show:

- Original image/audio/text
- Extracted text
- Suggested structured fields
- Confidence score
- Missing fields
- Correction controls

This is especially important for handwritten and multilingual records.

## Phase 5: Structured Data Layer

Suggested core tables:

- `buyers`
- `orders`
- `order_items`
- `products`
- `product_variants`
- `workers`
- `worker_tasks`
- `vendors`
- `materials`
- `payments`
- `dispatches`
- `documents`
- `transcripts`

The database should preserve links back to original source documents.

## Phase 6: RAG Knowledge Base

Documents to index:

- Scanned sheets
- Corrected extracted text
- WhatsApp summaries
- Product notes
- Buyer notes
- Vendor notes
- Payment notes
- Dispatch records

Retrieval should support:

- Hindi/Punjabi-style natural questions
- Mixed English product terms
- Date filters
- Buyer filters
- Product/style filters
- Source citation back to original document

## Phase 7: AI Assistant

Example assistant questions:

- “Aaj ka production summary batao.”
- “Is buyer ka pending order kya hai?”
- “Last month ka total dispatch kitna tha?”
- “Kaunse colour cardigan zyada bik rahe hain?”
- “Payment pending kis party se hai?”
- “Worker wise kaam ka status kya hai?”
- “Kal ke liye kaunsa order priority hai?”

Assistant output should be:

- Short
- Actionable
- Source-linked
- Available in simple Hindi/Punjabi-English mixed language

## Phase 8: Reporting and Automation

Useful reports:

- Daily production summary
- Pending order list
- Payment pending list
- Buyer-wise order history
- Product/style performance
- Worker task summary
- Dispatch summary
- Seasonal demand summary

Potential automation:

- WhatsApp reminders
- Daily owner summary
- Buyer follow-up draft
- Vendor reorder suggestion
- Stock shortage alert

## Risk and Safeguards

Risks:

- OCR errors
- Language ambiguity
- Wrong buyer/product mapping
- Missing context from informal notes
- Over-automation before trust is built

Safeguards:

- Human review gates
- Source citations
- Confidence scores
- Audit logs
- Manual override
- No automatic financial/dispatch decisions without approval

## Success Measures

Early success can be measured by:

- Fewer lost orders
- Faster lookup of buyer/order status
- Easier payment follow-up
- Better production visibility
- Reduced dependence on memory
- Better handover between family/operators/workers
- More confidence in seasonal planning

