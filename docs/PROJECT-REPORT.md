# Catering Management System Project Report

Generated on 2026-04-27.

# Synopsis

## Project Title

Catering Management System

## Project Category

Management

## Synopsis

Catering Management System is a web-based management system designed to help users manage Catering Guests, Catering Reservations, Catering Rooms / Tables, Catering Service Orders, and Catering Bills through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the catering domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Confirm Reservation: Confirm Reservation for catering management with clear steps, ownership, and audit-ready status updates.
- Serve Order: Serve Order for catering management with clear steps, ownership, and audit-ready status updates.
- Close Guest Bill: Close Guest Bill for catering management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Catering Guests
- Catering Reservations
- Catering Rooms / Tables
- Catering Service Orders
- Catering Bills
- Confirm Reservation
- Serve Order
- Close Guest Bill
- Reports
- Audit Trail

## Technology Stack

- Frontend: React + Tailwind
- Backend: .NET C#
- Database: PostgreSQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Catering Guests: Catering Guest Code, Catering Guest Name, Catering Category, Hospitality Management Owner, Catering Guest Status, Catering Guest Code, Catering Phone Number, Catering Guest Type
- Catering Reservations: Catering Reservation Code, Catering Reservation Name, Catering Category, Hospitality Management Owner, Catering Reservation Status, Catering Reservation Number, Catering Reservation Date, Catering Guest Count
- Catering Rooms / Tables: Catering RoomOrTable Code, Catering RoomOrTable Name, Catering Category, Hospitality Management Owner, Catering RoomOrTable Status, Catering Unit Code, Catering Capacity, Catering Availability
- Catering Service Orders: Catering ServiceOrder Code, Catering ServiceOrder Name, Catering Category, Hospitality Management Owner, Catering ServiceOrder Status, Catering Order Number, Catering Order Type, Catering Order Value
- Catering Bills: Catering Bill Code, Catering Bill Name, Catering Category, Hospitality Management Owner, Catering Bill Status, Catering Bill Number, Catering Amount, Catering Payment Status

## Domain Workflows

