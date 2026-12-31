package com.example.tutoring.repository;

import com.example.tutoring.entity.StudentsTutoringSession;
import com.example.tutoring.entity.StudentsTutoringSessionId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentsTutoringSessionRepository extends JpaRepository<StudentsTutoringSession, StudentsTutoringSessionId> {
}