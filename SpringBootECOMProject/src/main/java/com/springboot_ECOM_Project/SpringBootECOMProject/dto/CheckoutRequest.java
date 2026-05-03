package com.springboot_ECOM_Project.SpringBootECOMProject.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CheckoutRequest {
    private CustomerDetails customerDetails;
    private List<CartItem> cartItems;
    private PaymentDetails paymentDetails;
    private String orderNotes;
}