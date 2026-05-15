import axios from 'axios';
import { API_CONFIG } from '../constants/config';

/**
 * Axios configuration for API calls
 * Base URL points to Spring Boot backend
 */
const axiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

/**
 * Request interceptor for adding auth tokens or logging
 */
axiosInstance.interceptors.request.use(
  (config) => {
    // Add any request interceptors here (e.g., auth tokens)
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for handling errors globally
 */
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.message);
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Employee Service
 * Contains all API calls related to employees
 */
const employeeService = {
  /**
   * Get all employees
   * GET /api/employees
   */
  getAllEmployees: () => {
    return axiosInstance.get('/employees');
  },

  /**
   * Get employee by ID
   * GET /api/employees/{id}
   */
  getEmployeeById: (id) => {
    return axiosInstance.get(`/employees/${id}`);
  },

  /**
   * Create new employee
   * POST /api/employees
   */
  createEmployee: (employeeData) => {
    return axiosInstance.post('/employees', employeeData);
  },

  /**
   * Update employee
   * PUT /api/employees/{id}
   */
  updateEmployee: (id, employeeData) => {
    return axiosInstance.put(`/employees/${id}`, employeeData);
  },

  /**
   * Delete employee
   * DELETE /api/employees/{id}
   */
  deleteEmployee: (id) => {
    return axiosInstance.delete(`/employees/${id}`);
  },

  /**
   * Get employees by department
   * GET /api/employees/department/{department}
   */
  getEmployeesByDepartment: (department) => {
    return axiosInstance.get(`/employees/department/${department}`);
  }
};

export default employeeService;
