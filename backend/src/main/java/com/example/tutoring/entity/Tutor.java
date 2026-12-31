package com.example.tutoring.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "TUTOR")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Tutor {

    @Id
    @Column(name = "tutorID")
    private Integer tutorID;

    @Column(name = "fName", nullable = false)
    private String fName;

    @Column(name = "lName", nullable = false)
    private String lName;

    @Column(name = "major", nullable = false)
    private String major;

    @Column(name = "gpa", nullable = false)
    private BigDecimal gpa;
}