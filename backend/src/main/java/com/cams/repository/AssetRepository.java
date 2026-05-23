package com.cams.repository;

import com.cams.entity.Asset;
import com.cams.entity.AssetStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AssetRepository extends JpaRepository<Asset, Long> {
    boolean existsBySerialNumber(String serialNumber);
    long countByStatus(AssetStatus status);
    List<Asset> findByAssignedEmployeeId(Long employeeId);
    Page<Asset> findByAssetNameContainingIgnoreCaseOrAssetTypeContainingIgnoreCaseOrSerialNumberContainingIgnoreCase(
            String name, String type, String serial, Pageable pageable
    );
    Page<Asset> findByStatus(AssetStatus status, Pageable pageable);
}
