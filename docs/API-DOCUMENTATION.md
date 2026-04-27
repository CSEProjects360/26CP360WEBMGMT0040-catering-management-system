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
