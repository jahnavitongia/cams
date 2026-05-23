package com.cams.dto;

import java.util.Set;

public record AuthResponse(
        String token,
        Long id,
        String fullName,
        String email,
        Set<String> roles
) {
}
