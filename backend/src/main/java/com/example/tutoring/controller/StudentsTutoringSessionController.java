package com.example.tutoring.controller;

import com.example.tutoring.entity.StudentsTutoringSession;
import com.example.tutoring.service.StudentsTutoringSessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student-sessions")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class StudentsTutoringSessionController {

    private final StudentsTutoringSessionService studentsTutoringSessionService;

    @GetMapping
    public List<StudentsTutoringSession> getAllStudentsTutoringSessions() {
        return studentsTutoringSessionService.getAllStudentsTutoringSessions();
    }

    @GetMapping("/{studentID}/{sessionID}")
    public StudentsTutoringSession getStudentsTutoringSessionById(@PathVariable Integer studentID,
                                                                  @PathVariable Integer sessionID) {
        return studentsTutoringSessionService.getStudentsTutoringSessionById(studentID, sessionID);
    }

    @PostMapping
    public StudentsTutoringSession createStudentsTutoringSession(@RequestBody StudentsTutoringSession studentsTutoringSession) {
        return studentsTutoringSessionService.createStudentsTutoringSession(studentsTutoringSession);
    }

    @PutMapping("/{studentID}/{sessionID}")
    public StudentsTutoringSession updateStudentsTutoringSession(@PathVariable Integer studentID,
                                                                 @PathVariable Integer sessionID,
                                                                 @RequestBody StudentsTutoringSession studentsTutoringSession) {
        return studentsTutoringSessionService.updateStudentsTutoringSession(studentID, sessionID, studentsTutoringSession);
    }

    @DeleteMapping("/{studentID}/{sessionID}")
    public void deleteStudentsTutoringSession(@PathVariable Integer studentID,
                                              @PathVariable Integer sessionID) {
        studentsTutoringSessionService.deleteStudentsTutoringSession(studentID, sessionID);
    }
}