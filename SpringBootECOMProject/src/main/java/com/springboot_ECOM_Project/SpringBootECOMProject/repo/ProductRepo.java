package com.springboot_ECOM_Project.SpringBootECOMProject.repo;

import com.springboot_ECOM_Project.SpringBootECOMProject.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepo extends JpaRepository<Product,Integer> {

    @Query("SELECT p from Product p WHERE " +
            "LOWER(p.product_name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(p.product_description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(p.product_brand) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(p.product_category) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Product> searchProducts(@Param("keyword") String searchKeyword);
}
