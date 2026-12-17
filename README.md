
# ReliefLink – Disaster Resource Coordination Platform

**Tagline:** Coordinate verified needs, available supplies and field delivery.

**Domain:** Humanitarian Coordination | Non-Emergency Community Aid Distribution

---

## 1. Project Overview

ReliefLink is a web-based disaster resource coordination platform designed to connect community aid needs, verified partner organizations, and volunteers.

During floods, storms, and other local emergencies, information about community needs and available resources can become duplicated, outdated, or difficult to coordinate.

ReliefLink provides a centralized platform where:
- Partner Organizations publish available resources.
- Field Coordinators record and manage community needs.
- Volunteers handle assigned delivery tasks.
- Coordinators monitor resource allocation and delivery status.

> **Safety Notice:** ReliefLink is intended for non-emergency community aid coordination. Urgent life-safety requests must be directed to official emergency services.

---

## 2. Main Actors

| Actor | Responsibilities |
|---|---|
| Partner Organization | Registers organizations, publishes resource offers and updates available quantities. |
| Field Coordinator | Creates and verifies community needs, matches resources, allocates supplies and assigns volunteers. |
| Volunteer | Views assigned tasks, accepts or rejects tasks and updates delivery progress. |

---

## 3. Core Features

### Partner Organization
- Registration and Login
- Organization Verification
- Publish Resource Offers
- Manage Available Resources
- View Allocation Status
- Track Resource Usage

### Field Coordinator
- Registration and Login
- Create Community Needs
- Update and Manage Needs
- Set Need Priority
- Find Matching Resources
- Allocate Resources
- Assign Volunteers
- Monitor Allocation Status

### Volunteer
- Registration and Login
- View Assigned Tasks
- Accept or Reject Tasks
- View Delivery Location
- Update Delivery Status
- Confirm Delivery

---

## 4. System Architecture

The system follows a layered architecture consisting of a React frontend, Spring Boot backend, Spring Security authentication, and MySQL database.

![ReliefLink System Architecture](docs/images/system-architecture.png)

### Architecture Components

| Component | Technology | Responsibility |
|---|---|---|
| User Interface | React.js | User interaction and role-based dashboards |
| Backend | Spring Boot | Business logic and REST APIs |
| Authentication | Spring Security + JWT | Authentication and role-based authorization |
| Persistence | Spring Data JPA + Hibernate | Database operations |
| Database | MySQL | Stores application data |
| Frontend Routing | React Router | Navigation |
| API Communication | Axios | Frontend-backend communication |
| UI Framework | Bootstrap | Responsive interface |

### Request Flow

React UI → Spring Security / JWT → REST Controllers → Service Layer → Spring Data JPA / Hibernate → MySQL

---

## 5. Application Workflow

1. Partner Organizations register and complete verification.
2. Field Coordinators record community needs.
3. Verified Partner Organizations publish available resource offers.
4. Field Coordinators identify suitable resources for reported needs.
5. Resources are allocated based on category, urgency, area and availability.
6. Dispatch tasks are created and assigned to volunteers.
7. Volunteers accept assignments and record pickup and delivery progress.
8. Delivery confirmation is recorded.
9. The dashboard displays updated allocation and fulfilment information.

---

## 6. Use Case Diagram

The use-case diagram illustrates the interactions between the three main actors and the system.

![ReliefLink Use Case Diagram](docs/images/use-case-diagram.png)

### Field Coordinator Use Cases
- Create Community Needs
- Update / Manage Needs
- Set Need Priority
- Find Matching Resources
- Allocate Resources
- Assign Volunteers
- Monitor Allocation Status

### Partner Organization Use Cases
- Register / Login
- Publish Resource Offers
- Manage Available Resources
- View Allocation Status
- Track Resource Usage

### Volunteer Use Cases
- Register / Login
- View Assigned Tasks
- Accept / Reject Tasks
- View Delivery Location
- Update Delivery Status

---

## 7. Entity Relationship Diagram (ER Diagram)

The database uses a relational structure to maintain users, organizations, community needs, resource offers, allocations and delivery information.

![ReliefLink ER Diagram](docs/images/er-diagram.png)

### Main Database Entities

| Entity | Description |
|---|---|
| User | Stores user details, credentials and roles. |
| PartnerOrganization | Stores organization information and verification status. |
| AidNeed | Stores community needs and their details. |
| ResourceOffer | Stores resources offered by verified organizations. |
| Allocation | Connects community needs with resource offers. |
| DispatchTask | Stores volunteer assignments and delivery progress. |
| DeliveryProof | Stores delivery acknowledgement details. |
| AuditEvent | Maintains records of important system activities. |

### Entity Relationships

- One Partner Organization can publish multiple Resource Offers.
- One Aid Need can have multiple Allocations.
- One Resource Offer can be used in multiple Allocations.
- One Allocation can have zero or one Dispatch Task.
- One Dispatch Task can have zero or one Delivery Proof.
- Critical actions are recorded through Audit Events.

---

## 8. Key Business Rules

1. Only verified partner organizations can publish resource offers.
2. Community need records should avoid unnecessary personal information.
3. Public views should use approximate or aggregated location details.
4. Resource allocation must not exceed the available quantity.
5. Partial fulfilment must be supported.
6. A need is considered fulfilled only after delivery acknowledgement or review by an authorized coordinator.
7. All important allocations and status changes must be timestamped and attributable.
8. Urgent life-safety requests must be directed to official emergency services.

---

## 9. Technology Stack

### Frontend
- React.js
- JavaScript
- React Router
- Axios
- Bootstrap

### Backend
- Java 17+
- Spring Boot 3.x
- Spring Web
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate

### Database
- MySQL

### Development Tools
- Visual Studio Code
- IntelliJ IDEA
- MySQL Workbench
- Postman
- Git and GitHub

---

## 10. Security Features

- JWT-based authentication
- Role-Based Access Control (RBAC)
- Password Hashing
- Server-side Input Validation
- Protected REST APIs
- Token Validation
- Audit Logging
- Privacy-aware location handling

---

## 11. Future Enhancements

- Map-based visualization of aid requirements.
- Rule-based resource matching.
- Automated expiry of outdated needs and offers.
- Email and in-app notifications.
- CSV report generation.
- Advanced resource distribution analytics.

---

## 12. Project Objective

The primary objective of ReliefLink is to improve coordination between verified aid providers, field coordinators and volunteers by providing a centralized platform for managing community needs, resource allocation and delivery tracking.

**ReliefLink – Connecting Needs, Resources and People.**
