# Student Management API

A small Express REST API for students. It keeps records in an in-memory array, so all data resets when the server restarts.

## Run

```bash
npm install
npm start
```

The API listens at `http://localhost:3000`. For automatic restarts while editing, run `npm run dev`. The React app in `my-react-app` uses Vite's `http://localhost:5173` origin by default. To allow a different frontend origin, set `FRONTEND_ORIGIN` before starting the server.

## Endpoints

| Method | Path | Success status | Description |
| --- | --- | --- | --- |
| POST | `/api/students` | 201 Created | Add a student |
| GET | `/api/students` | 200 OK | Get all students |
| GET | `/api/students/:id` | 200 OK | Get one student |
| PUT | `/api/students/:id` | 200 OK | Replace a student's name, email, and course |
| DELETE | `/api/students/:id` | 204 No Content | Delete a student |

POST and PUT take JSON with all three required fields:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "course": "Computer Science"
}
```

Validation errors and malformed IDs return 400, unknown student IDs return 404, and malformed JSON returns 400. Each student has an automatically assigned numeric ID.

## Postman

Import `postman/Student-Management-API.postman_collection.json` into Postman. Start the server, then run the collection requests in order. The create request stores its student ID for the read, update, and delete requests; the last request confirms the deleted record returns 404.

## Middleware and tests

- `express.json()` parses incoming JSON request bodies.
- `cors` allows the configured frontend origin (`http://localhost:5173` by default).
- `helmet` sets common security-related HTTP headers.

Run the API checks with `npm test`.
