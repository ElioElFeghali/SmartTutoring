package com.example.tutoring.service;

import com.example.tutoring.entity.TutorCourse;
import com.example.tutoring.entity.TutorCourseId;
import com.example.tutoring.repository.TutorCourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TutorCourseService {

    private final TutorCourseRepository tutorCourseRepository;

    public List<TutorCourse> getAllTutorCourses() {
        return tutorCourseRepository.findAll();
    }

    public TutorCourse getTutorCourseById(Integer tutorID, String courseID) {
        return tutorCourseRepository.findById(new TutorCourseId(tutorID, courseID)).orElse(null);
    }

    public TutorCourse createTutorCourse(TutorCourse tutorCourse) {
        return tutorCourseRepository.save(tutorCourse);
    }

    public TutorCourse updateTutorCourse(Integer tutorID, String courseID, TutorCourse updatedTutorCourse) {
        updatedTutorCourse.setTutorID(tutorID);
        updatedTutorCourse.setCourseID(courseID);
        return tutorCourseRepository.save(updatedTutorCourse);
    }

    public void deleteTutorCourse(Integer tutorID, String courseID) {
        tutorCourseRepository.deleteById(new TutorCourseId(tutorID, courseID));
    }
}