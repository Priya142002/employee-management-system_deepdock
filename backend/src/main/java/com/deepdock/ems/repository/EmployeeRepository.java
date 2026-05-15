package com.deepdock.ems.repository;

import com.deepdock.ems.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

/**
 * Employee Repository Interface
 * Provides database access methods for Employee entity
 * Extends JpaRepository for CRUD operations
 */
@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    /**
     * Find employee by email
     * @param email Employee email
     * @return Optional containing the employee if found
     */
    Optional<Employee> findByEmail(String email);

    /**
     * Find all employees by department
     * @param department Department name
     * @return List of employees in the department
     */
    List<Employee> findByDepartment(String department);

    /**
     * Find all employees by position
     * @param position Position name
     * @return List of employees with the position
     */
    List<Employee> findByPosition(String position);
}
