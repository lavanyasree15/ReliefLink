# 🤝 SahaayaSetu

**Connecting Communities. Coordinating Aid. Delivering Hope.**

SahaayaSetu is a unified, full-stack humanitarian aid coordination platform that connects **Verified Partner Organizations (NGOs)**, **Field Coordinators**, and **Field Volunteers** to streamline resource allocation and last-mile delivery—eliminating scattered spreadsheets and unverified channels.

## 📌 Table of Contents

* [Key Features](#-key-features)
* [Full-Stack System Architecture](#-full-stack-system-architecture)
* [End-to-End Workflow](#-end-to-end-workflow)
* [Role-Based Access Control](#-role-based-access-control)
* [Tech Stack](#-tech-stack)
* [Project Structure](#-project-structure)
* [Backend API Overview](#-backend-api-overview)
* [Getting Started (Frontend & Backend)](#-getting-started-frontend--backend)
* [Authentication & Domain Validation](#-authentication--domain-validation)
* [Safety Notice](#-safety-notice)

## ✨ Key Features

* **Verified Partner Registry:** Only organizations whose registration documents are approved by Field Coordinators can publish resource offers into active relief pools.
* **Multi-Partner Allocation:** Coordinators can fulfill a single community need by combining partial supplies from multiple partner organizations without duplicating requests.
* **Duplicate Request Safeguards:** Similar community intake requests are flagged automatically for human review while preserving full audit trails.
* **Verified Delivery Acknowledgement:** Field volunteers log pickups and confirm last-mile handovers using a one-time community acknowledgement code.
* **Official Domain Enforcement:** Production-ready partner authentication enforces official organization email domains (blocking personal email providers like Gmail, Yahoo, Outlook, etc.).

## 🏗 Full-Stack System Architecture

```mermaid
flowchart TB
    subgraph Client ["Frontend (React + Vite - sahaayasetu)"]
        LP["Landing Page & Role Selector"]
        PO["Partner Organization Portal"]
        FC["Field Coordinator Dashboard"]
        VL["Volunteer Task Console"]
        DV["Official Email Domain Validator"]
    end

    subgraph Backend ["Backend (Spring Boot REST API)"]
        SEC["Spring Security / JWT & RBAC"]
        CTRL["REST Controllers\n(Auth, Partners, Needs, Offers, Tasks)"]
        SVC["Service Layer\n(Verification, Multi-Partner Allocation, Duplicate Check)"]
        REPO["Spring Data JPA / Repositories"]
    end

    subgraph Data ["Data & Storage"]
        DB[("Relational Database\n(MySQL / PostgreSQL)")]
        DOCS[("Document Storage\n(Org Registration Proofs)")]
    end

    LP --> PO & FC & VL
    PO --> DV --> SEC
    FC --> SEC
    VL --> SEC
    SEC --> CTRL --> SVC --> REPO
    REPO --> DB
    SVC --> DOCS
```

## 🔄 End-to-End Workflow

```mermaid
sequenceDiagram
    actor Partner as Partner Organization
    actor Coord as Field Coordinator
    actor Vol as Field Volunteer
    actor Comm as Community / Recipient

    Partner->>Coord: 1. Register with Official Domain Email & Upload Proofs
    Coord->>Partner: 2. Review & Approve Partner Verification
    Partner->>Coord: 3. Publish Available Resource Offers (Water, Food, Shelter)
    Comm->>Coord: 4. Submit Community Aid Request
    Note over Coord: System flags duplicates & checks audit trail
    Coord->>Coord: 5. Allocate Supplies (Multi-Partner Partial Fulfillment)
    Coord->>Vol: 6. Assign Pickup & Delivery Task
    Vol->>Partner: 7. Log Resource Pickup
    Vol->>Comm: 8. Deliver Supplies
    Comm-->>Vol: 9. Provide One-Time Acknowledgement Code
    Vol->>Coord: 10. Confirm Verified Delivery (Audit Log Closed)
```

## 👥 Role-Based Access Control

| Role | Access Type | Core Responsibilities |
| :--- | :--- | :--- |
| **Partner Organization** | Public Registration (Admin Approval Required) | Register organization, upload verification documents, publish & manage resource offers. |
| **Field Coordinator** | Invitation Only | Verify partner documents, manage community needs, allocate multi-partner resources, oversee audit trails. |
| **Volunteer** | Public Registration | View assigned pickup/delivery tasks, update delivery status, verify handovers via one-time code. |

## 🛠 Tech Stack

### Frontend
* **Framework:** React (Vite)
* **Styling & UI:** Tailwind CSS, Material UI (`@mui/material`), `lucide-react` icons
* **Routing:** React Router DOM (`react-router-dom`)

### Backend
* **Framework:** Spring Boot (Java 17+)
* **Security:** Spring Security, Role-Based Access Control (RBAC), Password Hashing (BCrypt)
* **Persistence:** Spring Data JPA / Hibernate
* **Build Tool:** Maven
* **IDE:** Spring Tool Suite (STS) / VS Code

## 📁 Project Structure

```text
SahayaSetu/
├── sahaayasetu/                     # Frontend (React + Vite)
│   ├── public/
│   │   └── hero-bg.jpg              # Landing page hero background image
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx      # Hero section, Role cards, About & Safety sections
│   │   │   └── PartnerLoginPage.jsx # Clean production login with domain validation
│   │   ├── App.jsx                  # Application routes & layout
│   │   └── main.jsx                 # Entry point
│   └── package.json
│
└── sahaayasetu-backend/             # Backend (Spring Boot + Maven)
    ├── src/main/java/.../
    │   ├── config/                  # Security & CORS configuration
    │   ├── controller/              # REST API controllers
    │   ├── dto/                     # Request & Response DTOs
    │   ├── model/                   # JPA Entities (User, Organization, Need, Offer, Task)
    │   ├── repository/              # Spring Data JPA repositories
    │   └── service/                 # Business logic (verification, allocation, audit)
    ├── src/main/resources/
    │   └── application.properties   # DB connection & server configuration
    └── pom.xml
```

## 🔌 Backend API Overview

| Module | Endpoint Example | Description |
| :--- | :--- | :--- |
| **Auth** | `POST /api/auth/partner/login` | Authenticates verified/pending partner organizations |
| **Auth** | `POST /api/auth/partner/register` | Registers a new partner org with official domain email |
| **Partners** | `GET /api/partners/pending` | Lists organizations awaiting coordinator verification |
| **Resources** | `POST /api/offers` | Allows verified partners to publish available supplies |
| **Needs** | `POST /api/needs` | Submits community aid request (with duplicate check) |
| **Allocation** | `POST /api/allocations` | Combines partial offers from multiple partners |
| **Delivery** | `POST /api/tasks/{id}/verify` | Confirms handover using one-time acknowledgement code |

## 🚀 Getting Started (Frontend & Backend)

### Prerequisites
* **Java JDK 17+** & **Maven**
* **Node.js** (v18+ recommended) & **npm**
* **Spring Tool Suite (STS)** (recommended for managing both projects)
* **Database** (MySQL / PostgreSQL)

### 1. Run the Backend (Spring Boot)
1. Import the backend folder in STS: `File` → `Import...` → `Maven` → `Existing Maven Projects`.
2. Update database credentials in `src/main/resources/application.properties`.
3. Run as **Spring Boot App** (or via terminal):
   ```bash
   cd sahaayasetu-backend
   mvn spring-boot:run
   ```

### 2. Run the Frontend (React + Vite)
1. Import the frontend folder in STS: `File` → `Open Projects from File System...` → Select `sahaayasetu` (do **not** import as a Maven project).
2. Install dependencies and start the dev server:
   ```bash
   cd sahaayasetu
   npm install
   npm run dev
   ```

## 🔐 Authentication & Domain Validation

To ensure real-world accountability, the **Partner Organization Login** enforces strict validation:
* **No Demo Accounts:** Production login screens do not expose pre-filled credentials or demo accounts.
* **Official Domain Check:** Personal email domains (`@gmail.com`, `@yahoo.com`, `@outlook.com`, `@hotmail.com`, `@icloud.com`, `@rediffmail.com`, etc.) are rejected client-side. Partners must sign in using an official organization domain email (e.g., `contact@organization.org`).
* **Password Visibility Toggle:** Built-in show/hide eye icon for better usability.

## ⚠️ Safety Notice

> **Emergency Notice:** SahaayaSetu is intended for community aid coordination. Urgent life-threatening emergencies must be reported immediately through official emergency services.
