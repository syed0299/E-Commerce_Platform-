package com.nexus.ecommerce.repository;

import com.nexus.ecommerce.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    Page<Product> findByNameContainingIgnoreCase(String name, Pageable pageable);
    Page<Product> findByCategory_NameAndNameContainingIgnoreCase(String category, String name, Pageable pageable);
    Page<Product> findByCategory_Name(String category, Pageable pageable);
    boolean existsByName(String name);
}
