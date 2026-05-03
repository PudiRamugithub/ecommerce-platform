package com.springboot_ECOM_Project.SpringBootECOMProject.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Date;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private  int product_id;
    private String product_name;
    private String product_description;
    private String product_brand;
    private BigDecimal product_price;
    private String product_category;
//    @JsonFormat(shape =  JsonFormat.Shape.STRING, pattern = "MM-DD-YYYY")
    private Date product_release_date;
    private int product_stock_quantity;
    private boolean product_available;
    private String image_name;
    private String image_type;
    @Lob
    private byte[] image_data;
}
