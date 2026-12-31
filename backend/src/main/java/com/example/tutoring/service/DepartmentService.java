package com.example.tutoring.service;

import com.example.tutoring.entity.Department;
import com.example.tutoring.repository.DepartmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    public Department getDepartmentById(Integer id) {
        return departmentRepository.findById(id).orElse(null);
    }

    public Department createDepartment(Department department) {
        return departmentRepository.save(department);
    }

    public Department updateDepartment(Integer id, Department updatedDepartment) {
        updatedDepartment.setDepartmentID(id);
        return departmentRepository.save(updatedDepartment);
    }

    public void deleteDepartment(Integer id) {
        departmentRepository.deleteById(id);
    }
}