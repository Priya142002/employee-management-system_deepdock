/**
 * Validation Hook
 * Provides form validation functionality
 */
import { useState } from 'react';
import { VALIDATION_RULES } from '../constants/config';

export const useFormValidation = () => {
  const [errors, setErrors] = useState({});

  /**
   * Validate a single field
   */
  const validateField = (name, value) => {
    const rules = VALIDATION_RULES[name.toUpperCase()];
    
    if (!rules) return '';

    // Check required
    if (rules.required && (!value || value.trim() === '')) {
      return `${name} is required`;
    }

    // Check minimum length
    if (rules.minLength && value.length < rules.minLength) {
      return `${name} must be at least ${rules.minLength} characters`;
    }

    // Check maximum length
    if (rules.maxLength && value.length > rules.maxLength) {
      return `${name} must not exceed ${rules.maxLength} characters`;
    }

    // Check pattern
    if (rules.pattern && !rules.pattern.test(value)) {
      return rules.message || `${name} format is invalid`;
    }

    // Check min value (for numbers)
    if (rules.min !== undefined && parseFloat(value) < rules.min) {
      return `${name} must be at least ${rules.min}`;
    }

    // Check max value (for numbers)
    if (rules.max !== undefined && parseFloat(value) > rules.max) {
      return `${name} must not exceed ${rules.max}`;
    }

    return '';
  };

  /**
   * Validate all form fields
   */
  const validateForm = (formData) => {
    const newErrors = {};

    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Clear all errors
   */
  const clearErrors = () => {
    setErrors({});
  };

  /**
   * Clear specific field error
   */
  const clearFieldError = (fieldName) => {
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[fieldName];
      return newErrors;
    });
  };

  /**
   * Set custom error
   */
  const setFieldError = (fieldName, error) => {
    setErrors(prev => ({
      ...prev,
      [fieldName]: error
    }));
  };

  return {
    errors,
    validateForm,
    validateField,
    clearErrors,
    clearFieldError,
    setFieldError
  };
};
