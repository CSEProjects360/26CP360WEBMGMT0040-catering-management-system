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
