package com.cams.dto;

import com.cams.entity.AssetRequest;
import com.cams.entity.RequestStatus;
import java.time.LocalDateTime;

public record AssetRequestResponse(
        Long id,
        Long employeeId,
        String employeeName,
        String assetType,
        String reason,
        RequestStatus status,
        LocalDateTime requestedAt
) {
    public static AssetRequestResponse from(AssetRequest request) {
        return new AssetRequestResponse(
                request.getId(),
                request.getEmployee().getId(),
                request.getEmployee().getFullName(),
                request.getAssetType(),
                request.getReason(),
                request.getStatus(),
                request.getRequestedAt()
        );
    }
}
