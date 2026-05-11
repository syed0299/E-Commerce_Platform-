package com.nexus.ecommerce.service;

import com.nexus.ecommerce.model.Cart;
import com.nexus.ecommerce.model.CartItem;
import com.nexus.ecommerce.model.Product;
import com.nexus.ecommerce.model.User;
import com.nexus.ecommerce.repository.CartRepository;
import com.nexus.ecommerce.repository.ProductRepository;
import com.nexus.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CartService {
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public Cart getCartForUser(Long userId) {
        return cartRepository.findByUserId(userId).orElseGet(() -> createCartForUser(userId));
    }

    private Cart createCartForUser(Long userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Cart cart = Cart.builder().user(user).build();
        return cartRepository.save(cart);
    }

    public Cart addItemToCart(Long userId, Long productId, Integer quantity) {
        Cart cart = getCartForUser(userId);
        Product product = productRepository.findById(productId).orElseThrow(() -> new RuntimeException("Product not found"));

        CartItem existingItem = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(productId))
                .findFirst()
                .orElse(null);

        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + quantity);
        } else {
            CartItem newItem = CartItem.builder()
                    .cart(cart)
                    .product(product)
                    .quantity(quantity)
                    .build();
            cart.getItems().add(newItem);
        }

        return cartRepository.save(cart);
    }

    public Cart removeItem(Long userId, Long itemId) {
        Cart cart = getCartForUser(userId);
        cart.getItems().removeIf(item -> item.getId().equals(itemId));
        return cartRepository.save(cart);
    }

    public List<Cart> getAllCarts() {
        return cartRepository.findAll();
    }

    @org.springframework.transaction.annotation.Transactional
    public Cart syncCart(Long userId, List<com.nexus.ecommerce.payload.request.CartItemRequest> items) {
        Cart cart = getCartForUser(userId);
        cart.getItems().clear(); // Clear existing before sync
        if (items != null) {
            for (com.nexus.ecommerce.payload.request.CartItemRequest req : items) {
                Product product = productRepository.findById(req.getProductId())
                        .orElseThrow(() -> new RuntimeException("Product not found"));
                CartItem newItem = CartItem.builder()
                        .cart(cart)
                        .product(product)
                        .quantity(req.getQuantity())
                        .build();
                cart.getItems().add(newItem);
            }
        }
        return cartRepository.save(cart);
    }
}
