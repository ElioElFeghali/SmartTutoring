package com.example.tutoring.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "TUTOR_COURSE")
@IdClass(TutorCourseId.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TutorCourse {

    @Id
    @Column(name = "tutorID")
    private Integer tutorID;

    @Id
    @Column(name = "courseID")
    private String courseID;

    @Column(name = "grade", nullable = false)
    private String grade;
}