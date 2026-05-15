# Quick Start Guide

**Get up and running in 10 minutes!**

## Prerequisites

Ensure you have installed:
- Java 17+ (`java -version`)
- Maven 3.6+ (`mvn -version`)
- Node.js 16+ (`node -v`)
- MySQL 8.0+ (`mysql --version`)

## 1️⃣ Database Setup (1 minute)

```bash
# Start MySQL
mysql -u root -p

# In MySQL prompt, create database:
CREATE DATABASE IF NOT EXISTS employee_db;
EXIT;
```

## 2️⃣ Start Backend (2 minutes)

```bash
cd employee-management-system_deepdock/backend

# Build and run
mvn spring-boot:run
```

✅ Backend running at: `http://localhost:8080`

## 3️⃣ Start Frontend (2 minutes)

**In a new terminal:**

```bash
cd employee-management-system_deepdock/frontend

# Install and run
npm install
npm run dev
```

✅ Frontend running at: `http://localhost:5173`

## 4️⃣ Open Application (1 minute)

Open your browser and go to:
```
http://localhost:5173
```

## 5️⃣ Test CRUD Operations (4 minutes)

### Create Employee
1. Click "Add Employee" tab
2. Fill in the form:
   - Name: John Doe
   - Email: john@example.com
   - Department: IT
   - Position: Senior Developer
   - Phone: 1234567890
   - Salary: 95000
3. Click "Create Employee" → ✅ Success!

### View Employees
- Click "Employee List" tab → See your new employee

### Update Employee
- Click "Edit" on any employee
- Modify the details
- Click "Update Employee" → ✅ Updated!

### Delete Employee
- Click "Delete" on any employee
- Confirm deletion → ✅ Deleted!

## 📚 Documentation

- **[Full README](README.md)** - Complete project overview
- **[Setup Guide](docs/setup.md)** - Detailed setup instructions
- **[API Documentation](docs/api.md)** - REST API reference
- **[Architecture](docs/architecture.md)** - System design
- **[Setup Commands](SETUP_COMMANDS.md)** - Command reference

## 🐛 Troubleshooting

### Backend won't start
```bash
# Clear port 8080
# Windows: netstat -ano | findstr :8080 → taskkill /PID <PID> /F
# macOS: lsof -ti:8080 | xargs kill -9

# Rebuild
mvn clean install
mvn spring-boot:run
```

### Frontend won't load
```bash
# Navigate to frontend folder
cd frontend

# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
npm run dev
```

### MySQL connection error
```bash
# Verify MySQL is running
# Windows: net start MySQL80
# macOS: brew services start mysql

# Check credentials in:
# backend/src/main/resources/application.properties
```

## 📡 API Quick Reference

```
GET    /api/employees              - Get all employees
POST   /api/employees              - Create employee
GET    /api/employees/{id}         - Get employee
PUT    /api/employees/{id}         - Update employee
DELETE /api/employees/{id}         - Delete employee
GET    /api/employees/department/{dept} - Filter by dept
```

## 🚀 Next Steps

1. **Explore the code** - Review the project structure
2. **Read the docs** - Check documentation files
3. **Add features** - Extend with your own features
4. **Deploy** - Push to production

## 📁 Project Structure

```
employee-management-system_deepdock/
├── frontend/                - React + Vite frontend
│   ├── src/
│   │   ├── components/     - React components
│   │   ├── services/       - API services
│   │   └── styles/         - CSS files
│   └── package.json
├── backend/                - Spring Boot backend
│   ├── src/main/java/
│   │   └── com/deepdock/ems/
│   │       ├── controller/ - REST endpoints
│   │       ├── service/    - Business logic
│   │       ├── entity/     - Database models
│   │       └── repository/ - Data access
│   └── pom.xml
├── docs/                   - Documentation
│   ├── api.md
│   ├── setup.md
│   └── architecture.md
└── README.md
```

## 💡 Tips

- **Hot Reload**: Frontend changes reload automatically
- **CORS Enabled**: Frontend and backend can communicate
- **Database Auto-Create**: Tables created automatically
- **Validation**: Both client and server-side validation
- **Error Handling**: Consistent error response format

## 🎯 Features Included

✅ Complete CRUD operations  
✅ Form validation (client & server)  
✅ Responsive Bootstrap UI  
✅ Error handling & alerts  
✅ Department filtering  
✅ Loading states  
✅ Clean architecture  
✅ REST API documentation  
✅ GitHub workflow automation  
✅ DeepDocs ready  

## 📞 Support

- Check [docs/setup.md](docs/setup.md) for detailed setup
- Review [docs/api.md](docs/api.md) for API details
- See [docs/architecture.md](docs/architecture.md) for system design
- Check browser console (F12) for frontend errors
- Check backend logs for server errors

---

**Ready to build?** Start from Step 1 above! 🚀

**Questions?** Check the documentation or troubleshooting section.

**Version**: 1.0.0 | **Last Updated**: May 2024
