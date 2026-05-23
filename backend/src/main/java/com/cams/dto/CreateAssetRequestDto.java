package com.cams.dto;

import jakarta.validation.constraints.NotBlank;

public record CreateAssetRequestDto(
        @NotBlank String assetType,
        String reason
) {
}
