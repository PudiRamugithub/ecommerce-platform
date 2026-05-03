package com.springboot_ECOM_Project.SpringBootECOMProject.Controller;

import com.springboot_ECOM_Project.SpringBootECOMProject.OrderStatus;
import com.springboot_ECOM_Project.SpringBootECOMProject.dto.CheckoutRequest;
import com.springboot_ECOM_Project.SpringBootECOMProject.dto.OrderDetailsDTO;
import com.springboot_ECOM_Project.SpringBootECOMProject.dto.OrderResponse;
import com.springboot_ECOM_Project.SpringBootECOMProject.model.Order;
import com.springboot_ECOM_Project.SpringBootECOMProject.service.OrderService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin
@Slf4j  // Add this for logging
public class OrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping
    public ResponseEntity<?> getAllOrders() {
        try {
            log.info("Fetching all orders");
            List<Order> orders = orderService.getAllOrders();
            log.info("Found {} orders", orders.size());
            return new ResponseEntity<>(orders, HttpStatus.OK);
        } catch (Exception e) {
            log.error("Error fetching orders: ", e);
            return new ResponseEntity<>("Error fetching orders: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PostMapping("/checkout")
    public ResponseEntity<?> processCheckout(@RequestBody CheckoutRequest checkoutRequest) {
        try {
            log.info("Processing checkout for email: {}", checkoutRequest.getCustomerDetails().getCustomerEmail());

            // Validate request
            if (checkoutRequest.getCustomerDetails() == null) {
                return new ResponseEntity<>("Customer details are required", HttpStatus.BAD_REQUEST);
            }

            if (checkoutRequest.getCartItems() == null || checkoutRequest.getCartItems().isEmpty()) {
                return new ResponseEntity<>("Cart items are required", HttpStatus.BAD_REQUEST);
            }

            OrderResponse response = orderService.processCheckout(checkoutRequest);
            log.info("Checkout successful, Order ID: {}", response.getOrderId());
            return new ResponseEntity<>(response, HttpStatus.CREATED);

        } catch (Exception e) {
            log.error("Checkout failed: ", e);
            return new ResponseEntity<>("Checkout failed: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/customer/{email}")
    public ResponseEntity<?> getCustomerOrders(@PathVariable String email) {
        try {
            log.info("Fetching orders for email: {}", email);
            List<Order> orders = orderService.getOrdersByEmail(email);
            log.info("Found {} orders for email: {}", orders.size(), email);
            return new ResponseEntity<>(orders, HttpStatus.OK);
        } catch (Exception e) {
            log.error("Error fetching orders for email {}: ", email, e);
            return new ResponseEntity<>("Error fetching orders: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<?> getOrderById(@PathVariable Long orderId) {
        try {
            log.info("Fetching order with ID: {}", orderId);
            Order order = orderService.getOrderById(orderId);
            return new ResponseEntity<>(order, HttpStatus.OK);
        } catch (Exception e) {
            log.error("Error fetching order {}: ", orderId, e);
            return new ResponseEntity<>("Order not found: " + e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/{orderId}/details")
    public ResponseEntity<?> getOrderDetails(@PathVariable Long orderId) {
        try {
            log.info("Fetching order details for ID: {}", orderId);
            OrderDetailsDTO orderDetails = orderService.getOrderDetails(orderId);
            return new ResponseEntity<>(orderDetails, HttpStatus.OK);
        } catch (Exception e) {
            log.error("Error fetching order details {}: ", orderId, e);
            return new ResponseEntity<>("Order details not found: " + e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/{orderId}/status")
    public ResponseEntity<?> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam OrderStatus status) {
        try {
            log.info("Updating order {} status to: {}", orderId, status);
            Order updatedOrder = orderService.updateOrderStatus(orderId, status);
            return new ResponseEntity<>(updatedOrder, HttpStatus.OK);
        } catch (Exception e) {
            log.error("Error updating order {} status: ", orderId, e);
            return new ResponseEntity<>("Error updating order: " + e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<?> getOrdersByStatus(@PathVariable OrderStatus status) {
        try {
            log.info("Fetching orders with status: {}", status);
            List<Order> orders = orderService.getOrdersByStatus(status);
            log.info("Found {} orders with status: {}", orders.size(), status);
            return new ResponseEntity<>(orders, HttpStatus.OK);
        } catch (Exception e) {
            log.error("Error fetching orders by status {}: ", status, e);
            return new ResponseEntity<>("Error fetching orders: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}