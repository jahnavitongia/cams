package com.cams.service;

import com.cams.dto.AssetRequestResponse;
import com.cams.dto.CreateAssetRequestDto;
import com.cams.entity.AssetRequest;
import com.cams.entity.RequestStatus;
import com.cams.entity.User;
import com.cams.exception.ApiException;
import com.cams.repository.AssetRequestRepository;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssetRequestService {
    private final AssetRequestRepository requestRepository;

    public AssetRequestService(AssetRequestRepository requestRepository) {
        this.requestRepository = requestRepository;
    }

    @Transactional
    public AssetRequestResponse create(CreateAssetRequestDto dto, User employee) {
        AssetRequest request = new AssetRequest();
        request.setAssetType(dto.assetType());
        request.setReason(dto.reason());
        request.setEmployee(employee);
        return AssetRequestResponse.from(requestRepository.save(request));
    }

    public List<AssetRequestResponse> mine(User employee) {
        return requestRepository.findByEmployeeIdOrderByRequestedAtDesc(employee.getId())
                .stream().map(AssetRequestResponse::from).toList();
    }

    public List<AssetRequestResponse> all() {
        return requestRepository.findAllByOrderByRequestedAtDesc()
                .stream().map(AssetRequestResponse::from).toList();
    }

    @Transactional
    public AssetRequestResponse updateStatus(Long id, RequestStatus status) {
        AssetRequest request = requestRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Request not found"));
        request.setStatus(status);
        return AssetRequestResponse.from(requestRepository.save(request));
    }
}
