package com.cams.repository;

import com.cams.entity.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findByReturnedDateIsNull();
    List<Assignment> findByEmployeeIdAndReturnedDateIsNull(Long employeeId);
    Optional<Assignment> findByAssetIdAndEmployeeIdAndReturnedDateIsNull(Long assetId, Long employeeId);
}
