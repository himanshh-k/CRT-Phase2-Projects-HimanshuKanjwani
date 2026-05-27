package com.example.studentrest.repository;

import com.example.studentrest.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByBranch(String branch);
    boolean existsByEmail(String email);
}
