package com.cams.dto;

import com.cams.entity.AssetStatus;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

public record AssetRequestDto(
        @NotBlank String assetName,
        @NotBlank String assetType,
        String brand,
        @NotBlank String serialNumber,
        LocalDate purchaseDate,
        LocalDate warrantyExpiry,
        AssetStatus status
) {
}
