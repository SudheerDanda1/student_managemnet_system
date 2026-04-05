package com.studentmanagement.backend.repository;

import com.studentmanagement.backend.entity.JobPrepResource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface JobPrepResourceRepository extends JpaRepository<JobPrepResource, Long> {
}
