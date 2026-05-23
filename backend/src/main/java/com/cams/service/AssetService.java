package com.cams.service;

import com.cams.dto.*;
import com.cams.entity.*;
import com.cams.exception.ApiException;
import com.cams.repository.AssetRepository;
import com.cams.repository.AssignmentRepository;
import com.cams.repository.AssetRequestRepository;
import com.cams.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class AssetService {
    private final AssetRepository assetRepository;
    private final UserRepository userRepository;
    private final AssignmentRepository assignmentRepository;
    private final AssetRequestRepository requestRepository;

    public AssetService(AssetRepository assetRepository, UserRepository userRepository,
                        AssignmentRepository assignmentRepository, AssetRequestRepository requestRepository) {
        this.assetRepository = assetRepository;
        this.userRepository = userRepository;
        this.assignmentRepository = assignmentRepository;
        this.requestRepository = requestRepository;
    }

    @Transactional(readOnly = true)
    public Page<AssetResponse> getAssets(String search, AssetStatus status, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Asset> assets;
        if (search != null && !search.isBlank()) {
            assets = assetRepository.findByAssetNameContainingIgnoreCaseOrAssetTypeContainingIgnoreCaseOrSerialNumberContainingIgnoreCase(
                    search, search, search, pageable
            );
        } else if (status != null) {
            assets = assetRepository.findByStatus(status, pageable);
        } else {
            assets = assetRepository.findAll(pageable);
        }
        return assets.map(AssetResponse::from);
    }

    @Transactional(readOnly = true)
    public AssetResponse getAsset(Long id) {
        return AssetResponse.from(findAsset(id));
    }

    @Transactional
    public AssetResponse createAsset(AssetRequestDto request) {
        if (assetRepository.existsBySerialNumber(request.serialNumber())) {
            throw new ApiException(HttpStatus.CONFLICT, "Serial number already exists");
        }
        Asset asset = new Asset();
        apply(asset, request);
        return AssetResponse.from(assetRepository.save(asset));
    }

    @Transactional
    public AssetResponse updateAsset(Long id, AssetRequestDto request) {
        Asset asset = findAsset(id);
        apply(asset, request);
        return AssetResponse.from(assetRepository.save(asset));
    }

    @Transactional
    public void deleteAsset(Long id) {
        Asset asset = findAsset(id);
        if (asset.getStatus() == AssetStatus.ASSIGNED) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Assigned assets cannot be deleted");
        }
        assetRepository.delete(asset);
    }

    @Transactional
    public AssetResponse assignAsset(Long assetId, Long employeeId) {
        Asset asset = findAsset(assetId);
        User employee = userRepository.findById(employeeId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Employee not found"));
        if (asset.getStatus() != AssetStatus.AVAILABLE) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Only available assets can be assigned");
        }
        asset.setAssignedEmployee(employee);
        asset.setStatus(AssetStatus.ASSIGNED);

        Assignment assignment = new Assignment();
        assignment.setAsset(asset);
        assignment.setEmployee(employee);
        assignmentRepository.save(assignment);
        return AssetResponse.from(assetRepository.save(asset));
    }

    @Transactional
    public AssetResponse returnAsset(Long assetId, User employee) {
        Asset asset = findAsset(assetId);
        if (asset.getAssignedEmployee() == null || !asset.getAssignedEmployee().getId().equals(employee.getId())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Asset is not assigned to this employee");
        }
        Assignment assignment = assignmentRepository.findByAssetIdAndEmployeeIdAndReturnedDateIsNull(assetId, employee.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Active assignment not found"));
        assignment.setReturnedDate(LocalDate.now());
        assignmentRepository.save(assignment);

        asset.setAssignedEmployee(null);
        asset.setStatus(AssetStatus.AVAILABLE);
        return AssetResponse.from(assetRepository.save(asset));
    }

    @Transactional(readOnly = true)
    public List<AssetResponse> assignedTo(User employee) {
        return assetRepository.findByAssignedEmployeeId(employee.getId()).stream().map(AssetResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public List<AssetResponse> assignedAssets() {
        return assignmentRepository.findByReturnedDateIsNull().stream()
                .map(assignment -> AssetResponse.from(assignment.getAsset()))
                .toList();
    }

    @Transactional(readOnly = true)
    public DashboardStats stats() {
        return new DashboardStats(
                assetRepository.count(),
                assetRepository.countByStatus(AssetStatus.AVAILABLE),
                assetRepository.countByStatus(AssetStatus.ASSIGNED),
                assetRepository.countByStatus(AssetStatus.MAINTENANCE),
                userRepository.count(),
                requestRepository.findAll().stream().filter(request -> request.getStatus() == RequestStatus.PENDING).count()
        );
    }

    private Asset findAsset(Long id) {
        return assetRepository.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Asset not found"));
    }

    private void apply(Asset asset, AssetRequestDto request) {
        asset.setAssetName(request.assetName());
        asset.setAssetType(request.assetType());
        asset.setBrand(request.brand());
        asset.setSerialNumber(request.serialNumber());
        asset.setPurchaseDate(request.purchaseDate());
        asset.setWarrantyExpiry(request.warrantyExpiry());
        if (request.status() != null && asset.getAssignedEmployee() == null) {
            asset.setStatus(request.status());
        }
    }
}
