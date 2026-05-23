package com.cams.repository;

import com.cams.entity.AssetRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AssetRequestRepository extends JpaRepository<AssetRequest, Long> {
    List<AssetRequest> findByEmployeeIdOrderByRequestedAtDesc(Long employeeId);
    List<AssetRequest> findAllByOrderByRequestedAtDesc();
}
