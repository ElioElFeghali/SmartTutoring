package com.example.tutoring.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StudentsTutoringSessionId implements Serializable {
    private Integer studentID;
    private Integer sessionID;
}