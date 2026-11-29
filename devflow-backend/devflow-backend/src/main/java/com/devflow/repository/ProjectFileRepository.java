
package com.devflow.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.devflow.entity.ProjectFile;

public interface ProjectFileRepository extends JpaRepository<ProjectFile, Long> {

    List<ProjectFile> findByProjectId(Long projectId);
    Optional<ProjectFile> findByIdAndProjectId(Long id, Long projectId);
}

