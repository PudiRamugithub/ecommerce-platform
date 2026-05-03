package com.springboot_ECOM_Project.SpringBootECOMProject.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartItem {
    private int productId;
    private int quantity;
    private BigDecimal unitPrice;
}