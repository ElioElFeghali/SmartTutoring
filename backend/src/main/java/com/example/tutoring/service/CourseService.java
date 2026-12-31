package com.example.tutoring.service;

import com.example.tutoring.entity.Course;
import com.example.tutoring.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(String id) {
        return courseRepository.findById(id).orElse(null);
    }

    public Course createCourse(Course course) {
        return courseRepository.save(course);
    }

    public Course updateCourse(String id, Course updatedCourse) {
        updatedCourse.setCourseID(id);
        return courseRepository.save(updatedCourse);
    }

    public void deleteCourse(String id) {
        courseRepository.deleteById(id);
    }
}