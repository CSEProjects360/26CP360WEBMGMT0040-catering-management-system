export const projectConfig: any = {
  "projectName": "catering-management-system",
  "displayName": "Catering Management",
  "shortDescription": "Catering Management for hospitality management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready catering management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Hospitality Admin",
    "Front Desk",
    "Service Staff",
    "Kitchen Manager"
  ],
  "useCases": [
    "Manage catering guests for Catering Management",
    "Track catering reservations and operational ownership",
    "Run confirm reservation workflow",
    "Generate catering reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "ConciergeBell",
    "heroTitle": "Catering Management Workspace",
    "heroSubtitle": "Catering Management workspace for catering guests, catering reservations, catering rooms / tables, catering service orders, guided workflows, reports, and audit history.",
    "vectorTitle": "Catering Management vector dashboard",
    "vectorMotifs": [
      "Catering Guests",
      "Catering Reservations",
      "Catering Rooms / Tables",
      "Catering Service Orders",
      "Catering Bills"
    ],
    "badge": "Hospitality Major Project",
    "vectorStyle": "hospitality-vector"
  },
  "sidebarGroups": [
    {
      "group": "Guest Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "Hotel",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Catering Guests",
          "icon": "UsersRound",
          "route": "/catering-guests",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Catering Reservations",
          "icon": "CalendarCheck",
          "route": "/catering-reservations",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Catering Rooms / Tables",
          "icon": "DoorOpen",
          "route": "/catering-rooms-tables",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Catering Service Orders",
          "icon": "Utensils",
          "route": "/catering-service-orders",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Catering Bills",
          "icon": "ReceiptText",
          "route": "/catering-bills",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Confirm Reservation",
          "icon": "BellRing",
          "route": "/catering-workflows/confirm-reservation",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Serve Order",
          "icon": "BellRing",
          "route": "/catering-workflows/serve-order",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Close Guest Bill",
          "icon": "BellRing",
          "route": "/catering-workflows/close-guest-bill",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "Star",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "CateringGuest",
      "plural": "Catering Guests",
      "route": "/catering-guests",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "guestCode",
          "label": "Catering Guest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Catering Guest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Catering Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Hospitality Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Catering Guest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "guestCode",
          "label": "Catering Guest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Catering Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guestType",
          "label": "Catering Guest Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Catering Guests",
        "createAction": "Add Catering Guest",
        "intro": "Catering Management uses catering guests to handle catering operations with domain-specific tracking.",
        "searchPlaceholder": "Search catering guests by code, name, category, owner, or status...",
        "emptyState": "No catering guests have been added yet.",
        "successMessage": "Catering Guest saved successfully.",
        "validationMessage": "Please enter valid catering guests details."
      },
      "seed": [
        {
          "guestCode": "CG-2026-0001",
          "name": "Aarav Sharma",
          "category": "Catering Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "phone": "+91 9800000000",
          "guestType": "Catering Operations",
          "title": "Catering Food Order"
        },
        {
          "guestCode": "CG-2026-0002",
          "name": "Diya Patel",
          "category": "Catering Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "phone": "+91 9800013791",
          "guestType": "Catering Service",
          "title": "Catering Room Service Request"
        },
        {
          "guestCode": "CG-2026-0003",
          "name": "Rohan Mehta",
          "category": "Catering Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "phone": "+91 9800027582",
          "guestType": "Catering Review",
          "title": "Catering Table Booking"
        },
        {
          "guestCode": "CG-2026-0004",
          "name": "Ananya Rao",
          "category": "Catering Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "phone": "+91 9800041373",
          "guestType": "Catering Support",
          "title": "Catering Guest Stay"
        },
        {
          "guestCode": "CG-2026-0005",
          "name": "Kabir Singh",
          "category": "Catering Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "phone": "+91 9800055164",
          "guestType": "Catering Operations",
          "title": "Catering Food Order"
        },
        {
          "guestCode": "CG-2026-0006",
          "name": "Isha Nair",
          "category": "Catering Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "phone": "+91 9800068955",
          "guestType": "Catering Service",
          "title": "Catering Room Service Request"
        },
        {
          "guestCode": "CG-2026-0007",
          "name": "Arjun Verma",
          "category": "Catering Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "phone": "+91 9800082746",
          "guestType": "Catering Review",
          "title": "Catering Table Booking"
        },
        {
          "guestCode": "CG-2026-0008",
          "name": "Meera Iyer",
          "category": "Catering Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "phone": "+91 9800096537",
          "guestType": "Catering Support",
          "title": "Catering Guest Stay"
        },
        {
          "guestCode": "CG-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Catering Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "phone": "+91 9800110328",
          "guestType": "Catering Operations",
          "title": "Catering Food Order"
        },
        {
          "guestCode": "CG-2026-0010",
          "name": "Sara Khan",
          "category": "Catering Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "phone": "+91 9800124119",
          "guestType": "Catering Service",
          "title": "Catering Room Service Request"
        }
      ]
    },
    {
      "name": "CateringReservation",
      "plural": "Catering Reservations",
      "route": "/catering-reservations",
      "icon": "CalendarCheck",
      "fields": [
        {
          "name": "reservationCode",
          "label": "Catering Reservation Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Catering Reservation Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Catering Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Hospitality Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Catering Reservation Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "reservationNo",
          "label": "Catering Reservation Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reservationDate",
          "label": "Catering Reservation Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guestCount",
          "label": "Catering Guest Count",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Catering Reservations",
        "createAction": "Manage Catering Reservation",
        "intro": "Catering Management uses catering reservations to handle catering operations with domain-specific tracking.",
        "searchPlaceholder": "Search catering reservations by code, name, category, owner, or status...",
        "emptyState": "No catering reservations have been added yet.",
        "successMessage": "Catering Reservation saved successfully.",
        "validationMessage": "Please enter valid catering reservations details."
      },
      "seed": [
        {
          "reservationCode": "CR-2026-0001",
          "name": "Aarav Sharma",
          "category": "Catering Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "reservationNo": "CR-2026-0001",
          "reservationDate": "2026-05-01",
          "guestCount": 14,
          "title": "Catering Food Order"
        },
        {
          "reservationCode": "CR-2026-0002",
          "name": "Diya Patel",
          "category": "Catering Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "reservationNo": "CR-2026-0002",
          "reservationDate": "2026-05-02",
          "guestCount": 21,
          "title": "Catering Room Service Request"
        },
        {
          "reservationCode": "CR-2026-0003",
          "name": "Rohan Mehta",
          "category": "Catering Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "reservationNo": "CR-2026-0003",
          "reservationDate": "2026-05-03",
          "guestCount": 28,
          "title": "Catering Table Booking"
        },
        {
          "reservationCode": "CR-2026-0004",
          "name": "Ananya Rao",
          "category": "Catering Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "reservationNo": "CR-2026-0004",
          "reservationDate": "2026-05-04",
          "guestCount": 35,
          "title": "Catering Guest Stay"
        },
        {
          "reservationCode": "CR-2026-0005",
          "name": "Kabir Singh",
          "category": "Catering Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "reservationNo": "CR-2026-0005",
          "reservationDate": "2026-05-05",
          "guestCount": 42,
          "title": "Catering Food Order"
        },
        {
          "reservationCode": "CR-2026-0006",
          "name": "Isha Nair",
          "category": "Catering Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "reservationNo": "CR-2026-0006",
          "reservationDate": "2026-05-06",
          "guestCount": 49,
          "title": "Catering Room Service Request"
        }
      ]
    },
    {
      "name": "CateringRoomOrTable",
      "plural": "Catering Rooms / Tables",
      "route": "/catering-rooms-tables",
      "icon": "DoorOpen",
      "fields": [
        {
          "name": "roomOrTableCode",
          "label": "Catering RoomOrTable Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Catering RoomOrTable Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Catering Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Hospitality Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Catering RoomOrTable Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "unitCode",
          "label": "Catering Unit Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "capacity",
          "label": "Catering Capacity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "availability",
          "label": "Catering Availability",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Catering Rooms / Tables",
        "createAction": "Manage Catering RoomOrTable",
        "intro": "Catering Management uses catering rooms / tables to handle catering operations with domain-specific tracking.",
        "searchPlaceholder": "Search catering rooms / tables by code, name, category, owner, or status...",
        "emptyState": "No catering rooms / tables have been added yet.",
        "successMessage": "Catering Room Or Table saved successfully.",
        "validationMessage": "Please enter valid catering rooms / tables details."
      },
      "seed": [
        {
          "roomOrTableCode": "CR/T-2026-0001",
          "name": "Aarav Sharma",
          "category": "Catering Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "unitCode": "CR/T-2026-0001",
          "capacity": "Pune",
          "availability": "Active",
          "title": "Catering Food Order"
        },
        {
          "roomOrTableCode": "CR/T-2026-0002",
          "name": "Diya Patel",
          "category": "Catering Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "unitCode": "CR/T-2026-0002",
          "capacity": "Mumbai",
          "availability": "Pending Review",
          "title": "Catering Room Service Request"
        },
        {
          "roomOrTableCode": "CR/T-2026-0003",
          "name": "Rohan Mehta",
          "category": "Catering Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "unitCode": "CR/T-2026-0003",
          "capacity": "Bengaluru",
          "availability": "Approved",
          "title": "Catering Table Booking"
        },
        {
          "roomOrTableCode": "CR/T-2026-0004",
          "name": "Ananya Rao",
          "category": "Catering Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "unitCode": "CR/T-2026-0004",
          "capacity": "Hyderabad",
          "availability": "In Progress",
          "title": "Catering Guest Stay"
        },
        {
          "roomOrTableCode": "CR/T-2026-0005",
          "name": "Kabir Singh",
          "category": "Catering Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "unitCode": "CR/T-2026-0005",
          "capacity": "Ahmedabad",
          "availability": "Closed",
          "title": "Catering Food Order"
        },
        {
          "roomOrTableCode": "CR/T-2026-0006",
          "name": "Isha Nair",
          "category": "Catering Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "unitCode": "CR/T-2026-0006",
          "capacity": "Jaipur",
          "availability": "Escalated",
          "title": "Catering Room Service Request"
        }
      ]
    },
    {
      "name": "CateringServiceOrder",
      "plural": "Catering Service Orders",
      "route": "/catering-service-orders",
      "icon": "Utensils",
      "fields": [
        {
          "name": "serviceOrderCode",
          "label": "Catering ServiceOrder Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Catering ServiceOrder Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Catering Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Hospitality Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Catering ServiceOrder Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderNo",
          "label": "Catering Order Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderType",
          "label": "Catering Order Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderValue",
          "label": "Catering Order Value",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Catering Service Orders",
        "createAction": "Manage Catering ServiceOrder",
        "intro": "Catering Management uses catering service orders to handle catering operations with domain-specific tracking.",
        "searchPlaceholder": "Search catering service orders by code, name, category, owner, or status...",
        "emptyState": "No catering service orders have been added yet.",
        "successMessage": "Catering Service Order saved successfully.",
        "validationMessage": "Please enter valid catering service orders details."
      },
      "seed": [
        {
          "serviceOrderCode": "CSO-2026-0001",
          "name": "Aarav Sharma",
          "category": "Catering Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "orderNo": "CSO-2026-0001",
          "orderType": "Catering Operations",
          "orderValue": 1250,
          "title": "Catering Food Order"
        },
        {
          "serviceOrderCode": "CSO-2026-0002",
          "name": "Diya Patel",
          "category": "Catering Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "orderNo": "CSO-2026-0002",
          "orderType": "Catering Service",
          "orderValue": 2500,
          "title": "Catering Room Service Request"
        },
        {
          "serviceOrderCode": "CSO-2026-0003",
          "name": "Rohan Mehta",
          "category": "Catering Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "orderNo": "CSO-2026-0003",
          "orderType": "Catering Review",
          "orderValue": 3750,
          "title": "Catering Table Booking"
        },
        {
          "serviceOrderCode": "CSO-2026-0004",
          "name": "Ananya Rao",
          "category": "Catering Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "orderNo": "CSO-2026-0004",
          "orderType": "Catering Support",
          "orderValue": 5000,
          "title": "Catering Guest Stay"
        },
        {
          "serviceOrderCode": "CSO-2026-0005",
          "name": "Kabir Singh",
          "category": "Catering Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "orderNo": "CSO-2026-0005",
          "orderType": "Catering Operations",
          "orderValue": 6250,
          "title": "Catering Food Order"
        },
        {
          "serviceOrderCode": "CSO-2026-0006",
          "name": "Isha Nair",
          "category": "Catering Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "orderNo": "CSO-2026-0006",
          "orderType": "Catering Service",
          "orderValue": 7500,
          "title": "Catering Room Service Request"
        }
      ]
    },
    {
      "name": "CateringBill",
      "plural": "Catering Bills",
      "route": "/catering-bills",
      "icon": "ReceiptText",
      "fields": [
        {
          "name": "billCode",
          "label": "Catering Bill Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Catering Bill Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Catering Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Hospitality Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Catering Bill Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "billNo",
          "label": "Catering Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Catering Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Catering Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Catering Bills",
        "createAction": "Manage Catering Bill",
        "intro": "Catering Management uses catering bills to handle catering operations with domain-specific tracking.",
        "searchPlaceholder": "Search catering bills by code, name, category, owner, or status...",
        "emptyState": "No catering bills have been added yet.",
        "successMessage": "Catering Bill saved successfully.",
        "validationMessage": "Please enter valid catering bills details."
      },
      "seed": [
        {
          "billCode": "CB-2026-0001",
          "name": "Aarav Sharma",
          "category": "Catering Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "billNo": "CB-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Catering Food Order"
        },
        {
          "billCode": "CB-2026-0002",
          "name": "Diya Patel",
          "category": "Catering Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "billNo": "CB-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Catering Room Service Request"
        },
        {
          "billCode": "CB-2026-0003",
          "name": "Rohan Mehta",
          "category": "Catering Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "billNo": "CB-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Catering Table Booking"
        },
        {
          "billCode": "CB-2026-0004",
          "name": "Ananya Rao",
          "category": "Catering Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "billNo": "CB-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Catering Guest Stay"
        },
        {
          "billCode": "CB-2026-0005",
          "name": "Kabir Singh",
          "category": "Catering Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "billNo": "CB-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Catering Food Order"
        },
        {
          "billCode": "CB-2026-0006",
          "name": "Isha Nair",
          "category": "Catering Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "billNo": "CB-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Catering Room Service Request"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "ConfirmReservation",
      "label": "Confirm Reservation",
      "description": "Confirm Reservation for catering management with clear steps, ownership, and audit-ready status updates.",
      "route": "/catering-workflows/confirm-reservation",
      "steps": [
        "Select Guest",
        "Assign Room Or Table",
        "Capture Advance",
        "Confirm Reservation"
      ],
      "actions": [
        "Select Guest",
        "Assign Room Or Table",
        "Capture Advance",
        "Confirm Reservation"
      ],
      "serviceMethod": "confirmReservation",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ServeOrder",
      "label": "Serve Order",
      "description": "Serve Order for catering management with clear steps, ownership, and audit-ready status updates.",
      "route": "/catering-workflows/serve-order",
      "steps": [
        "Open Service Order",
        "Assign Staff",
        "Update Kitchen Status",
        "Mark Served"
      ],
      "actions": [
        "Open Service Order",
        "Assign Staff",
        "Update Kitchen Status",
        "Mark Served"
      ],
      "serviceMethod": "serveOrder",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "CloseGuestBill",
      "label": "Close Guest Bill",
      "description": "Close Guest Bill for catering management with clear steps, ownership, and audit-ready status updates.",
      "route": "/catering-workflows/close-guest-bill",
      "steps": [
        "Add Services",
        "Apply Taxes",
        "Collect Payment",
        "Print Bill"
      ],
      "actions": [
        "Add Services",
        "Apply Taxes",
        "Collect Payment",
        "Print Bill"
      ],
      "serviceMethod": "closeGuestBill",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "hospitality-catering",
    "sidebarTitle": "Catering Management for hospitality management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "catering-management",
    "displayName": "Catering Management",
    "domain": "hospitality",
    "designTemplateId": "hospitality-sidebar-ops",
    "designTemplateName": "Catering Management Sidebar Ops",
    "style": "hospitality-major-project",
    "styleDescription": "Catering Management layout with hospitality-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#9f1239",
      "accent": "#f59e0b",
      "background": "#fff1f2",
      "surface": "#ffffff",
      "muted": "#fecdd3",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "hospitality-vector",
    "vectorFamily": "hospitality-catering",
    "illustration": {
      "title": "Catering Management visual",
      "motifs": [
        "Catering Guests",
        "Catering Reservations",
        "Catering Rooms / Tables",
        "Catering Service Orders"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Catering Management Command Center",
  "dashboardIntro": "Catering Management shows catering guests, catering reservations, catering rooms / tables, catering service orders, workflows, alerts, and reports.",
  "workflowPanelTitle": "Catering Management Workflow Board",
  "tableSearchPlaceholder": "Search catering guests, catering reservations, catering rooms / tables...",
  "emptyState": "No catering guests found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "Hotel",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/catering-guests",
      "label": "Catering Guests",
      "icon": "UsersRound",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/catering-reservations",
      "label": "Catering Reservations",
      "icon": "CalendarCheck",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/catering-rooms-tables",
      "label": "Catering Rooms / Tables",
      "icon": "DoorOpen",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/catering-service-orders",
      "label": "Catering Service Orders",
      "icon": "Utensils",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/catering-bills",
      "label": "Catering Bills",
      "icon": "ReceiptText",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/catering-workflows/confirm-reservation",
      "label": "Confirm Reservation",
      "icon": "BellRing",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/catering-workflows/serve-order",
      "label": "Serve Order",
      "icon": "BellRing",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/catering-workflows/close-guest-bill",
      "label": "Close Guest Bill",
      "icon": "BellRing",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "Star",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Guest Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:CateringGuest",
      "title": "Active Guests",
      "helper": "count metric from CateringGuest",
      "sourceEntity": "CateringGuest",
      "metric": "count",
      "value": "14"
    },
    {
      "key": "domain:CateringReservation",
      "title": "Today Reservations",
      "helper": "pendingCount metric from CateringReservation",
      "sourceEntity": "CateringReservation",
      "metric": "pendingCount",
      "value": "12"
    },
    {
      "key": "domain:CateringRoomOrTable",
      "title": "Open Orders",
      "helper": "sumValue metric from CateringRoomOrTable",
      "sourceEntity": "CateringRoomOrTable",
      "metric": "sumValue",
      "value": "22"
    },
    {
      "key": "domain:CateringServiceOrder",
      "title": "Pending Bills",
      "helper": "todayCount metric from CateringServiceOrder",
      "sourceEntity": "CateringServiceOrder",
      "metric": "todayCount",
      "value": "15"
    }
  ],
  "domainModules": [
    {
      "title": "Catering Guests",
      "description": "Catering Guests module with Catering Guest Code, Catering Guest Name, Catering Category, Hospitality Management Owner.",
      "metric": "18",
      "tone": "blue"
    },
    {
      "title": "Catering Reservations",
      "description": "Catering Reservations module with Catering Reservation Code, Catering Reservation Name, Catering Category, Hospitality Management Owner.",
      "metric": "14",
      "tone": "emerald"
    },
    {
      "title": "Catering Rooms / Tables",
      "description": "Catering Rooms / Tables module with Catering RoomOrTable Code, Catering RoomOrTable Name, Catering Category, Hospitality Management Owner.",
      "metric": "36",
      "tone": "amber"
    },
    {
      "title": "Catering Service Orders",
      "description": "Catering Service Orders module with Catering ServiceOrder Code, Catering ServiceOrder Name, Catering Category, Hospitality Management Owner.",
      "metric": "27",
      "tone": "rose"
    },
    {
      "title": "Catering Bills",
      "description": "Catering Bills module with Catering Bill Code, Catering Bill Name, Catering Category, Hospitality Management Owner.",
      "metric": "15",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Guest",
    "Assign Room Or Table",
    "Capture Advance",
    "Confirm Reservation"
  ],
  "quickActions": [
    "Confirm Reservation",
    "Serve Order",
    "Close Guest Bill"
  ],
  "insightPanels": [
    {
      "title": "Confirm Reservation",
      "value": "20",
      "description": "Confirm Reservation for catering management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Serve Order",
      "value": "10",
      "description": "Serve Order for catering management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Close Guest Bill",
      "value": "11",
      "description": "Close Guest Bill for catering management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "guestCode",
      "label": "Catering Guest Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Catering Guest Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Catering Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Hospitality Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Catering Guest Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "guestCode",
      "label": "Catering Guest Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "phone",
      "label": "Catering Phone Number",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "guestType",
      "label": "Catering Guest Type",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending",
        "Approved",
        "Closed"
      ]
    }
  ],
  "recordPage": {
    "entityName": "CateringGuest",
    "title": "Catering Guests",
    "route": "/catering-guests",
    "createAction": "Add Catering Guest",
    "intro": "Catering Management uses catering guests to handle catering operations with domain-specific tracking.",
    "searchPlaceholder": "Search catering guests by code, name, category, owner, or status...",
    "emptyState": "No catering guests have been added yet.",
    "fields": [
      {
        "name": "guestCode",
        "label": "Catering Guest Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Catering Guest Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Catering Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Hospitality Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Catering Guest Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "guestCode",
        "label": "Catering Guest Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "phone",
        "label": "Catering Phone Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "guestType",
        "label": "Catering Guest Type",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "guestCode",
        "label": "Catering Guest Code"
      },
      {
        "key": "name",
        "label": "Catering Guest Name"
      },
      {
        "key": "category",
        "label": "Catering Category"
      },
      {
        "key": "ownerName",
        "label": "Hospitality Management Owner"
      },
      {
        "key": "status",
        "label": "Catering Guest Status"
      },
      {
        "key": "guestCode",
        "label": "Catering Guest Code"
      },
      {
        "key": "phone",
        "label": "Catering Phone Number"
      },
      {
        "key": "guestType",
        "label": "Catering Guest Type"
      }
    ]
  },
  "transactionPage": {
    "entityName": "CateringReservation",
    "title": "Catering Reservations",
    "route": "/catering-reservations",
    "createAction": "Manage Catering Reservation",
    "intro": "Catering Management uses catering reservations to handle catering operations with domain-specific tracking.",
    "searchPlaceholder": "Search catering reservations by code, name, category, owner, or status...",
    "emptyState": "No catering reservations have been added yet.",
    "fields": [
      {
        "name": "reservationCode",
        "label": "Catering Reservation Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Catering Reservation Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Catering Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Hospitality Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Catering Reservation Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "reservationNo",
        "label": "Catering Reservation Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "reservationDate",
        "label": "Catering Reservation Date",
        "type": "date",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "guestCount",
        "label": "Catering Guest Count",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "reservationCode",
        "label": "Catering Reservation Code"
      },
      {
        "key": "name",
        "label": "Catering Reservation Name"
      },
      {
        "key": "category",
        "label": "Catering Category"
      },
      {
        "key": "ownerName",
        "label": "Hospitality Management Owner"
      },
      {
        "key": "status",
        "label": "Catering Reservation Status"
      },
      {
        "key": "reservationNo",
        "label": "Catering Reservation Number"
      },
      {
        "key": "reservationDate",
        "label": "Catering Reservation Date"
      },
      {
        "key": "guestCount",
        "label": "Catering Guest Count"
      }
    ]
  },
  "entityPages": {
    "CateringGuest": {
      "entityName": "CateringGuest",
      "title": "Catering Guests",
      "route": "/catering-guests",
      "createAction": "Add Catering Guest",
      "intro": "Catering Management uses catering guests to handle catering operations with domain-specific tracking.",
      "searchPlaceholder": "Search catering guests by code, name, category, owner, or status...",
      "emptyState": "No catering guests have been added yet.",
      "fields": [
        {
          "name": "guestCode",
          "label": "Catering Guest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Catering Guest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Catering Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Hospitality Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Catering Guest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "guestCode",
          "label": "Catering Guest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Catering Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guestType",
          "label": "Catering Guest Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "guestCode",
          "label": "Catering Guest Code"
        },
        {
          "key": "name",
          "label": "Catering Guest Name"
        },
        {
          "key": "category",
          "label": "Catering Category"
        },
        {
          "key": "ownerName",
          "label": "Hospitality Management Owner"
        },
        {
          "key": "status",
          "label": "Catering Guest Status"
        },
        {
          "key": "guestCode",
          "label": "Catering Guest Code"
        },
        {
          "key": "phone",
          "label": "Catering Phone Number"
        },
        {
          "key": "guestType",
          "label": "Catering Guest Type"
        }
      ]
    },
    "CateringReservation": {
      "entityName": "CateringReservation",
      "title": "Catering Reservations",
      "route": "/catering-reservations",
      "createAction": "Manage Catering Reservation",
      "intro": "Catering Management uses catering reservations to handle catering operations with domain-specific tracking.",
      "searchPlaceholder": "Search catering reservations by code, name, category, owner, or status...",
      "emptyState": "No catering reservations have been added yet.",
      "fields": [
        {
          "name": "reservationCode",
          "label": "Catering Reservation Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Catering Reservation Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Catering Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Hospitality Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Catering Reservation Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "reservationNo",
          "label": "Catering Reservation Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reservationDate",
          "label": "Catering Reservation Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guestCount",
          "label": "Catering Guest Count",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "reservationCode",
          "label": "Catering Reservation Code"
        },
        {
          "key": "name",
          "label": "Catering Reservation Name"
        },
        {
          "key": "category",
          "label": "Catering Category"
        },
        {
          "key": "ownerName",
          "label": "Hospitality Management Owner"
        },
        {
          "key": "status",
          "label": "Catering Reservation Status"
        },
        {
          "key": "reservationNo",
          "label": "Catering Reservation Number"
        },
        {
          "key": "reservationDate",
          "label": "Catering Reservation Date"
        },
        {
          "key": "guestCount",
          "label": "Catering Guest Count"
        }
      ]
    },
    "CateringRoomOrTable": {
      "entityName": "CateringRoomOrTable",
      "title": "Catering Rooms / Tables",
      "route": "/catering-rooms-tables",
      "createAction": "Manage Catering RoomOrTable",
      "intro": "Catering Management uses catering rooms / tables to handle catering operations with domain-specific tracking.",
      "searchPlaceholder": "Search catering rooms / tables by code, name, category, owner, or status...",
      "emptyState": "No catering rooms / tables have been added yet.",
      "fields": [
        {
          "name": "roomOrTableCode",
          "label": "Catering RoomOrTable Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Catering RoomOrTable Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Catering Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Hospitality Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Catering RoomOrTable Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "unitCode",
          "label": "Catering Unit Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "capacity",
          "label": "Catering Capacity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "availability",
          "label": "Catering Availability",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "roomOrTableCode",
          "label": "Catering RoomOrTable Code"
        },
        {
          "key": "name",
          "label": "Catering RoomOrTable Name"
        },
        {
          "key": "category",
          "label": "Catering Category"
        },
        {
          "key": "ownerName",
          "label": "Hospitality Management Owner"
        },
        {
          "key": "status",
          "label": "Catering RoomOrTable Status"
        },
        {
          "key": "unitCode",
          "label": "Catering Unit Code"
        },
        {
          "key": "capacity",
          "label": "Catering Capacity"
        },
        {
          "key": "availability",
          "label": "Catering Availability"
        }
      ]
    },
    "CateringServiceOrder": {
      "entityName": "CateringServiceOrder",
      "title": "Catering Service Orders",
      "route": "/catering-service-orders",
      "createAction": "Manage Catering ServiceOrder",
      "intro": "Catering Management uses catering service orders to handle catering operations with domain-specific tracking.",
      "searchPlaceholder": "Search catering service orders by code, name, category, owner, or status...",
      "emptyState": "No catering service orders have been added yet.",
      "fields": [
        {
          "name": "serviceOrderCode",
          "label": "Catering ServiceOrder Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Catering ServiceOrder Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Catering Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Hospitality Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Catering ServiceOrder Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderNo",
          "label": "Catering Order Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderType",
          "label": "Catering Order Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderValue",
          "label": "Catering Order Value",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "serviceOrderCode",
          "label": "Catering ServiceOrder Code"
        },
        {
          "key": "name",
          "label": "Catering ServiceOrder Name"
        },
        {
          "key": "category",
          "label": "Catering Category"
        },
        {
          "key": "ownerName",
          "label": "Hospitality Management Owner"
        },
        {
          "key": "status",
          "label": "Catering ServiceOrder Status"
        },
        {
          "key": "orderNo",
          "label": "Catering Order Number"
        },
        {
          "key": "orderType",
          "label": "Catering Order Type"
        },
        {
          "key": "orderValue",
          "label": "Catering Order Value"
        }
      ]
    },
    "CateringBill": {
      "entityName": "CateringBill",
      "title": "Catering Bills",
      "route": "/catering-bills",
      "createAction": "Manage Catering Bill",
      "intro": "Catering Management uses catering bills to handle catering operations with domain-specific tracking.",
      "searchPlaceholder": "Search catering bills by code, name, category, owner, or status...",
      "emptyState": "No catering bills have been added yet.",
      "fields": [
        {
          "name": "billCode",
          "label": "Catering Bill Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Catering Bill Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Catering Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Hospitality Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Catering Bill Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "billNo",
          "label": "Catering Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Catering Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Catering Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "billCode",
          "label": "Catering Bill Code"
        },
        {
          "key": "name",
          "label": "Catering Bill Name"
        },
        {
          "key": "category",
          "label": "Catering Category"
        },
        {
          "key": "ownerName",
          "label": "Hospitality Management Owner"
        },
        {
          "key": "status",
          "label": "Catering Bill Status"
        },
        {
          "key": "billNo",
          "label": "Catering Bill Number"
        },
        {
          "key": "amount",
          "label": "Catering Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Catering Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready catering management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage catering guests for Catering Management, Track catering reservations and operational ownership, Run confirm reservation workflow, Generate catering reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Catering Management domain modelling, Hospitality Management CRUD and dashboard design, Catering workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Catering Management needs a focused system for catering guests, catering reservations, catering rooms / tables, catering service orders, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Catering Management domain modelling",
      "Hospitality Management CRUD and dashboard design",
      "Catering workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  }
};
