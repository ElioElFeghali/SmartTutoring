package com.example.tutoring.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "TUTORINGSESSION")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TutoringSession {

    @Id
    @Column(name = "sessionID")
    private Integer sessionID;

    @Column(name = "timeStart", nullable = false)
    private LocalTime timeStart;

    @Column(name = "timeEnd", nullable = false)
    private LocalTime timeEnd;

    @Column(name = "sessionDate", nullable = false)
    private LocalDate sessionDate;

    @Column(name = "tutorID", nullable = false)
    private Integer tutorID;

    @Column(name = "courseID", nullable = false)
    private String courseID;

    @Column(name = "roomID", nullable = false)
    private Integer roomID;
}