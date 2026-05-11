package com.nexus.ecommerce.controller;

import com.nexus.ecommerce.model.Cart;
import com.nexus.ecommerce.payload.request.CartItemRequest;
import com.nexus.ecommerce.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/carts")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminCartController {
    private final CartService cartService;

    @GetMapping
    public ResponseEntity<List<Cart>> getAllCarts() {
        return ResponseEntity.ok(cartService.getAllCarts());
    }

    @PostMapping("/user/{userId}/add")
    public ResponseEntity<Cart> adminModifyCart(@PathVariable Long userId, @RequestBody CartItemRequest req) {
        return ResponseEntity.ok(cartService.addItemToCart(userId, req.getProductId(), req.getQuantity()));
    }
}
