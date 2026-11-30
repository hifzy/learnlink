LearnLink - Tutor Booking API

A backend API that helps students find a tutor and book a lesson, without calling or meeting the tutor physically.

## Problem

Students struggle to find tutors, confirm name and time. No record of bookings, so two students can book the same tutor at the same time.

## Solution

Students can view tutors, see subject & tutors, and book a lesson at a date and time. Past date and duplicate bookings are also rejected.

## How It Works

1. Admin adds tutor - e.g. Mr. Musa, Mathematics
2. Student books Mr. Musa for Monday 10am
3. System saves booking
4. Another student tries same time - system rejects it
5. Student can view and cancel bookings
6. Tutors are also identified by their unique ID

## Technologies Used

| Tech                 | Use                        |
| -------------------- | -------------------------- |
| Node.js + Express.js | Backend / APIs             |
| MongoDB + Mongoose   | Database                   |
| JavaScript           | Language                   |
| Resend               | Booking confirmation email |
| Postman              | Testing                    |
| dotenv               | Environment variables      |

## How to Run

```bash
npm install
npm start
all end points are listed in postman_collection.json
```
