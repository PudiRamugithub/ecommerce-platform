package com.springboot_ECOM_Project.SpringBootECOMProject.Controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.springboot_ECOM_Project.SpringBootECOMProject.model.Product;
import com.springboot_ECOM_Project.SpringBootECOMProject.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class ProductController {


    @Autowired
    private ProductService productService;

    @GetMapping("/products")
    public ResponseEntity<List<Product>> getProducts(){
        return new ResponseEntity<>(productService.getAllProducts(), HttpStatus.OK);
    }


    @GetMapping("/product/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable int id){
        Product product = productService.getProducttById(id);
        if(product == null){
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        else {
            return new ResponseEntity<>(productService.getProducttById(id), HttpStatus.OK);
        }
    }


    @GetMapping("/product/{product_id}/image")
    public ResponseEntity<byte[]> getProductImage(@PathVariable int product_id){
        Product productImage = productService.getProducttById(product_id);
        return  new ResponseEntity<>(productImage.getImage_data(), HttpStatus.OK);
    }



    @PostMapping(value = "/product", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Product> createProduct(
            @RequestPart("product") String productJson,
            @RequestPart("product_image") MultipartFile product_image) throws IOException {

        // Convert JSON string -> Product object
        ObjectMapper objectMapper = new ObjectMapper();
        Product product = objectMapper.readValue(productJson, Product.class);

        Product savedProduct = productService.createorUpdateProduct(product, product_image);
        return new ResponseEntity<>(savedProduct, HttpStatus.CREATED);
    }


    @PutMapping("/product/update/{product_id}")
    public ResponseEntity<String> updateProduct(
            @PathVariable int product_id,
            @RequestPart("product") String productJson,  // Change this
            @RequestPart("product_image") MultipartFile product_image) throws IOException {

        // Add JSON parsing like in createProduct
        ObjectMapper objectMapper = new ObjectMapper();
        Product product = objectMapper.readValue(productJson, Product.class);
        product.setProduct_id(product_id);
        Product updateProduct = null;
        try {
            updateProduct = productService.createorUpdateProduct(product, product_image);
            return  new ResponseEntity<>("Updated Successfully", HttpStatus.OK);
        }
        catch (IOException e)
            {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
            }
    }

    @DeleteMapping("/product/{id}")
    public ResponseEntity<String> deleteProduct(@PathVariable int id){
        Product productToDelete = productService.getProducttById(id);
        if(productToDelete != null){
            productService.deleteProduct(id);
            return new ResponseEntity<>("Deleted Successfully", HttpStatus.OK);
        }
        return new ResponseEntity<>("Product not found", HttpStatus.NOT_FOUND);
    }


    @GetMapping("/products/search")
    public ResponseEntity<List<Product>> getProductBySearch(@RequestParam String keyword){
        List<Product> productsSearched = productService.searchProducts(keyword);
        return new ResponseEntity<>(productsSearched, HttpStatus.OK);
    }
}
