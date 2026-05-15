package com.deepdock.ems.service;

import com.deepdock.ems.dto.EmployeeDTO;
import com.deepdock.ems.entity.Employee;
import com.deepdock.ems.exception.ResourceNotFoundException;
import com.deepdock.ems.repository.EmployeeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

/**
 * Employee Service Test
 * Tests for business logic layer
 */
@ExtendWith(MockitoExtension.class)
public class EmployeeServiceTest {

    @Mock
    private EmployeeRepository employeeRepository;

    @InjectMocks
    private EmployeeService employeeService;

    private Employee testEmployee;
    private EmployeeDTO testEmployeeDTO;

    @BeforeEach
    public void setUp() {
        testEmployee = new Employee();
        testEmployee.setId(1L);
        testEmployee.setName("John Doe");
        testEmployee.setEmail("john@example.com");
        testEmployee.setDepartment("IT");
        testEmployee.setPosition("Developer");

        testEmployeeDTO = new EmployeeDTO();
        testEmployeeDTO.setId(1L);
        testEmployeeDTO.setName("John Doe");
        testEmployeeDTO.setEmail("john@example.com");
        testEmployeeDTO.setDepartment("IT");
        testEmployeeDTO.setPosition("Developer");
    }

    @Test
    public void testGetAllEmployees() {
        List<Employee> employees = Arrays.asList(testEmployee);
        when(employeeRepository.findAll()).thenReturn(employees);

        List<EmployeeDTO> result = employeeService.getAllEmployees();

        assertNotNull(result);
        assertEquals(1, result.size());
        verify(employeeRepository, times(1)).findAll();
    }

    @Test
    public void testGetEmployeeById() {
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(testEmployee));

        EmployeeDTO result = employeeService.getEmployeeById(1L);

        assertNotNull(result);
        assertEquals("John Doe", result.getName());
        verify(employeeRepository, times(1)).findById(1L);
    }

    @Test
    public void testGetEmployeeByIdNotFound() {
        when(employeeRepository.findById(999L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> {
            employeeService.getEmployeeById(999L);
        });
    }

    @Test
    public void testCreateEmployee() {
        when(employeeRepository.findByEmail(testEmployeeDTO.getEmail())).thenReturn(Optional.empty());
        when(employeeRepository.save(any(Employee.class))).thenReturn(testEmployee);

        EmployeeDTO result = employeeService.createEmployee(testEmployeeDTO);

        assertNotNull(result);
        assertEquals("John Doe", result.getName());
        verify(employeeRepository, times(1)).save(any(Employee.class));
    }

    @Test
    public void testDeleteEmployee() {
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(testEmployee));

        employeeService.deleteEmployee(1L);

        verify(employeeRepository, times(1)).delete(testEmployee);
    }

    @Test
    public void testGetEmployeesByDepartment() {
        List<Employee> employees = Arrays.asList(testEmployee);
        when(employeeRepository.findByDepartment("IT")).thenReturn(employees);

        List<EmployeeDTO> result = employeeService.getEmployeesByDepartment("IT");

        assertNotNull(result);
        assertEquals(1, result.size());
        verify(employeeRepository, times(1)).findByDepartment("IT");
    }
}
