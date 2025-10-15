# Travel Management API

This is a **Travel Management API** built with **Node.js, Express, and MongoDB**.  
It includes **authentication (JWT)** and **role-based access control (RBAC)**.

---

## **Features**

### Authentication
- Users can **register** with email, password, and role (`admin`, `owner`, `driver`, `customer`).
- Passwords are **hashed** before saving.
- Users can **login** and receive a **JWT token** valid for 15 minutes.

### Authorization (RBAC)
- Only **admin** can delete users.
- Only **owner** can add vehicles.
- Drivers can only view trips assigned to them (future feature).
- Customers can book trips (future feature).

### Protected Routes
- Routes are protected using JWT.
- Expired, missing, or invalid tokens are rejected.

---

## **Folder Structure**

travel-api/
├── .env
├── package.json
├── index.js
├── db.js
├── README.md
├── models/
│ └── User.js
├── routes/
│ ├── auth.js
│ ├── users.js
│ └── vehicles.js
└── middleware/
└── auth.js

yaml

---

## **Installation**

1. Clone the repo:

```bash
git clone <repo-url>
cd travel-api
```

2. Install dependencies:

```bash
npm install
```

3. Create a .env file in the root:

```bash
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/travelDB
JWT_SECRET=supersecretkey
JWT_EXPIRES_IN=15m
```

4. Start the server:

```bash
npm run dev
```


API Endpoints
Auth
POST /api/auth/register → register a user

POST /api/auth/login → login and receive JWT

Users
DELETE /api/users/delete/:id → delete user (admin only)

Vehicles
POST /api/vehicles/add → add vehicle (owner only)