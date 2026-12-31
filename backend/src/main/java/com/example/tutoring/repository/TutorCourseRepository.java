package com.example.tutoring.repository;

import com.example.tutoring.entity.TutorCourse;
import com.example.tutoring.entity.TutorCourseId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TutorCourseRepository extends JpaRepository<TutorCourse, TutorCourseId> {
}