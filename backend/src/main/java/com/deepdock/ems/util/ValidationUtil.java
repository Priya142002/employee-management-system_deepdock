package com.deepdock.ems.util;

/**
 * Validation utility for common validation operations
 * Provides reusable validation methods
 */
public class ValidationUtil {

    /**
     * Validate email format
     */
    public static boolean isValidEmail(String email) {
        if (email == null || email.isEmpty()) {
            return false;
        }
        
        // Simple email validation regex
        String emailRegex = "^[A-Za-z0-9+_.-]+@(.+)$";
        return email.matches(emailRegex);
    }

    /**
     * Validate phone format
     */
    public static boolean isValidPhone(String phone) {
        if (phone == null || phone.isEmpty()) {
            return true; // Phone is optional
        }
        
        // Allow various phone formats: +1-234-567-8901, 1234567890, etc.
        String phoneRegex = "^[+]?[0-9\\s\\-\\(\\)]+$";
        return phone.matches(phoneRegex) && phone.length() >= 10;
    }

    /**
     * Check if string is null or empty
     */
    public static boolean isNullOrEmpty(String str) {
        return str == null || str.trim().isEmpty();
    }

    /**
     * Check if string is not null and not empty
     */
    public static boolean isNotNullOrEmpty(String str) {
        return !isNullOrEmpty(str);
    }

    /**
     * Validate salary
     */
    public static boolean isValidSalary(Double salary) {
        if (salary == null) {
            return true; // Salary is optional
        }
        
        return salary > 0 && salary <= 1_000_000;
    }

    /**
     * Trim and validate string
     */
    public static String sanitize(String str) {
        return str != null ? str.trim() : "";
    }
}
