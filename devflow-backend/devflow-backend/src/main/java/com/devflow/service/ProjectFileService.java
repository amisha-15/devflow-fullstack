
package com.devflow.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.devflow.entity.Project;
import com.devflow.entity.ProjectFile;
import com.devflow.entity.Role;
import com.devflow.entity.User;
import com.devflow.repository.ProjectFileRepository;
import com.devflow.repository.ProjectRepository;

@Service
public class ProjectFileService {

    private final ProjectFileRepository projectFileRepository;
    private final ProjectRepository projectRepository;

    @Value("${devflow.upload-dir}")
    private String uploadDir;

    public ProjectFileService(
            ProjectFileRepository projectFileRepository,
            ProjectRepository projectRepository) {

        this.projectFileRepository = projectFileRepository;
        this.projectRepository = projectRepository;
    }

    public List<ProjectFile> getFilesByProject(Long projectId) {
        return projectFileRepository.findByProjectId(projectId);
    }

    public ProjectFile uploadFile(
            Long projectId, MultipartFile file, User user) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please select a file");
        }

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Project not found"));

        String originalFileName = Paths.get(
                file.getOriginalFilename() == null
                        ? "uploaded-file"
                        : file.getOriginalFilename()
        ).getFileName().toString();

        String storedFileName = UUID.randomUUID() + "_" + originalFileName;

        Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();

        Files.createDirectories(uploadPath);

        Path filePath = uploadPath.resolve(storedFileName).normalize();

        if (!filePath.startsWith(uploadPath)) {
            throw new IllegalArgumentException("Invalid file path");
        }

        Files.copy(file.getInputStream(), filePath);

        ProjectFile projectFile = new ProjectFile();
        projectFile.setFileName(originalFileName);
        projectFile.setStoredFileName(storedFileName);
        projectFile.setContentType(file.getContentType());
        projectFile.setFileSize(file.getSize());
        projectFile.setProject(project);
        projectFile.setUploadedBy(user);

        return projectFileRepository.save(projectFile);
    }

    public Resource downloadFile(Long projectId, Long fileId) throws IOException {

        ProjectFile projectFile = projectFileRepository.findById(fileId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Project file not found"));

        Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();

        Path filePath = uploadPath.resolve(
                projectFile.getStoredFileName()).normalize();

        if (!filePath.startsWith(uploadPath)) {
            throw new IllegalArgumentException("Invalid file path");
        }

        Resource resource = new UrlResource(filePath.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            throw new IllegalArgumentException("File not found");
        }

        return resource;
    }

    public String getContentType(Long projectId, Long fileId) {

        ProjectFile projectFile = projectFileRepository.findByIdAndProjectId(fileId, projectId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Project file not found"));

        return projectFile.getContentType();
    }

    public void deleteFile(Long projectId, Long fileId, User user) throws IOException {

        ProjectFile projectFile = projectFileRepository.findById(fileId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Project file not found"));

        if (user.getRole() != Role.ADMIN &&
                (projectFile.getUploadedBy() == null ||
                 !projectFile.getUploadedBy().getId().equals(user.getId()))) {

            throw new AccessDeniedException(
                    "You are not allowed to delete this project file");
        }

        Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();

        Path filePath = uploadPath.resolve(
                projectFile.getStoredFileName()).normalize();

        if (!filePath.startsWith(uploadPath)) {
            throw new IllegalArgumentException("Invalid file path");
        }

        Files.deleteIfExists(filePath);

        projectFileRepository.delete(projectFile);
    }
}

