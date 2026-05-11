package com.nexus.ecommerce.service;

import com.nexus.ecommerce.model.Product;
import com.nexus.ecommerce.repository.ProductRepository;
import com.nexus.ecommerce.util.ImageMappingUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductImageService {

    private final ProductRepository productRepository;

    @Transactional
    public int updateAllProductImages() {
        List<Product> products = productRepository.findAll();
        int updateCount = 0;

        for (Product product : products) {
            String newImageUrl = ImageMappingUtil.getImageUrlForProductName(product.getName());
            if (product.getImageUrl() == null || !product.getImageUrl().equals(newImageUrl)) {
                product.setImageUrl(newImageUrl);
                productRepository.save(product);
                updateCount++;
            }
        }
        
        return updateCount;
    }
}
