package com.example.job_application.service;

import com.example.job_application.dto.JobDTO;
import com.example.job_application.entity.Job;
import com.example.job_application.repository.JobRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class JobService {

    private final JobRepository jobRepository;

    public JobService(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public JobDTO createJob(JobDTO jobDTO) {
        Job job = new Job();
        job.setCompanyName(jobDTO.getCompanyName());
        job.setRole(jobDTO.getRole());
        job.setPackageAmount(jobDTO.getPackageAmount());
        job.setLocation(jobDTO.getLocation());

        Job savedJob = jobRepository.save(job);
        jobDTO.setId(savedJob.getId());
        return jobDTO;
    }

    public List<JobDTO> getAllJobs() {
        return jobRepository.findAll().stream().map(job -> {
            JobDTO dto = new JobDTO();
            dto.setId(job.getId());
            dto.setCompanyName(job.getCompanyName());
            dto.setRole(job.getRole());
            dto.setPackageAmount(job.getPackageAmount());
            dto.setLocation(job.getLocation());
            return dto;
        }).collect(Collectors.toList());
    }
}
