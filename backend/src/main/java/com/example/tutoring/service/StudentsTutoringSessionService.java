package com.example.tutoring.service;

import com.example.tutoring.entity.StudentsTutoringSession;
import com.example.tutoring.entity.StudentsTutoringSessionId;
import com.example.tutoring.repository.StudentsTutoringSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentsTutoringSessionService {

    private final StudentsTutoringSessionRepository studentsTutoringSessionRepository;

    public List<StudentsTutoringSession> getAllStudentsTutoringSessions() {
        return studentsTutoringSessionRepository.findAll();
    }

    public StudentsTutoringSession getStudentsTutoringSessionById(Integer studentID, Integer sessionID) {
        return studentsTutoringSessionRepository.findById(new StudentsTutoringSessionId(studentID, sessionID)).orElse(null);
    }

    public StudentsTutoringSession createStudentsTutoringSession(StudentsTutoringSession studentsTutoringSession) {
        return studentsTutoringSessionRepository.save(studentsTutoringSession);
    }

    public StudentsTutoringSession updateStudentsTutoringSession(Integer studentID, Integer sessionID, StudentsTutoringSession updated) {
        updated.setStudentID(studentID);
        updated.setSessionID(sessionID);
        return studentsTutoringSessionRepository.save(updated);
    }

    public void deleteStudentsTutoringSession(Integer studentID, Integer sessionID) {
        studentsTutoringSessionRepository.deleteById(new StudentsTutoringSessionId(studentID, sessionID));
    }
}