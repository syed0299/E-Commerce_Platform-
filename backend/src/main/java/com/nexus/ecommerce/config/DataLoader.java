package com.nexus.ecommerce.config;

import com.nexus.ecommerce.model.Category;
import com.nexus.ecommerce.model.Product;
import com.nexus.ecommerce.model.Role;
import com.nexus.ecommerce.model.User;
import com.nexus.ecommerce.repository.CategoryRepository;
import com.nexus.ecommerce.repository.ProductRepository;
import com.nexus.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {
    private final ProductRepository productRepo;
    private final CategoryRepository categoryRepo;
    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Load Admin User
        if (!userRepo.existsByEmail("admin@nexus.com")) {
            User admin = User.builder()
                    .name("Admin User")
                    .email("admin@nexus.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ROLE_ADMIN)
                    .build();
            userRepo.save(admin);
        }

        // Load Sample Category and Products
        if (productRepo.count() == 0) {
            Category electronics = null;
            if (categoryRepo.count() == 0) {
                electronics = Category.builder().name("Electronics").description("Electronic items").build();
                categoryRepo.save(electronics);
            } else {
                electronics = categoryRepo.findAll().get(0);
            }

            productRepo.saveAll(Arrays.asList(
                Product.builder().name("Smartphone").description("Latest OS").price(new BigDecimal("12000.00")).imageUrl("phone.jpg").stock(50).category(electronics).build(),
                Product.builder().name("Laptop").description("16GB RAM").price(new BigDecimal("55000.00")).imageUrl("laptop.jpg").stock(20).category(electronics).build(),
                Product.builder().name("Headphones").description("Noise Cancelling").price(new BigDecimal("2500.00")).imageUrl("headphone.jpg").stock(100).category(electronics).build(),
                Product.builder().name("Smartwatch").description("Fitness Tracker").price(new BigDecimal("3000.00")).imageUrl("watch.jpg").stock(45).category(electronics).build(),
                Product.builder().name("Tablet").description("10 inch display").price(new BigDecimal("15000.00")).imageUrl("tablet.jpg").stock(30).category(electronics).build(),
                Product.builder().name("Monitor").description("4K Display").price(new BigDecimal("20000.00")).imageUrl("monitor.jpg").stock(15).category(electronics).build(),
                Product.builder().name("Keyboard").description("Mechanical Keyboard").price(new BigDecimal("4000.00")).imageUrl("keyboard.jpg").stock(60).category(electronics).build(),
                Product.builder().name("Mouse").description("Wireless Mouse").price(new BigDecimal("1500.00")).imageUrl("mouse.jpg").stock(80).category(electronics).build()
            ));
        }
    }
}
