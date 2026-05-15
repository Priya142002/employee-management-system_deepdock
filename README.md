# Employee Management System

A complete full-stack Employee Management System built with React (Vite) frontend and Spring Boot backend, designed for managing employee information with a modern, responsive UI.

## 🎯 Features

- **Employee Management**: Add, view, update, and delete employee records
- **Responsive Design**: Mobile-friendly interface built with Bootstrap
- **Real-time Validation**: Client-side form validation with error handling
- **RESTful API**: Comprehensive REST API endpoints for all operations
- **CORS Enabled**: Configured for cross-origin requests
- **Database Integration**: MySQL database with JPA/Hibernate ORM
- **Professional UI**: Modern dashboard with Bootstrap styling
- **Loading States**: Visual feedback during API operations

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Project](#running-the-project)
- [API Documentation](#api-documentation)
- [Database Setup](#database-setup)
- [Troubleshooting](#troubleshooting)

## 📁 Project Structure

```
employee-management-system_deepdock/
├── frontend/                          # React + Vite frontend
│   ├── src/
│   │   ├── components/               # React components
│   │   │   ├── EmployeeForm.jsx     # Employee form component
│   │   │   └── EmployeeList.jsx     # Employee list table component
│   │   ├── pages/                   # Page components
│   │   ├── services/                # API services
│   │   │   └── employeeService.js   # Employee API calls
│   │   ├── styles/                  # CSS styles
│   │   │   └── App.css              # Main stylesheet
│   │   ├── App.jsx                  # Main App component
│   │   └── main.jsx                 # React entry point
│   ├── index.html                   # HTML entry point
│   ├── package.json                 # Dependencies
│   ├── vite.config.js              # Vite configuration
│   └── .gitignore                  # Git ignore rules
│
├── backend/                         # Spring Boot backend
│   ├── src/main/java/com/deepdock/ems/
│   │   ├── controller/              # REST API controllers
│   │   │   └── EmployeeController.java
│   │   ├── service/                 # Business logic
│   │   │   └── EmployeeService.java
│   │   ├── repository/              # Data access layer
│   │   │   └── EmployeeRepository.java
│   │   ├── entity/                  # Database entities
│   │   │   └── Employee.java
│   │   ├── dto/                     # Data transfer objects
│   │   │   └── EmployeeDTO.java
│   │   ├── exception/               # Exception handlers
│   │   │   ├── ResourceNotFoundException.java
│   │   │   └── GlobalExceptionHandler.java
│   │   └── EmployeeManagementApplication.java
│   ├── src/main/resources/
│   │   └── application.properties    # Spring Boot configuration
│   ├── pom.xml                      # Maven dependencies
│   └── .gitignore                   # Git ignore rules
│
├── docs/                            # Documentation
│   ├── api.md                       # API documentation
│   ├── setup.md                     # Setup guide
│   └── architecture.md              # Architecture documentation
│
├── deepdocs-config.json             # DeepDocs AI configuration
├── README.md                        # Project README (this file)
└── .gitignore                       # Git ignore rules
```

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Java 17** or higher
- **Maven 3.6+** (for backend)
- **Node.js 16+** and **npm** (for frontend)
- **MySQL 8.0+** (for database)
- **Git** (for version control)

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/employee-management-system_deepdock.git
cd employee-management-system_deepdock
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Build the project
mvn clean install

# Install Maven dependencies
mvn dependency:resolve
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install npm dependencies
npm install
```

## ⚙️ Configuration

### Database Configuration

1. **Create MySQL Database**:
```sql
CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;
```

2. **Update Backend Configuration**:
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

3. **Database Auto-Creation**:
The application automatically creates the `employees` table on first startup.

### Frontend Configuration

The frontend is configured to connect to the backend at `http://localhost:8080`. To change this:

Edit `frontend/src/services/employeeService.js`:
```javascript
const API_BASE_URL = 'http://your-backend-url/api';
```

## 🚀 Running the Project

### Start Backend (Spring Boot)

```bash
cd backend

# Using Maven
mvn spring-boot:run

# Or using JAR file after building
java -jar target/employee-management-system-1.0.0.jar
```

The backend will start on: `http://localhost:8080`

### Start Frontend (React + Vite)

```bash
cd frontend

# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The frontend will start on: `http://localhost:5173`

## 📡 API Documentation

See [docs/api.md](docs/api.md) for detailed API documentation.

### Base URL
```
http://localhost:8080/api
```

### Main Endpoints
- `GET /employees` - Get all employees
- `GET /employees/{id}` - Get employee by ID
- `POST /employees` - Create new employee
- `PUT /employees/{id}` - Update employee
- `DELETE /employees/{id}` - Delete employee
- `GET /employees/department/{department}` - Get employees by department

## 🗄️ Database

### Employee Table Structure

```sql
CREATE TABLE employees (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  department VARCHAR(255) NOT NULL,
  position VARCHAR(255),
  phone VARCHAR(20),
  salary DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🏗️ Architecture

See [docs/architecture.md](docs/architecture.md) for detailed architecture documentation.

### Technology Stack

**Frontend**:
- React 18.2
- Vite 4.5
- Bootstrap 5
- Axios for HTTP calls
- JavaScript ES6+

**Backend**:
- Spring Boot 3.1.5
- Spring Data JPA
- MySQL 8.0
- Maven
- Lombok

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure MySQL is running
- Check `application.properties` for correct database credentials
- Verify port 8080 is not in use

### Frontend Not Connecting to Backend
- Ensure backend is running on `localhost:8080`
- Check browser console for CORS errors
- Verify `API_BASE_URL` in `employeeService.js`

### Port Already in Use
```bash
# Find and kill process on port 8080 (Windows)
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Find and kill process on port 5173 (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

## 📚 Additional Documentation

- [Setup Guide](docs/setup.md) - Detailed setup instructions
- [API Documentation](docs/api.md) - Complete API reference
- [Architecture Documentation](docs/architecture.md) - System design details

## 👨‍💻 Development

### Running Tests

**Backend**:
```bash
cd backend
mvn test
```

### Code Quality

The project uses ESLint for frontend code quality:
```bash
cd frontend
npm run lint
```

## 📝 License

This project is open source and available for educational and commercial use.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## 📞 Support

For support and questions:
- Open an issue on GitHub
- Check existing documentation
- Review API documentation for integration help

---

**Last Updated**: May 2024  
**Version**: 1.0.0  
**Maintained by**: Deepdock Team
