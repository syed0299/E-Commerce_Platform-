package com.nexus.ecommerce.config;

import com.nexus.ecommerce.model.Role;
import com.nexus.ecommerce.model.User;
import com.nexus.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
public class DatabaseSeeder {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JdbcTemplate jdbcTemplate;

    @Bean
    public CommandLineRunner initDatabase() {
        return args -> {
            // Seed Admin account
            if (!userRepository.existsByEmail("admin@nexus.com")) {
                User admin = User.builder()
                        .name("Nexus Admin")
                        .email("admin@nexus.com")
                        .password(passwordEncoder.encode("admin123"))
                        .role(Role.ROLE_ADMIN)
                        .build();
                userRepository.save(admin);
                System.out.println("✅ Admin account created");
            }

            // Seed default User account
            if (!userRepository.existsByEmail("user@nexus.com")) {
                User user = User.builder()
                        .name("John Doe")
                        .email("user@nexus.com")
                        .password(passwordEncoder.encode("user123"))
                        .role(Role.ROLE_USER)
                        .build();
                userRepository.save(user);
                System.out.println("✅ User account created");
            }

            System.out.println("🔄 Removing all products from the database...");

            // Temporarily disable foreign key checks to prevent conflict if they are in carts/orders
            executeSql("SET FOREIGN_KEY_CHECKS = 0;");
            executeSql("DELETE FROM products;");
            executeSql("SET FOREIGN_KEY_CHECKS = 1;");

            System.out.println("✅ All products removed successfully!");
        };
    }

    private void executeSql(String sql) {
        try {
            jdbcTemplate.update(sql);
        } catch (Exception e) {
            System.err.println("Error executing SQL: " + sql + " - " + e.getMessage());
        }
    }
}
