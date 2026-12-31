package com.example.tutoring.controller;

import com.example.tutoring.entity.TutorCourse;
import com.example.tutoring.service.TutorCourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tutor-courses")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class TutorCourseController {

    private final TutorCourseService tutorCourseService;

    @GetMapping
    public List<TutorCourse> getAllTutorCourses() {
        return tutorCourseService.getAllTutorCourses();
    }

    @GetMapping("/{tutorID}/{courseID}")
    public TutorCourse getTutorCourseById(@PathVariable Integer tutorID, @PathVariable String courseID) {
        return tutorCourseService.getTutorCourseById(tutorID, courseID);
    }

    @PostMapping
    public TutorCourse createTutorCourse(@RequestBody TutorCourse tutorCourse) {
        return tutorCourseService.createTutorCourse(tutorCourse);
    }

    @PutMapping("/{tutorID}/{courseID}")
    public TutorCourse updateTutorCourse(@PathVariable Integer tutorID,
                                         @PathVariable String courseID,
                                         @RequestBody TutorCourse tutorCourse) {
        return tutorCourseService.updateTutorCourse(tutorID, courseID, tutorCourse);
    }

    @DeleteMapping("/{tutorID}/{courseID}")
    public void deleteTutorCourse(@PathVariable Integer tutorID, @PathVariable String courseID) {
        tutorCourseService.deleteTutorCourse(tutorID, courseID);
    }
}