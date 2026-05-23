package com.cams.service;

import com.cams.dto.AuthResponse;
import com.cams.dto.UpdateProfileRequest;
import com.cams.dto.UserResponse;
import com.cams.entity.RoleName;
import com.cams.entity.User;
import com.cams.exception.ApiException;
import com.cams.repository.UserRepository;
import com.cams.security.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional(readOnly = true)
    public User currentUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "User not found"));
    }

    @Transactional(readOnly = true)
    public List<UserResponse> employees() {
        return userRepository.findAll().stream()
                .filter(user -> user.getRoles().stream().anyMatch(role -> role.getName() == RoleName.ROLE_EMPLOYEE))
                .map(UserResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public UserResponse profile(Authentication authentication) {
        return UserResponse.from(currentUser(authentication));
    }

    @Transactional
    public AuthResponse updateProfile(Authentication authentication, UpdateProfileRequest request) {
        User user = currentUser(authentication);
        String normalizedEmail = request.email().trim().toLowerCase();

        if (userRepository.existsByEmailAndIdNot(normalizedEmail, user.getId())) {
            throw new ApiException(HttpStatus.CONFLICT, "Email is already in use");
        }

        user.setFullName(request.fullName().trim());
        user.setEmail(normalizedEmail);

        if (request.newPassword() != null && !request.newPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(request.newPassword()));
        }

        User saved = userRepository.save(user);
        UserDetails details = org.springframework.security.core.userdetails.User
                .withUsername(saved.getEmail())
                .password(saved.getPassword())
                .authorities(saved.getRoles().stream().map(role -> role.getName().name()).toArray(String[]::new))
                .build();

        return new AuthResponse(
                jwtService.generateToken(details),
                saved.getId(),
                saved.getFullName(),
                saved.getEmail(),
                saved.getRoles().stream().map(role -> role.getName().name()).collect(Collectors.toSet())
        );
    }
}
