package com.deepdock.ems.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * Data Transfer Object for Employee
 * Used for API request/response payloads
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeDTO {

    private Long id;

    private String name;

    private String email;

    private String department;

    private String position;

    private String phone;

    private Double salary;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
