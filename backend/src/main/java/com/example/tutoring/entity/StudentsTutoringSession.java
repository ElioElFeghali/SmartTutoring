package com.example.tutoring.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "STUDENTS_TUTORINGSESSION")
@IdClass(StudentsTutoringSessionId.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StudentsTutoringSession {

    @Id
    @Column(name = "studentID")
    private Integer studentID;

    @Id
    @Column(name = "sessionID")
    private Integer sessionID;

    @Column(name = "ratingNbr")
    private Integer ratingNbr;

    @Column(name = "reviewDescription")
    private String reviewDescription;
}