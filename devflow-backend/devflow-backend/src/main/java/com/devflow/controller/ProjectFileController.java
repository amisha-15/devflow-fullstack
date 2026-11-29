
package com.devflow.controller;

import java.io.IOException;
import java.util.List;

import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.devflow.dto.ProjectFileDTO;
import com.devflow.entity.ProjectFile;
import com.devflow.entity.User;
import com.devflow.service.ProjectFileService;

@RestController
@RequestMapping("/api/projects/{projectId}/files")
public class ProjectFileController {

    private final ProjectFileService projectFileService;

    public ProjectFileController(ProjectFileService projectFileService) {
        this.projectFileService = projectFileService;
    }

    @PostMapping
    public ResponseEntity<ProjectFileDTO> uploadFile(
            @PathVariable Long projectId,
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal User user) throws IOException {

        ProjectFile projectFile =
                projectFileService.uploadFile(projectId, file, user);

        ProjectFileDTO response = convertToDTO(projectFile);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<ProjectFileDTO>> getProjectFiles(
            @PathVariable Long projectId) {

        List<ProjectFileDTO> files =
                projectFileService.getFilesByProject(projectId)
                        .stream()
                        .map(this::convertToDTO)
                        .toList();

        return ResponseEntity.ok(files);
    }

    @GetMapping("/{fileId}/download")
    public ResponseEntity<Resource> downloadFile(
            @PathVariable Long projectId,
            @PathVariable Long fileId) throws IOException {
    	Resource resource = projectFileService.downloadFile(projectId, fileId);

    	String contentType = projectFileService.getContentType(projectId, fileId);

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(
                        contentType == null
                                ? MediaType.APPLICATION_OCTET_STREAM_VALUE
                                : contentType))
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + resource.getFilename() + "\"")
                .body(resource);
    }

    @DeleteMapping("/{fileId}")
    public ResponseEntity<Void> deleteFile(
            @PathVariable Long projectId,
            @PathVariable Long fileId,
            @AuthenticationPrincipal User user) throws IOException {
    	projectFileService.deleteFile(projectId, fileId, user);
        return ResponseEntity.noContent().build();
    }

    private ProjectFileDTO convertToDTO(ProjectFile projectFile) {

        return new ProjectFileDTO(
                projectFile.getId(),
                projectFile.getProject().getId(),
                projectFile.getFileName(),
                projectFile.getContentType(),
                projectFile.getFileSize(),
                projectFile.getUploadedAt()
        );
    }
}
