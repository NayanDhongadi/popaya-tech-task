# Real Estate Lead Profiling & Management System

A high-performance, modular backend engineering solution designed to ingest, sanitize, deduplicate, and analyze multi-channel real estate leads. Built using **TypeScript** and **Node.js**, the application utilizes a structured **Controller-Service-Repository** pattern with robust Dependency Injection via **InversifyJS**.

---

## Core Features

* **Smart Ingestion & Deduplication:** Cleanses, standardizes, and unifies incoming data streams by cross-referencing primary identifiers (Phone Numbers/Emails), consolidation histories, and historical logs into a single customer profile.
* **Inquiry Aggregation:** Groups separate property inquiries (budgets, location updates, rentals vs. sales) chronologically under a unified profile array.
* **Analytical Metric Pipeline:** Provides real-time transactional summary metrics for localized real estate markets, price bands, and user preferences.
* **Enterprise-Grade Architecture:** Decoupled layout using explicit architectural separation layers fueled by Type-Safe inversion interfaces.

---

##  Tech Stack & Architecture

* **Runtime Environment:** Node.js (v18+)
* **Language Compilation:** TypeScript
* **Application Framework:** Express.js
* **Dependency Injection:** InversifyJS & `inversify-express-utils`
* **Data Layout:** Local File Stream JSON Engine (Configured for transition to NoSQL/MongoDB environments)


##  Quick Start Guide

1. Clone the Repository
2. npm install
3. npm run start:dev


API Endpoints Reference & Testing Workflow:

1: Execute Data Ingestion & Profiling-
    Method: POST
    URL: http://localhost:8000/api/leads/analyze
    Headers: Content-Type: application/json
    Body: None required 
    Expected Response (201 Created):

2: Fetch Aggregated Profile By Phone Number-
    Method: GET
    URL: http://localhost:8000/api/leads/phone/12345670001
  
3: ieve Analytical Dashboard Metrics-
    Method: GET
    URL: http://localhost:8000/api/leads/metrics
  