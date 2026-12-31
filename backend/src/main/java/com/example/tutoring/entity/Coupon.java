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
@Table(name = "COUPON")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Coupon {

    @Id
    @Column(name = "couponID")
    private String couponID;

    @Column(name = "percentage", nullable = false)
    private BigDecimal percentage;
}