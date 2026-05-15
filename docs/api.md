# API Documentation

## Overview

This document provides comprehensive documentation for the Employee Management System REST API. The API follows RESTful conventions and returns JSON responses.

## Base URL

```
http://localhost:8080/api
```

## Response Format

All API responses follow a consistent JSON format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "timestamp": "2024-05-15T10:30:00",
  "status": 400,
  "error": "Bad Request"
}
```

## API Endpoints

### 1. Get All Employees

**Endpoint**: `GET /employees`

**Description**: Retrieve a list of all employees

**Request**:
```bash
curl -X GET http://localhost:8080/api/employees
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Employees retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "department": "IT",
      "position": "Senior Developer",
      "phone": "+1234567890",
      "salary": 95000,
      "createdAt": "2024-05-15T10:30:00",
      "updatedAt": "2024-05-15T10:30:00"
    },
    {
      "id": 2,
      "name": "Jane Smith",
      "email": "jane@example.com",
      "department": "HR",
      "position": "HR Manager",
      "phone": "+1234567891",
      "salary": 75000,
      "createdAt": "2024-05-15T10:31:00",
      "updatedAt": "2024-05-15T10:31:00"
    }
  ]
}
```

### 2. Get Employee by ID

**Endpoint**: `GET /employees/{id}`

**Description**: Retrieve a specific employee by ID

**Parameters**:
- `id` (path parameter, required): Employee ID

**Request**:
```bash
curl -X GET http://localhost:8080/api/employees/1
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Employee retrieved successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "department": "IT",
    "position": "Senior Developer",
    "phone": "+1234567890",
    "salary": 95000,
    "createdAt": "2024-05-15T10:30:00",
    "updatedAt": "2024-05-15T10:30:00"
  }
}
```

**Error Response** (404 Not Found):
```json
{
  "success": false,
  "message": "Employee not found with id: 999",
  "timestamp": "2024-05-15T10:30:00",
  "status": 404,
  "error": "Not Found"
}
```

### 3. Create Employee

**Endpoint**: `POST /employees`

**Description**: Create a new employee record

**Request Body**:
```json
{
  "name": "Robert Johnson",
  "email": "robert@example.com",
  "department": "Sales",
  "position": "Sales Executive",
  "phone": "+1234567892",
  "salary": 65000
}
```

**Request**:
```bash
curl -X POST http://localhost:8080/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Robert Johnson",
    "email": "robert@example.com",
    "department": "Sales",
    "position": "Sales Executive",
    "phone": "+1234567892",
    "salary": 65000
  }'
```

**Response** (201 Created):
```json
{
  "success": true,
  "message": "Employee created successfully",
  "data": {
    "id": 3,
    "name": "Robert Johnson",
    "email": "robert@example.com",
    "department": "Sales",
    "position": "Sales Executive",
    "phone": "+1234567892",
    "salary": 65000,
    "createdAt": "2024-05-15T10:32:00",
    "updatedAt": "2024-05-15T10:32:00"
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "message": "Email already exists: robert@example.com",
  "timestamp": "2024-05-15T10:32:00",
  "status": 400,
  "error": "Bad Request"
}
```

### 4. Update Employee

**Endpoint**: `PUT /employees/{id}`

**Description**: Update an existing employee record

**Parameters**:
- `id` (path parameter, required): Employee ID

**Request Body** (all fields optional):
```json
{
  "name": "Robert Johnson Updated",
  "email": "robert.updated@example.com",
  "department": "Sales",
  "position": "Senior Sales Executive",
  "phone": "+1234567893",
  "salary": 75000
}
```

**Request**:
```bash
curl -X PUT http://localhost:8080/api/employees/3 \
  -H "Content-Type: application/json" \
  -d '{
    "position": "Senior Sales Executive",
    "salary": 75000
  }'
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Employee updated successfully",
  "data": {
    "id": 3,
    "name": "Robert Johnson",
    "email": "robert@example.com",
    "department": "Sales",
    "position": "Senior Sales Executive",
    "phone": "+1234567892",
    "salary": 75000,
    "createdAt": "2024-05-15T10:32:00",
    "updatedAt": "2024-05-15T10:35:00"
  }
}
```

### 5. Delete Employee

**Endpoint**: `DELETE /employees/{id}`

**Description**: Delete an employee record

**Parameters**:
- `id` (path parameter, required): Employee ID

**Request**:
```bash
curl -X DELETE http://localhost:8080/api/employees/3
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Employee deleted successfully"
}
```

**Error Response** (404 Not Found):
```json
{
  "success": false,
  "message": "Employee not found with id: 999",
  "timestamp": "2024-05-15T10:36:00",
  "status": 404,
  "error": "Not Found"
}
```

### 6. Get Employees by Department

**Endpoint**: `GET /employees/department/{department}`

**Description**: Retrieve all employees in a specific department

**Parameters**:
- `department` (path parameter, required): Department name (IT, HR, Sales, Marketing, Finance, Operations)

**Request**:
```bash
curl -X GET http://localhost:8080/api/employees/department/IT
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Employees retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "department": "IT",
      "position": "Senior Developer",
      "phone": "+1234567890",
      "salary": 95000,
      "createdAt": "2024-05-15T10:30:00",
      "updatedAt": "2024-05-15T10:30:00"
    }
  ]
}
```

## HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource successfully created |
| 400 | Bad Request - Invalid input data |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

## Error Handling

The API returns detailed error messages to help debugging:

```json
{
  "success": false,
  "message": "Descriptive error message",
  "timestamp": "2024-05-15T10:30:00",
  "status": 400,
  "error": "Bad Request"
}
```

## Request/Response Examples

### Example 1: Creating an Employee using JavaScript/Fetch

```javascript
const employee = {
  name: "Sarah Williams",
  email: "sarah@example.com",
  department: "Marketing",
  position: "Marketing Manager",
  phone": "+1234567894",
  salary: 80000
};

fetch('http://localhost:8080/api/employees', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(employee)
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));
```

### Example 2: Fetching All Employees using Axios

```javascript
import axios from 'axios';

axios.get('http://localhost:8080/api/employees')
  .then(response => {
    console.log(response.data.data);
  })
  .catch(error => {
    console.error('Error:', error.response.data.message);
  });
```

### Example 3: Updating an Employee using Axios

```javascript
const employeeId = 1;
const updates = {
  position: "Lead Developer",
  salary: 100000
};

axios.put(`http://localhost:8080/api/employees/${employeeId}`, updates)
  .then(response => {
    console.log('Employee updated:', response.data.data);
  })
  .catch(error => {
    console.error('Error:', error.response.data.message);
  });
```

## CORS Configuration

The API is configured to accept requests from:
- `http://localhost:5173` (default Vite port)
- `http://localhost:3000` (alternative development port)

To add more origins, edit `backend/src/main/java/com/deepdock/ems/EmployeeManagementApplication.java`

## Rate Limiting

Currently, there is no rate limiting implemented. In production, consider implementing rate limiting to protect the API.

## Pagination

Currently, all employees are returned without pagination. For large datasets, consider implementing pagination in future versions.

## Filtering

The API supports filtering employees by department using the dedicated endpoint: `GET /employees/department/{department}`

## Testing the API

### Using Postman

1. Import the API endpoints into Postman
2. Set base URL to `http://localhost:8080/api`
3. Test each endpoint with sample data

### Using cURL

See examples provided in each endpoint documentation above.

### Using JavaScript/Fetch

See request/response examples section above.

---

**Last Updated**: May 2024  
**API Version**: 1.0.0
