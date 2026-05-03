package com.springboot_ECOM_Project.SpringBootECOMProject.dto;

import com.springboot_ECOM_Project.SpringBootECOMProject.PaymentMethod;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentDetails {
    private PaymentMethod paymentMethod;
    private String cardNumber;
    private String expiryDate;
    private String cvv;
    private String cardHolderName;
}
