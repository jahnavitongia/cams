package com.cams.dto;

import com.cams.entity.Asset;
import com.cams.entity.AssetStatus;
import java.time.LocalDate;

public record AssetResponse(
        Long id,
        String assetName,
        String assetType,
        String brand,
        String serialNumber,
        LocalDate purchaseDate,
        LocalDate warrantyExpiry,
        AssetStatus status,
        Long assignedEmployeeId,
        String assignedEmployeeName
) {
    public static AssetResponse from(Asset asset) {
        return new AssetResponse(
                asset.getId(),
                asset.getAssetName(),
                asset.getAssetType(),
                asset.getBrand(),
                asset.getSerialNumber(),
                asset.getPurchaseDate(),
                asset.getWarrantyExpiry(),
                asset.getStatus(),
                asset.getAssignedEmployee() == null ? null : asset.getAssignedEmployee().getId(),
                asset.getAssignedEmployee() == null ? null : asset.getAssignedEmployee().getFullName()
        );
    }
}
