package com.nexus.ecommerce.service;

import com.nexus.ecommerce.dto.AdminStatsDTO;
import com.nexus.ecommerce.repository.OrderRepository;
import com.nexus.ecommerce.repository.ProductRepository;
import com.nexus.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminStatsService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public AdminStatsDTO getDashboardStats() {
        Double totalRevenue = orderRepository.findAll().stream()
                .mapToDouble(o -> o.getTotalAmount() != null ? o.getTotalAmount().doubleValue() : 0.0)
                .sum();
        
        return new AdminStatsDTO(
                totalRevenue,
                productRepository.count(),
                orderRepository.count(),
                userRepository.count()
        );
    }
}
