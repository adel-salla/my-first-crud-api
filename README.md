# My First CRUD API

A simple RESTful API for managing tasks built with TypeScript and Express.

## Features

- Create tasks
- Retrieve all tasks
- Retrieve a task by id
- Update tasks
- Delete tasks
- Interactive API documentation using Swagger

---

## Tech Stack

- Node.js
- Express
- TypeScript
- Swagger UI Express

---

## Installation

Clone the repository:

```bash
git clone https://github.com/adel-salla/my-first-crud-api.git
cd my-first-crud-api
```

Install dependencies:

```bash
npm install
```

---

## Running the project

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

---

## API Documentation

Once the server is running open:

```
http://localhost:3000/api/v1/docs
```

Swagger UI contains interactive documentation for every endpoint.

![Swagger UI](./assets/swagger-ui.jpg)

---

## API Endpoints

| Method | Endpoint             | Description   |
| ------ | -------------------- | ------------- |
| GET    | `/api/v1/tasks`      | Get all tasks |
| GET    | `/api/v1/tasks/{id}` | Get a task    |
| POST   | `/api/v1/tasks`      | Create a task |
| PUT    | `/api/v1/tasks/{id}` | Update a task |
| DELETE | `/api/v1/tasks/{id}` | Delete a task |

---

## Example Request

### Create a Task

```http
POST /api/v1/tasks
Content-Type: application/json
```

```json
{
  "title": "Task 1"
}
```

---

## Example Response

```json
{
  "id": 1,
  "title": "Task 1",
  "done": false
}
```

---

## License

This project is licensed under the MIT License.
