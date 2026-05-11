package com.nexus.ecommerce.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AdminStatsDTO {
    private Double totalRevenue;
    private Long totalProducts;
    private Long totalOrders;
    private Long totalUsers;
}
