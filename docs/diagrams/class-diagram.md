# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class CateringGuest {
    +guestCode
    +name
    +category
    +ownerName
    +status
    +guestCode
  }
  class CateringReservation {
    +reservationCode
    +name
    +category
    +ownerName
    +status
    +reservationNo
  }
  class CateringRoomOrTable {
    +roomOrTableCode
    +name
    +category
    +ownerName
    +status
    +unitCode
  }
  class CateringServiceOrder {
    +serviceOrderCode
    +name
    +category
    +ownerName
    +status
    +orderNo
  }
  class CateringBill {
    +billCode
    +name
    +category
    +ownerName
    +status
    +billNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  CateringGuest --> CateringReservation
  CateringGuest --> CateringRoomOrTable
  CateringGuest --> CateringServiceOrder
  CateringGuest --> CateringBill
  User --> AuditLog
```
