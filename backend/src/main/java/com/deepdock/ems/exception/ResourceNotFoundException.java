package com.deepdock.ems.exception;

/**
 * Custom Exception for Resource Not Found
 * Thrown when a requested resource doesn't exist
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }

    public ResourceNotFoundException(String message, Throwable cause) {
        super(message, cause);
    }
}
