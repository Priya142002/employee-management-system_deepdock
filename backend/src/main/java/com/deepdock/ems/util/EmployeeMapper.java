package com.deepdock.ems.util;

import com.deepdock.ems.dto.EmployeeDTO;
import com.deepdock.ems.entity.Employee;

/**
 * Mapper utility for converting between Entity and DTO
 * Provides reusable mapping methods across the application
 */
public class EmployeeMapper {

    /**
     * Convert Employee Entity to DTO
     */
    public static EmployeeDTO toDTO(Employee employee) {
        if (employee == null) {
            return null;
        }

        EmployeeDTO dto = new EmployeeDTO();
        dto.setId(employee.getId());
        dto.setName(employee.getName());
        dto.setEmail(employee.getEmail());
        dto.setDepartment(employee.getDepartment());
        dto.setPosition(employee.getPosition());
        dto.setPhone(employee.getPhone());
        dto.setSalary(employee.getSalary());
        dto.setCreatedAt(employee.getCreatedAt());
        dto.setUpdatedAt(employee.getUpdatedAt());
        
        return dto;
    }

    /**
     * Convert DTO to Employee Entity
     */
    public static Employee toEntity(EmployeeDTO dto) {
        if (dto == null) {
            return null;
        }

        Employee employee = new Employee();
        employee.setId(dto.getId());
        employee.setName(dto.getName());
        employee.setEmail(dto.getEmail());
        employee.setDepartment(dto.getDepartment());
        employee.setPosition(dto.getPosition());
        employee.setPhone(dto.getPhone());
        employee.setSalary(dto.getSalary());
        
        return employee;
    }

    /**
     * Update Employee entity from DTO (partial update)
     */
    public static void updateEntityFromDTO(EmployeeDTO dto, Employee employee) {
        if (dto == null || employee == null) {
            return;
        }

        if (dto.getName() != null && !dto.getName().isEmpty()) {
            employee.setName(dto.getName());
        }
        if (dto.getEmail() != null && !dto.getEmail().isEmpty()) {
            employee.setEmail(dto.getEmail());
        }
        if (dto.getDepartment() != null && !dto.getDepartment().isEmpty()) {
            employee.setDepartment(dto.getDepartment());
        }
        if (dto.getPosition() != null && !dto.getPosition().isEmpty()) {
            employee.setPosition(dto.getPosition());
        }
        if (dto.getPhone() != null && !dto.getPhone().isEmpty()) {
            employee.setPhone(dto.getPhone());
        }
        if (dto.getSalary() != null) {
            employee.setSalary(dto.getSalary());
        }
    }
}
