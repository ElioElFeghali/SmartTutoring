package com.example.tutoring.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "PAYMENT")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Payment {

    @Id
    @Column(name = "paymentID")
    private Integer paymentID;

    @Column(name = "paymentMethod", nullable = false)
    private String paymentMethod;

    @Column(name = "transactionRef")
    private String transactionRef;

    @Column(name = "amount", nullable = false)
    private BigDecimal amount;

    @Column(name = "paymentDate", nullable = false)
    private LocalDate paymentDate;

    @Column(name = "studentID", nullable = false)
    private Integer studentID;

    @Column(name = "tutorID", nullable = false)
    private Integer tutorID;

    @Column(name = "couponID")
    private String couponID;

    @Column(name = "sessionID", nullable = false)
    private Integer sessionID;
}