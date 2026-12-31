package com.example.tutoring.service;

import com.example.tutoring.entity.Payment;
import com.example.tutoring.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Payment getPaymentById(Integer id) {
        return paymentRepository.findById(id).orElse(null);
    }

    public Payment createPayment(Payment payment) {
        return paymentRepository.save(payment);
    }

    public Payment updatePayment(Integer id, Payment updatedPayment) {
        updatedPayment.setPaymentID(id);
        return paymentRepository.save(updatedPayment);
    }

    public void deletePayment(Integer id) {
        paymentRepository.deleteById(id);
    }
}