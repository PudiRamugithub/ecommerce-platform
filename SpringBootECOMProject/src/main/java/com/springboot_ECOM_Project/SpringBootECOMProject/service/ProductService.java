package com.springboot_ECOM_Project.SpringBootECOMProject.service;

import com.springboot_ECOM_Project.SpringBootECOMProject.model.Product;
import com.springboot_ECOM_Project.SpringBootECOMProject.repo.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class ProductService {


    @Autowired
    private ProductRepo productRepo;

    public List<Product> getAllProducts() {
        return productRepo.findAll();
    }

    public Product getProducttById(int id) {
        return productRepo.findById(id).orElse(null);
    }

    public Product createorUpdateProduct(Product product, MultipartFile product_image) throws IOException {
        product.setImage_name(product_image.getOriginalFilename());
        product.setImage_type(product_image.getContentType());
        product.setImage_data(product_image.getBytes());
        return productRepo.save(product);
    }

    public void deleteProduct(int id) {
        productRepo.deleteById(id);
    }

    public List<Product> searchProducts(String searchKeyword) {
        return productRepo.searchProducts(searchKeyword);
    }

    public Product updateProductStock(Product product) {
        return productRepo.save(product);
    }
}
