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