- Confirm Reservation: Select Guest -> Assign Room Or Table -> Capture Advance -> Confirm Reservation
- Serve Order: Open Service Order -> Assign Staff -> Update Kitchen Status -> Mark Served
- Close Guest Bill: Add Services -> Apply Taxes -> Collect Payment -> Print Bill

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```


---

# Abstract

Catering Management System is developed to simplify and digitize the daily operations of a catering management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Catering Guests, Catering Reservations, Catering Rooms / Tables, Catering Service Orders, and Catering Bills with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses React + Tailwind to provide a clean student-friendly dashboard, while the backend uses .NET C# to expose REST APIs documented through Swagger. PostgreSQL stores structured data such as Catering Guests, Catering Reservations, Catering Rooms / Tables, Catering Service Orders, and Catering Bills and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Confirm Reservation, Serve Order, Close Guest Bill. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the catering domain often manage Catering Guests, Catering Reservations, Catering Rooms / Tables, Catering Service Orders, and Catering Bills using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Catering Guests takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Confirm Reservation and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Catering Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Catering Guests, Catering Reservations, Catering Rooms / Tables, Catering Service Orders, and Catering Bills in a structured and reliable way.


---

# Objectives

The main objective of Catering Management System is to build a complete and easy-to-understand management system for the catering domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Catering Guests, Catering Reservations, Catering Rooms / Tables, Catering Service Orders, and Catering Bills using CRUD operations.
- Store all project data in PostgreSQL.
- Provide dashboard statistics such as Active Guests, Today Reservations, Open Orders, and Pending Bills.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using .NET C#.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Catering Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Catering Management System.
- The system shall allow users to create, view, update, and delete Catering Guests, Catering Reservations, Catering Rooms / Tables, Catering Service Orders, and Catering Bills.
- The system shall support searching and filtering Catering Guests.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- PostgreSQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: React + Tailwind
- Backend framework: .NET C#
- Database: PostgreSQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Catering Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Catering Guests, Catering Reservations, Catering Rooms / Tables, Catering Service Orders, and Catering Bills statistics, insight panels, and domain workflow status.
- Catering Guests: Manages catering guests with catering guest code, catering guest name, catering category, hospitality management owner, catering guest status, catering guest code, catering phone number, catering guest type.
- Catering Reservations: Manages catering reservations with catering reservation code, catering reservation name, catering category, hospitality management owner, catering reservation status, catering reservation number, catering reservation date, catering guest count.
- Catering Rooms / Tables: Manages catering rooms / tables with catering roomortable code, catering roomortable name, catering category, hospitality management owner, catering roomortable status, catering unit code, catering capacity, catering availability.
- Catering Service Orders: Manages catering service orders with catering serviceorder code, catering serviceorder name, catering category, hospitality management owner, catering serviceorder status, catering order number, catering order type, catering order value.
- Catering Bills: Manages catering bills with catering bill code, catering bill name, catering category, hospitality management owner, catering bill status, catering bill number, catering amount, catering payment status.
- Confirm Reservation: Supports workflow steps such as Select Guest, Assign Room Or Table, Capture Advance, Confirm Reservation.
- Serve Order: Supports workflow steps such as Open Service Order, Assign Staff, Update Kitchen Status, Mark Served.
- Close Guest Bill: Supports workflow steps such as Add Services, Apply Taxes, Collect Payment, Print Bill.
- Reports: Provides summary views for Catering Guests, Catering Reservations, Catering Rooms / Tables, Catering Service Orders, and Catering Bills and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

## Domain Entities

- Catering Guests: Catering Guest Code, Catering Guest Name, Catering Category, Hospitality Management Owner, Catering Guest Status, Catering Guest Code, Catering Phone Number, Catering Guest Type
- Catering Reservations: Catering Reservation Code, Catering Reservation Name, Catering Category, Hospitality Management Owner, Catering Reservation Status, Catering Reservation Number, Catering Reservation Date, Catering Guest Count
- Catering Rooms / Tables: Catering RoomOrTable Code, Catering RoomOrTable Name, Catering Category, Hospitality Management Owner, Catering RoomOrTable Status, Catering Unit Code, Catering Capacity, Catering Availability
- Catering Service Orders: Catering ServiceOrder Code, Catering ServiceOrder Name, Catering Category, Hospitality Management Owner, Catering ServiceOrder Status, Catering Order Number, Catering Order Type, Catering Order Value
- Catering Bills: Catering Bill Code, Catering Bill Name, Catering Category, Hospitality Management Owner, Catering Bill Status, Catering Bill Number, Catering Amount, Catering Payment Status

## Domain Workflows

- Confirm Reservation: Select Guest -> Assign Room Or Table -> Capture Advance -> Confirm Reservation
- Serve Order: Open Service Order -> Assign Staff -> Update Kitchen Status -> Mark Served
- Close Guest Bill: Add Services -> Apply Taxes -> Collect Payment -> Print Bill

## Dashboard Statistics

- Active Guests
- Today Reservations
- Open Orders
- Pending Bills

## Unique Domain Features

- Confirm Reservation: Confirm Reservation for catering management with clear steps, ownership, and audit-ready status updates.
- Serve Order: Serve Order for catering management with clear steps, ownership, and audit-ready status updates.
- Close Guest Bill: Close Guest Bill for catering management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Confirm Reservation, Serve Order, Close Guest Bill


---

# ER Diagram

This ER diagram describes the main database relationships for Catering Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Catering Guests, Catering Reservations, Catering Rooms / Tables, Catering Service Orders, Catering Bills. Key fields include Catering Guests with Catering Guest Code, Catering Guest Name, Catering Category, Hospitality Management Owner, Catering Guest Status, Catering Guest Code, Catering Phone Number, Catering Guest Type; Catering Reservations with Catering Reservation Code, Catering Reservation Name, Catering Category, Hospitality Management Owner, Catering Reservation Status, Catering Reservation Number, Catering Reservation Date, Catering Guest Count; Catering Rooms / Tables with Catering RoomOrTable Code, Catering RoomOrTable Name, Catering Category, Hospitality Management Owner, Catering RoomOrTable Status, Catering Unit Code, Catering Capacity, Catering Availability; Catering Service Orders with Catering ServiceOrder Code, Catering ServiceOrder Name, Catering Category, Hospitality Management Owner, Catering ServiceOrder Status, Catering Order Number, Catering Order Type, Catering Order Value; Catering Bills with Catering Bill Code, Catering Bill Name, Catering Category, Hospitality Management Owner, Catering Bill Status, Catering Bill Number, Catering Amount, Catering Payment Status.

## Entity Field Summary

- Catering Guests: Catering Guest Code, Catering Guest Name, Catering Category, Hospitality Management Owner, Catering Guest Status, Catering Guest Code, Catering Phone Number, Catering Guest Type
- Catering Reservations: Catering Reservation Code, Catering Reservation Name, Catering Category, Hospitality Management Owner, Catering Reservation Status, Catering Reservation Number, Catering Reservation Date, Catering Guest Count
- Catering Rooms / Tables: Catering RoomOrTable Code, Catering RoomOrTable Name, Catering Category, Hospitality Management Owner, Catering RoomOrTable Status, Catering Unit Code, Catering Capacity, Catering Availability
- Catering Service Orders: Catering ServiceOrder Code, Catering ServiceOrder Name, Catering Category, Hospitality Management Owner, Catering ServiceOrder Status, Catering Order Number, Catering Order Type, Catering Order Value
- Catering Bills: Catering Bill Code, Catering Bill Name, Catering Category, Hospitality Management Owner, Catering Bill Status, Catering Bill Number, Catering Amount, Catering Payment Status


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Catering Guests]
  ManageWorkflow[Run Confirm Reservation]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as PostgreSQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Catering Guests
  UI->>API: POST /api/domain/CateringGuest
  API->>DB: Save CateringGuest
  API-->>UI: Created response
```


