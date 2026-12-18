# Hotel Room Booking Management System — Module 1

A REST API for hotel **room management** built with Node.js, Express.js and MongoDB (Mongoose).

> Scope note: This is Module 1 only. It implements the Room CRUD module. Customer records, bookings, booking-to-room/customer relationships, date-overlap checks and booking workflows are intentionally not included yet.

## 1. Features

- Create, list, view, update and delete rooms.
- Unique room number.
- Room types: `single`, `double`, `deluxe`.
- Room status: `available`, `maintenance`.
- Validate required fields, numeric limits, enums, amenities and MongoDB IDs.
- Filter room list by status or room type.
- Consistent JSON responses and centralized error handling.
- Automatic `createdAt` and `updatedAt` timestamps.

## 2. Room fields

| Field | Type | Rules |
|---|---|---|
| roomNumber | String | Required, unique, trimmed, max 20 characters |
| roomType | String | Required: single, double, deluxe |
| pricePerNight | Number | Required, greater than 0 |
| capacity | Number | Required integer, 1–20 |
| amenities | String array | Optional; each item must be non-empty text |
| status | String | available or maintenance; defaults to available |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically generated |

## 3. Requirements

- Node.js LTS and npm
- MongoDB running locally, or a MongoDB Atlas connection string
- VS Code
- Postman (recommended for testing)

## 4. Setup in VS Code

1. Extract the ZIP file.
2. Open VS Code.
3. Select **File → Open Folder** and choose `hotel-room-booking-module1`.
4. Open **Terminal → New Terminal**.
5. Install dependencies:

   ```bash
   npm install
   ```

6. Create a file named `.env` in the project root. Copy the values from `.env.example`:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/hotel_room_booking
   ```

   If using MongoDB Atlas, replace the URI with your own Atlas connection string. Do not upload `.env` to GitHub.

7. Start MongoDB locally if you use the local connection string.
8. Start the API:

   ```bash
   npm run dev
   ```

   Or use `npm start`.

9. Open `http://localhost:5000/`. A welcome JSON response confirms that the server is running.

## 5. REST API endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| POST | `/api/rooms` | Add a room | 201 |
| GET | `/api/rooms` | Retrieve all rooms | 200 |
| GET | `/api/rooms/:id` | Retrieve one room | 200 |
| PUT | `/api/rooms/:id` | Update room details | 200 |
| DELETE | `/api/rooms/:id` | Delete a room | 200 |

Additional list filters:
- `GET /api/rooms?status=available`
- `GET /api/rooms?roomType=deluxe`
- `GET /api/rooms?status=available&roomType=double`

## 6. Test using Postman

### Create a room

- Method: `POST`
- URL: `http://localhost:5000/api/rooms`
- Body → raw → JSON:

```json
{
  "roomNumber": "101",
  "roomType": "double",
  "pricePerNight": 2500,
  "capacity": 2,
  "amenities": ["WiFi", "Air conditioning", "TV"],
  "status": "available"
}
```

Copy the `_id` returned in the response. Use it in the following requests.

### Get all rooms

`GET http://localhost:5000/api/rooms`

### Get a room by ID

`GET http://localhost:5000/api/rooms/PASTE_ROOM_ID_HERE`

### Update a room

- Method: `PUT`
- URL: `http://localhost:5000/api/rooms/PASTE_ROOM_ID_HERE`
- Body → raw → JSON:

```json
{
  "pricePerNight": 2800,
  "amenities": ["WiFi", "Air conditioning", "TV", "Mini fridge"]
}
```

Only the supplied fields are updated.

### Delete a room

`DELETE http://localhost:5000/api/rooms/PASTE_ROOM_ID_HERE`

## 7. Validation requirements

The API must reject:
1. Missing `roomNumber`, `roomType`, `pricePerNight` or `capacity` on creation.
2. A duplicate `roomNumber` (HTTP 409 Conflict).
3. Any room type other than `single`, `double` or `deluxe`.
4. A price that is zero, negative or not numeric.
5. A capacity that is not a whole number from 1 to 20.
6. A status other than `available` or `maintenance`.
7. An amenities value that is not an array, or array items that are not non-empty strings.
8. An invalid MongoDB ObjectId in `:id` (HTTP 400).
9. An update request with no fields or unsupported fields.
10. A valid-format ID that does not match an existing room (HTTP 404).

## 8. Example error response

A validation error returns HTTP `400`:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "roomType",
      "message": "roomType must be single, double, or deluxe"
    }
  ]
}
```

A duplicate room number returns HTTP `409`:

```json
{
  "success": false,
  "message": "roomNumber already exists. Please use a unique value."
}
```

## 9. Suggested GitHub submission steps

Run these commands from the project root in the VS Code terminal. Replace the remote URL with your own GitHub repository URL.

```bash
git init
git add .
git commit -m "MID SUBMISSION"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

If your repository already has a remote, do not add it again. Check it with:

```bash
git remote -v
```

If the GitHub repository already contains a README or other commit, first pull and integrate that history before pushing:

```bash
git pull origin main --allow-unrelated-histories
```

Resolve any merge conflicts, commit the merge if Git asks, then push:

```bash
git push -u origin main
```

### Important submission checks

- Confirm `node_modules/` is not included.
- Confirm `.env` is not included; only `.env.example` should be committed.
- Run the server and test the five required endpoints before committing.
- The first commit for this module must have the exact message: `MID SUBMISSION`.

## 10. Project structure

```text
hotel-room-booking-module1/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── roomController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   └── validate.js
│   ├── models/
│   │   └── Room.js
│   ├── routes/
│   │   └── roomRoutes.js
│   └── validators/
│       └── roomValidators.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## 11. Module 1 viva points

- **Node.js:** JavaScript runtime used to execute the backend.
- **Express.js:** Framework used to create REST endpoints and middleware.
- **MongoDB:** NoSQL database used to store room documents.
- **Mongoose:** ODM used for schemas, models and database operations.
- **CRUD:** Create, Read, Update and Delete.
- **REST API:** Uses HTTP methods and resource-based URLs to work with data.
- **Validation:** Checks incoming data before saving or updating it.
- **Unique constraint:** Prevents two rooms from having the same room number.
- **Middleware:** Functions that run during the request-response cycle.
- **HTTP 201:** Resource created; **400:** invalid request; **404:** not found; **409:** duplicate conflict; **500:** server error.
