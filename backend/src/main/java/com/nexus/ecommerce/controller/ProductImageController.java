package com.nexus.ecommerce.controller;

import com.nexus.ecommerce.service.ProductImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/images")
@RequiredArgsConstructor
public class ProductImageController {

    private final ProductImageService productImageService;

    @PostMapping("/assign-all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> assignImagesToAllProducts() {
        int updatedCount = productImageService.updateAllProductImages();
        return ResponseEntity.ok(Map.of(
                "message", "Successfully assigned images to products based on their names.",
                "updatedCount", updatedCount
        ));
    }
}
