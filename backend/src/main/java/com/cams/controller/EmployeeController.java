package com.cams.controller;

import com.cams.dto.AssetRequestResponse;
import com.cams.dto.AssetResponse;
import com.cams.dto.CreateAssetRequestDto;
import com.cams.entity.User;
import com.cams.service.AssetRequestService;
import com.cams.service.AssetService;
import com.cams.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employee")
public class EmployeeController {
    private final AssetService assetService;
    private final AssetRequestService requestService;
    private final UserService userService;

    public EmployeeController(AssetService assetService, AssetRequestService requestService, UserService userService) {
        this.assetService = assetService;
        this.requestService = requestService;
        this.userService = userService;
    }

    @GetMapping("/assets")
    public List<AssetResponse> assignedAssets(Authentication authentication) {
        return assetService.assignedTo(userService.currentUser(authentication));
    }

    @PostMapping("/assets/{id}/return")
    public AssetResponse returnAsset(@PathVariable Long id, Authentication authentication) {
        return assetService.returnAsset(id, userService.currentUser(authentication));
    }

    @PostMapping("/requests")
    @ResponseStatus(HttpStatus.CREATED)
    public AssetRequestResponse createRequest(@Valid @RequestBody CreateAssetRequestDto dto, Authentication authentication) {
        User employee = userService.currentUser(authentication);
        return requestService.create(dto, employee);
    }

    @GetMapping("/requests")
    public List<AssetRequestResponse> myRequests(Authentication authentication) {
        return requestService.mine(userService.currentUser(authentication));
    }
}
