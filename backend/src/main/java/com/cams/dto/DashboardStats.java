package com.cams.dto;

public record DashboardStats(
        long totalAssets,
        long availableAssets,
        long assignedAssets,
        long maintenanceAssets,
        long employees,
        long pendingRequests
) {
}
