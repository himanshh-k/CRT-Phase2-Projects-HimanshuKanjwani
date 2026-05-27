package com.example.job_application.service;

import com.example.job_application.dto.ApplicationRequestDTO;
import com.example.job_application.dto.ApplicationResponseDTO;
import com.example.job_application.entity.Application;
import com.example.job_application.entity.Job;
import com.example.job_application.exception.DuplicateApplicationException;
import com.example.job_application.exception.ResourceNotFoundException;
import com.example.job_application.repository.ApplicationRepository;
import com.example.job_application.repository.JobRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;

    public ApplicationService(ApplicationRepository applicationRepository, JobRepository jobRepository) {
        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
    }

    public ApplicationResponseDTO applyForJob(ApplicationRequestDTO requestDTO) {
        if (applicationRepository.existsByStudentIdAndJobId(requestDTO.getStudentId(), requestDTO.getJobId())) {
            throw new DuplicateApplicationException("Student " + requestDTO.getStudentId() + " has already applied for job " + requestDTO.getJobId());
        }

        Job job = jobRepository.findById(requestDTO.getJobId())
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + requestDTO.getJobId()));

        Application application = new Application();
        application.setApplicationDate(LocalDateTime.now());
        application.setStatus("APPLIED");
        application.setStudentId(requestDTO.getStudentId());
        application.setJob(job);

        Application savedApplication = applicationRepository.save(application);

        return mapToResponseDTO(savedApplication);
    }

    public List<ApplicationResponseDTO> getAllApplications() {
        return applicationRepository.findAll().stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    private ApplicationResponseDTO mapToResponseDTO(Application application) {
        ApplicationResponseDTO dto = new ApplicationResponseDTO();
        dto.setId(application.getId());
        dto.setApplicationDate(application.getApplicationDate());
        dto.setStatus(application.getStatus());
        dto.setStudentId(application.getStudentId());
        dto.setJobId(application.getJob().getId());
        dto.setJobCompanyName(application.getJob().getCompanyName());
        dto.setJobRole(application.getJob().getRole());
        return dto;
    }
}
