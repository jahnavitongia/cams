package com.cams.config;

import com.cams.entity.*;
import com.cams.repository.AssetRepository;
import com.cams.repository.RoleRepository;
import com.cams.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Set;

@Component
public class DataSeeder implements CommandLineRunner {
    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final AssetRepository assetRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(RoleRepository roleRepository, UserRepository userRepository,
                      AssetRepository assetRepository, PasswordEncoder passwordEncoder) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.assetRepository = assetRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        Role adminRole = roleRepository.findByName(RoleName.ROLE_ADMIN)
                .orElseGet(() -> roleRepository.save(new Role(RoleName.ROLE_ADMIN)));
        Role employeeRole = roleRepository.findByName(RoleName.ROLE_EMPLOYEE)
                .orElseGet(() -> roleRepository.save(new Role(RoleName.ROLE_EMPLOYEE)));

        if (!userRepository.existsByEmail("admin@cams.com")) {
            User admin = new User();
            admin.setFullName("System Admin");
            admin.setEmail("admin@cams.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRoles(Set.of(adminRole));
            userRepository.save(admin);
        }
        if (!userRepository.existsByEmail("employee@cams.com")) {
            User employee = new User();
            employee.setFullName("Demo Employee");
            employee.setEmail("employee@cams.com");
            employee.setPassword(passwordEncoder.encode("employee123"));
            employee.setRoles(Set.of(employeeRole));
            userRepository.save(employee);
        }
        if (assetRepository.count() == 0) {
            seedAsset("MacBook Pro 14", "Laptop", "Apple", "MBP-2026-001", AssetStatus.AVAILABLE);
            seedAsset("ThinkPad T14", "Laptop", "Lenovo", "T14-2026-045", AssetStatus.AVAILABLE);
            seedAsset("UltraSharp 27", "Monitor", "Dell", "DEL-MON-883", AssetStatus.MAINTENANCE);
            seedAsset("Adobe Creative Cloud", "Software License", "Adobe", "ADB-CC-9912", AssetStatus.AVAILABLE);
            seedAsset("Access Card", "ID Card", "HID", "CARD-2044", AssetStatus.AVAILABLE);
        }
    }

    private void seedAsset(String name, String type, String brand, String serial, AssetStatus status) {
        Asset asset = new Asset();
        asset.setAssetName(name);
        asset.setAssetType(type);
        asset.setBrand(brand);
        asset.setSerialNumber(serial);
        asset.setPurchaseDate(LocalDate.now().minusMonths(6));
        asset.setWarrantyExpiry(LocalDate.now().plusYears(2));
        asset.setStatus(status);
        assetRepository.save(asset);
    }
}
