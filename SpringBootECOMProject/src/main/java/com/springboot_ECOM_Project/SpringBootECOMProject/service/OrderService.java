package com.springboot_ECOM_Project.SpringBootECOMProject.service;

import com.springboot_ECOM_Project.SpringBootECOMProject.OrderStatus;
import com.springboot_ECOM_Project.SpringBootECOMProject.dto.*;
import com.springboot_ECOM_Project.SpringBootECOMProject.dto.OrderDetailsDTO;
import com.springboot_ECOM_Project.SpringBootECOMProject.model.Order;
import com.springboot_ECOM_Project.SpringBootECOMProject.model.OrderItem;
import com.springboot_ECOM_Project.SpringBootECOMProject.model.Product;
import com.springboot_ECOM_Project.SpringBootECOMProject.repo.OrderItemRepository;
import com.springboot_ECOM_Project.SpringBootECOMProject.repo.OrderRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private ProductService productService;

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public OrderResponse processCheckout(CheckoutRequest checkoutRequest) {
        try {
            BigDecimal subtotal = BigDecimal.ZERO;
            List<OrderItem> orderItems = new ArrayList<>();

            for (CartItem cartItem : checkoutRequest.getCartItems()) {
                Product product = productService.getProducttById(cartItem.getProductId());
                if (product == null) throw new RuntimeException("Product not found: " + cartItem.getProductId());
                if (product.getProduct_stock_quantity() < cartItem.getQuantity())
                    throw new RuntimeException("Insufficient stock for product: " + product.getProduct_name());

                BigDecimal itemTotal = cartItem.getUnitPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity()));
                subtotal = subtotal.add(itemTotal);

                OrderItem orderItem = new OrderItem();
                orderItem.setProduct(product);
                orderItem.setQuantity(cartItem.getQuantity());
                orderItem.setUnitPrice(cartItem.getUnitPrice());
                orderItem.setTotalPrice(itemTotal);
                orderItems.add(orderItem);
            }

            BigDecimal taxRate = BigDecimal.valueOf(0.08);
            BigDecimal taxAmount = subtotal.multiply(taxRate);
            BigDecimal shippingCost = calculateShippingCost(subtotal);
            BigDecimal finalAmount = subtotal.add(taxAmount).add(shippingCost);

            Order order = new Order();
            CustomerDetails customer = checkoutRequest.getCustomerDetails();
            order.setCustomerName(customer.getCustomerName());
            order.setCustomerEmail(customer.getCustomerEmail());
            order.setCustomerPhone(customer.getCustomerPhone());
            order.setShippingAddress(customer.getShippingAddress());
            order.setCity(customer.getCity());
            order.setState(customer.getState());
            order.setPostalCode(customer.getPostalCode());
            order.setCountry(customer.getCountry());
            order.setPaymentMethod(checkoutRequest.getPaymentDetails().getPaymentMethod());
            order.setTotalAmount(subtotal);
            order.setTaxAmount(taxAmount);
            order.setShippingCost(shippingCost);
            order.setFinalAmount(finalAmount);
            order.setOrderStatus(OrderStatus.CONFIRMED);
            order.setOrderNotes(checkoutRequest.getOrderNotes());

            Order savedOrder = orderRepository.save(order);

            for (OrderItem item : orderItems) {
                item.setOrder(savedOrder);
                orderItemRepository.save(item);
                Product product = item.getProduct();
                product.setProduct_stock_quantity(product.getProduct_stock_quantity() - item.getQuantity());
                productService.updateProductStock(product);
            }

            sendOrderConfirmationEmail(savedOrder);

            return new OrderResponse(
                    savedOrder.getOrderId(),
                    savedOrder.getOrderStatus().toString(),
                    finalAmount,
                    savedOrder.getOrderDate(),
                    "Order placed successfully!"
            );

        } catch (Exception e) {
            throw new RuntimeException("Failed to process checkout: " + e.getMessage());
        }
    }

    public List<Order> getOrdersByEmail(String email) {
        return orderRepository.findByCustomerEmailOrderByOrderDateDesc(email);
    }

    public Order getOrderById(Long orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
    }

    public OrderDetailsDTO getOrderDetails(Long orderId) {
        Order order = getOrderById(orderId);
        List<OrderItem> orderItems = orderItemRepository.findByOrderOrderId(orderId);

        // Map order items to DTO
        List<OrderDetailsDTO.OrderItemDTO> orderItemDTOs = orderItems.stream()
                .map(item -> new OrderDetailsDTO.OrderItemDTO(
                        item.getProduct().getProduct_name(),
                        item.getProduct().getProduct_brand(),
                        item.getQuantity(),
                        item.getUnitPrice(),
                        item.getTotalPrice()
                ))
                .collect(Collectors.toList());

        return new OrderDetailsDTO(
                order.getOrderId(),
                order.getCustomerName(),
                order.getCustomerEmail(),
                order.getShippingAddress(),
                order.getCity(),
                order.getState(),
                order.getCountry(),
                order.getOrderStatus().toString(),
                order.getPaymentMethod().toString(),
                order.getFinalAmount(),
                order.getOrderDate(),
                order.getOrderNotes(),
                orderItemDTOs
        );
    }

    public Order updateOrderStatus(Long orderId, OrderStatus status) {
        Order order = getOrderById(orderId);
        order.setOrderStatus(status);
        return orderRepository.save(order);
    }

    public List<Order> getOrdersByStatus(OrderStatus status) {
        return orderRepository.findByOrderStatus(status);
    }

    private BigDecimal calculateShippingCost(BigDecimal subtotal) {
        return subtotal.compareTo(BigDecimal.valueOf(100)) >= 0 ? BigDecimal.ZERO : BigDecimal.valueOf(10.00);
    }

    private void sendOrderConfirmationEmail(Order order) {
        System.out.println("Sending confirmation email to: " + order.getCustomerEmail());
    }
}