---

# API Documentation

The backend exposes REST APIs for Catering Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/CateringGuest` | List Catering Guests |
| POST | `/api/domain/CateringGuest` | Create Catering Guests entry |
| GET | `/api/domain/CateringReservation` | List Catering Reservations |
| POST | `/api/domain/CateringReservation` | Create Catering Reservations entry |
| GET | `/api/domain/CateringRoomOrTable` | List Catering Rooms / Tables |
| POST | `/api/domain/CateringRoomOrTable` | Create Catering Rooms / Tables entry |
| GET | `/api/domain/CateringServiceOrder` | List Catering Service Orders |
| POST | `/api/domain/CateringServiceOrder` | Create Catering Service Orders entry |
| GET | `/api/domain/CateringBill` | List Catering Bills |
| POST | `/api/domain/CateringBill` | Create Catering Bills entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Active Guests, Today Reservations, Open Orders, and Pending Bills are shown |
| TC-004 | Create CateringGuest | Open Catering Guests page and submit valid form | New CateringGuest entry is created |
| TC-005 | Edit record | Update an existing Catering Guests item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Catering Guests | Search by domain fields | Matching Catering Guests are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Confirm Reservation, Serve Order, Close Guest Bill.


---

# Future Scope

Catering Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for PostgreSQL.
- Add approval workflows for important Confirm Reservation actions.

## Domain-Specific Enhancements

- Confirm Reservation: Confirm Reservation for catering management with clear steps, ownership, and audit-ready status updates.
- Serve Order: Serve Order for catering management with clear steps, ownership, and audit-ready status updates.
- Close Guest Bill: Close Guest Bill for catering management with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Catering Management System provides a complete full-stack management project for the catering domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Catering Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

