# AI-Powered Support Ticket Triage System

##  Overview
This is a full-stack application that analyzes support tickets using rule-based AI logic. It classifies tickets, assigns priority, extracts keywords, and displays results in a user-friendly interface.

---

##  Features
- Ticket classification (Billing, Technical, Account, Feature Request, Other)
- Priority assignment (P0–P3)
- Keyword extraction
- Confidence scoring
- Ticket history view
- Responsive UI

---

##  AI Logic
The system uses keyword-based classification:
- Categories are determined by matching predefined keywords
- Priority is assigned based on urgency words (e.g., "urgent", "asap")
- Confidence score is calculated based on keyword matches

---

##  Tech Stack
- Frontend: React (Vite)
- Backend: Node.js, Express
- Database: MongoDB
- Docker: Docker Compose

---

##  Running with Docker

```bash
docker-compose up --build