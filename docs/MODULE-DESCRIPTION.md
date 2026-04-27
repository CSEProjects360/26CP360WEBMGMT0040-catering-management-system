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
