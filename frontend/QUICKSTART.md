# Frontend Quick Start Guide

Get the Employee Management System frontend up and running in minutes!

## 🚀 Quick Setup (3 Steps)

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment
```bash
# The .env file is already configured for local development
# Default API URL: http://localhost:8080/api
```

### 3. Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

## ✅ Verify Installation

1. Open `http://localhost:5173` in your browser
2. You should see the Employee Management System interface
3. If you see "Failed to fetch employees", ensure the backend is running on port 8080

## 🔧 Common Issues

### Port 5173 Already in Use
Vite will automatically use the next available port (5174, 5175, etc.)

### Cannot Connect to Backend
```bash
# Ensure backend is running
cd ../backend
./mvnw spring-boot:run
```

### Dependencies Installation Failed
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 Next Steps

1. **Add Sample Data**: Use the backend API or UI to add employees
2. **Explore Features**: Try creating, editing, and deleting employees
3. **Test Search**: Use the search bar to filter employees
4. **Filter by Department**: Use the department dropdown
5. **Check Responsive Design**: Resize your browser window

## 🎯 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📚 Learn More

- See `README.md` for detailed documentation
- Check `docs/` folder for architecture and API docs
- Review component files in `src/components/` for implementation details

## 🆘 Need Help?

- Check backend logs for API errors
- Open browser DevTools (F12) to see console errors
- Verify environment variables in `.env` file
- Ensure all dependencies are installed correctly

## 🎉 You're Ready!

Start building and managing your employee database!
