package com.springboot_ECOM_Project.SpringBootECOMProject.repo;

import com.springboot_ECOM_Project.SpringBootECOMProject.OrderStatus;
import com.springboot_ECOM_Project.SpringBootECOMProject.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    @Query("SELECT o FROM Order o WHERE o.customerEmail = :email ORDER BY o.orderDate DESC")
    List<Order> findByCustomerEmailOrderByOrderDateDesc(@Param("email") String email);

    @Query("SELECT o FROM Order o WHERE o.orderStatus = :orderStatus")
    List<Order> findByOrderStatus(@Param("orderStatus") OrderStatus orderStatus);

    @Query("SELECT o FROM Order o WHERE o.customerEmail = :email AND o.orderDate >= :fromDate")
    List<Order> findRecentOrdersByEmail(@Param("email") String email, @Param("fromDate") LocalDateTime fromDate);
}
