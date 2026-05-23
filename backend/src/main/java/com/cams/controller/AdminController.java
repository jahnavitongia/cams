package com.cams.controller;

import com.cams.dto.*;
import com.cams.entity.AssetStatus;
import com.cams.entity.RequestStatus;
import com.cams.service.AssetRequestService;
import com.cams.service.AssetService;
import com.cams.service.UserService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final AssetService assetService;
    private final AssetRequestService requestService;
    private final UserService userService;

    public AdminController(AssetService assetService, AssetRequestService requestService, UserService userService) {
        this.assetService = assetService;
        this.requestService = requestService;
        this.userService = userService;
    }

    @GetMapping("/dashboard")
    public DashboardStats dashboard() {
        return assetService.stats();
    }

    @GetMapping("/assets")
    public Page<AssetResponse> assets(@RequestParam(required = false) String search,
                                      @RequestParam(required = false) AssetStatus status,
                                      @RequestParam(defaultValue = "0") int page,
                                      @RequestParam(defaultValue = "8") int size) {
        return assetService.getAssets(search, status, page, size);
    }

    @GetMapping("/assets/{id}")
    public AssetResponse asset(@PathVariable Long id) {
        return assetService.getAsset(id);
    }

    @PostMapping("/assets")
    @ResponseStatus(HttpStatus.CREATED)
    public AssetResponse create(@Valid @RequestBody AssetRequestDto request) {
        return assetService.createAsset(request);
    }

    @PutMapping("/assets/{id}")
    public AssetResponse update(@PathVariable Long id, @Valid @RequestBody AssetRequestDto request) {
        return assetService.updateAsset(id, request);
    }

    @DeleteMapping("/assets/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        assetService.deleteAsset(id);
    }

    @PostMapping("/assets/{id}/assign")
    public AssetResponse assign(@PathVariable Long id, @Valid @RequestBody AssignAssetRequest request) {
        return assetService.assignAsset(id, request.employeeId());
    }

    @GetMapping("/assignments")
    public List<AssetResponse> assignments() {
        return assetService.assignedAssets();
    }

    @GetMapping("/requests")
    public List<AssetRequestResponse> requests() {
        return requestService.all();
    }

    @PatchMapping("/requests/{id}/status")
    public AssetRequestResponse updateRequestStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return requestService.updateStatus(id, RequestStatus.valueOf(body.get("status")));
    }

    @GetMapping("/employees")
    public List<UserResponse> employees() {
        return userService.employees();
    }
}
