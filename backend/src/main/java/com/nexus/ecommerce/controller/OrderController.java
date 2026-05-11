package com.nexus.ecommerce.controller;

import com.nexus.ecommerce.model.Order;
import com.nexus.ecommerce.model.OrderStatus;
import com.nexus.ecommerce.model.PaymentMethod;
import com.nexus.ecommerce.payload.request.OrderRequest;
import com.nexus.ecommerce.repository.OrderRepository;
import com.nexus.ecommerce.security.UserDetailsImpl;
import com.nexus.ecommerce.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {
    private final OrderService orderService;
    private final OrderRepository orderRepository;

    @PostMapping
    public ResponseEntity<?> placeOrder(@AuthenticationPrincipal UserDetailsImpl user, @RequestBody OrderRequest req) {
        if (req.getPaymentMethod() == PaymentMethod.UPI && (req.getUpiId() == null || req.getUpiId().trim().isEmpty())) {
            return ResponseEntity.badRequest().body("UPI ID is required for UPI payments");
        }
        
        Order processOrder = orderService.createOrderFromCart(user.getId(), req.getPaymentMethod(), req.getUpiId(), req.getShippingAddress());
        
        // India-specific instruction: Simulate UPI success instantly
        if (processOrder.getPaymentMethod() == PaymentMethod.UPI) {
            processOrder.setStatus(OrderStatus.PROCESSING); // Simulated successful payment
            orderService.save(processOrder);
        }

        return ResponseEntity.ok(processOrder);
    }
    
    @GetMapping("/my")
    public ResponseEntity<List<Order>> getMyOrders(@AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(orderService.getUserOrders(user.getId()));
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }
}
