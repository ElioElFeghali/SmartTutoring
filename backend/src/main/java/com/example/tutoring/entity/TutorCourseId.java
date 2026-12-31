package com.example.tutoring.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TutorCourseId implements Serializable {
    private Integer tutorID;
    private String courseID;
}