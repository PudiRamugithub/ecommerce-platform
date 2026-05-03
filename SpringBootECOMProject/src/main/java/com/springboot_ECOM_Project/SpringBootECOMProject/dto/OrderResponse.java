package com.springboot_ECOM_Project.SpringBootECOMProject.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderResponse {
    private Long orderId;
    private String orderStatus;
    private BigDecimal finalAmount;
    private LocalDateTime orderDate;
    private String message;
}