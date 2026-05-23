package com.cams.dto;

import com.cams.entity.User;
import java.util.Set;
import java.util.stream.Collectors;

public record UserResponse(Long id, String fullName, String email, Set<String> roles) {
    public static UserResponse from(User user) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRoles().stream().map(role -> role.getName().name()).collect(Collectors.toSet())
        );
    }
}
