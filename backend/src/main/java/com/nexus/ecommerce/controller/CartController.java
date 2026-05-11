package com.nexus.ecommerce.controller;

import com.nexus.ecommerce.model.Cart;
import com.nexus.ecommerce.payload.request.CartItemRequest;
import com.nexus.ecommerce.security.UserDetailsImpl;
import com.nexus.ecommerce.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {
    private final CartService cartService;

    @GetMapping
    public ResponseEntity<Cart> getMyCart(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        return ResponseEntity.ok(cartService.getCartForUser(userDetails.getId()));
    }

    @PostMapping("/add")
    public ResponseEntity<Cart> addItem(@AuthenticationPrincipal UserDetailsImpl user, @RequestBody CartItemRequest req) {
        return ResponseEntity.ok(cartService.addItemToCart(user.getId(), req.getProductId(), req.getQuantity()));
    }
    
    @DeleteMapping("/remove/{itemId}")
    public ResponseEntity<Cart> removeItem(@AuthenticationPrincipal UserDetailsImpl user, @PathVariable Long itemId) {
        return ResponseEntity.ok(cartService.removeItem(user.getId(), itemId));
    }

    @PostMapping("/sync")
    public ResponseEntity<Cart> syncCart(@AuthenticationPrincipal UserDetailsImpl user, @RequestBody java.util.List<CartItemRequest> items) {
        return ResponseEntity.ok(cartService.syncCart(user.getId(), items));
    }
}
