/**
 * Frontend Constants
 * Central location for all frontend constants
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  TIMEOUT: 10000,
  HEADERS: {
    'Content-Type': 'application/json',
  }
};

// Department Options
export const DEPARTMENTS = [
  { label: 'HR (Human Resources)', value: 'HR' },
  { label: 'IT (Information Technology)', value: 'IT' },
  { label: 'Sales', value: 'Sales' },
  { label: 'Marketing', value: 'Marketing' },
  { label: 'Finance', value: 'Finance' },
  { label: 'Operations', value: 'Operations' },
];

// Form Validation Rules
export const VALIDATION_RULES = {
  NAME: {
    required: true,
    minLength: 2,
    maxLength: 100,
    pattern: /^[a-zA-Z\s]*$/,
    message: 'Name must be 2-100 characters and contain only letters'
  },
  EMAIL: {
    required: true,
    pattern: /\S+@\S+\.\S+/,
    message: 'Please enter a valid email address'
  },
  PHONE: {
    required: false,
    pattern: /^[+]?[0-9\s\-\(\)]+$/,
    minLength: 10,
    message: 'Please enter a valid phone number'
  },
  SALARY: {
    required: false,
    min: 0,
    max: 1000000,
    message: 'Salary must be between 0 and 1,000,000'
  }
};

// Alert Messages
export const MESSAGES = {
  SUCCESS: {
    CREATED: 'Employee created successfully',
    UPDATED: 'Employee updated successfully',
    DELETED: 'Employee deleted successfully',
    FETCHED: 'Employees fetched successfully'
  },
  ERROR: {
    FETCH: 'Failed to fetch employees. Please ensure backend is running.',
    CREATE: 'Failed to create employee',
    UPDATE: 'Failed to update employee',
    DELETE: 'Failed to delete employee',
    VALIDATION: 'Please check your input and try again'
  },
  CONFIRMATION: {
    DELETE: 'Are you sure you want to delete this employee? This action cannot be undone.'
  }
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

// Alert Duration (milliseconds)
export const ALERT_DURATION = {
  SHORT: 2000,
  MEDIUM: 3000,
  LONG: 5000,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
};

// Storage Keys
export const STORAGE_KEYS = {
  EMPLOYEES: 'employees',
  LAST_UPDATED: 'lastUpdated',
  USER_PREFERENCES: 'userPreferences',
};
