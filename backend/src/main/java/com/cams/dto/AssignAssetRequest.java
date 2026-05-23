package com.cams.dto;

import jakarta.validation.constraints.NotNull;

public record AssignAssetRequest(@NotNull Long employeeId) {
}
