package com.example.tutoring.service;

import com.example.tutoring.entity.Coupon;
import com.example.tutoring.repository.CouponRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CouponService {

    private final CouponRepository couponRepository;

    public List<Coupon> getAllCoupons() {
        return couponRepository.findAll();
    }

    public Coupon getCouponById(String id) {
        return couponRepository.findById(id).orElse(null);
    }

    public Coupon createCoupon(Coupon coupon) {
        return couponRepository.save(coupon);
    }

    public Coupon updateCoupon(String id, Coupon updatedCoupon) {
        updatedCoupon.setCouponID(id);
        return couponRepository.save(updatedCoupon);
    }

    public void deleteCoupon(String id) {
        couponRepository.deleteById(id);
    }
}