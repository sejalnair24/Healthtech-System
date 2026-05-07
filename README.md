HealthTech Prescription Management System

The HealthTech Prescription Management System is a backend-driven web application developed using Node.js, Express.js, and SQLite3 following the MVC (Model-View-Controller) architecture pattern.

The system provides secure authentication and role-based authorization for two types of users:

 Doctor
 Patient/User

Doctors can create, update, and manage prescriptions for patients, while patients can securely view only their assigned prescriptions.

Technologies Used

  Node.js
  Express.js
  SQLite3
  JWT Authentication
  bcryptjs
  MVC Architecture
  Postman
  DBeaver



 Features

 Doctor Features

  Doctor Login
  Create Prescription
  Update Prescription
  View Own Prescriptions

  Patient Features

  Patient Registration
  Patient Login
  View Assigned Prescriptions

  Security Features

  JWT Authentication
  Password Hashing using bcryptjs
  Role-Based Authorization
  Protected Routes



  Project Structure

healthtech-system/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── prescriptionController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   ├── userModel.js
│   └── prescriptionModel.js
│
├── routes/
│   ├── authRoutes.js
│   └── prescriptionRoutes.js
│
├── database/
│   ├── schema.sql
│   └── queries.sql
│
├── screenshots/
│
├── .env
├── app.js
├── package.json
└── README.md