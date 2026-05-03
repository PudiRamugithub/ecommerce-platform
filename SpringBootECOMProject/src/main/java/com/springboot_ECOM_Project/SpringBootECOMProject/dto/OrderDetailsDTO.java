package com.springboot_ECOM_Project.SpringBootECOMProject.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;


@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderDetailsDTO {
    private Long orderId;
    private String customerName;
    private String customerEmail;
    private String shippingAddress;
    private String city;
    private String state;
    private String country;
    private String orderStatus;
    private String paymentMethod;
    private BigDecimal finalAmount;
    private LocalDateTime orderDate;
    private String orderNotes;
    private List<OrderItemDTO> orderItems;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class OrderItemDTO {
        private String productName;
        private String productBrand;
        private Integer quantity;
        private BigDecimal unitPrice;
        private BigDecimal totalPrice;
    }
}

