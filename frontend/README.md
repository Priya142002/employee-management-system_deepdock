# Employee Management System - Frontend

A modern, responsive React-based frontend for the Employee Management System built with Vite, React 18, and Bootstrap 5.

## 🚀 Features

- **Modern React 18** with Hooks and functional components
- **Responsive Design** using Bootstrap 5 and React-Bootstrap
- **Fast Development** with Vite's HMM (Hot Module Replacement)
- **Form Validation** with custom validation hooks
- **Error Handling** with Error Boundaries
- **API Integration** with Axios and interceptors
- **Reusable Components** for maintainability
- **ESLint Configuration** for code quality

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:8080`

## 🛠️ Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# Copy the example env file
cp .env .env.local

# Edit .env.local with your configuration
```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
The application will start on `http://localhost:5173`

### Production Build
```bash
npm run build
```
Build output will be in the `dist` directory

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable React components
│   │   ├── ConfirmDialog.jsx
│   │   ├── EmployeeForm.jsx
│   │   ├── EmployeeList.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── SearchBar.jsx
│   ├── constants/       # Application constants
│   │   └── config.js
│   ├── hooks/          # Custom React hooks
│   │   ├── useAsync.js
│   │   └── useFormValidation.js
│   ├── services/       # API service layer
│   │   └── employeeService.js
│   ├── styles/         # CSS styles
│   │   └── App.css
│   ├── utils/          # Utility functions
│   │   └── helpers.js
│   ├── App.jsx         # Main App component
│   └── main.jsx        # Application entry point
├── .env                # Environment variables (development)
├── .env.production     # Environment variables (production)
├── .eslintrc.cjs       # ESLint configuration
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
└── README.md          # This file
```

## 🎨 Components

### Core Components

- **App.jsx** - Main application component with state management
- **EmployeeList.jsx** - Displays employees in a table with actions
- **EmployeeForm.jsx** - Form for creating/editing employees
- **ErrorBoundary.jsx** - Catches and handles React errors
- **LoadingSpinner.jsx** - Reusable loading indicator
- **SearchBar.jsx** - Search functionality component
- **ConfirmDialog.jsx** - Confirmation modal dialog

### Custom Hooks

- **useAsync** - Handles async operations with loading/error states
- **useFormValidation** - Form validation logic

### Services

- **employeeService** - API calls for employee CRUD operations

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8080/api
VITE_APP_NAME=Employee Management System
VITE_APP_VERSION=1.0.0
VITE_ENABLE_DEBUG=true
```

### Vite Configuration

The `vite.config.js` includes:
- React plugin
- Development server on port 5173
- API proxy to backend
- Build optimization

### API Proxy

The development server proxies API requests to avoid CORS issues:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true
  }
}
```

## 🎯 Key Features

### Employee Management
- View all employees in a responsive table
- Create new employees with validation
- Edit existing employee information
- Delete employees with confirmation
- Real-time form validation
- Success/error notifications

### Form Validation
- Required field validation
- Email format validation
- Phone number format validation
- Salary range validation
- Real-time error feedback

### User Experience
- Responsive design for all screen sizes
- Loading states for async operations
- Error boundaries for graceful error handling
- Smooth animations and transitions
- Bootstrap icons integration
- Accessible UI components

## 🌐 API Integration

The frontend communicates with the backend REST API:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Get all employees |
| GET | /api/employees/{id} | Get employee by ID |
| POST | /api/employees | Create new employee |
| PUT | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |

## 🎨 Styling

- **Bootstrap 5** for responsive layout and components
- **React-Bootstrap** for React-specific Bootstrap components
- **Bootstrap Icons** for iconography
- **Custom CSS** for additional styling and animations
- **CSS Variables** for theme customization

## 🧪 Testing

To add tests (recommended):

```bash
# Install testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest

# Run tests
npm run test
```

## 📦 Dependencies

### Production Dependencies
- `react` - UI library
- `react-dom` - React DOM rendering
- `axios` - HTTP client
- `bootstrap` - CSS framework
- `react-bootstrap` - Bootstrap components for React

### Development Dependencies
- `vite` - Build tool and dev server
- `@vitejs/plugin-react` - Vite React plugin
- `eslint` - Code linting
- `eslint-plugin-react` - React-specific linting rules

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The `dist` folder can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

### Docker Deployment
Use the provided `Dockerfile.frontend` in the root directory:
```bash
docker build -f Dockerfile.frontend -t ems-frontend .
docker run -p 80:80 ems-frontend
```

## 🔍 Troubleshooting

### Port Already in Use
If port 5173 is in use, Vite will automatically try the next available port.

### API Connection Issues
- Ensure backend is running on `http://localhost:8080`
- Check CORS configuration in backend
- Verify API_URL in environment variables

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 Code Style

The project uses ESLint for code quality:
- React best practices
- Hooks rules enforcement
- No unused variables warnings
- Consistent code formatting

## 🤝 Contributing

1. Follow the existing code style
2. Write meaningful component and function names
3. Add comments for complex logic
4. Test your changes thoroughly
5. Update documentation as needed

## 📄 License

This project is part of the Employee Management System.

## 👥 Support

For issues or questions:
- Check the main project README
- Review the API documentation
- Check backend logs for API errors

## 🔄 Version History

- **1.0.0** - Initial release
  - Employee CRUD operations
  - Responsive design
  - Form validation
  - Error handling
