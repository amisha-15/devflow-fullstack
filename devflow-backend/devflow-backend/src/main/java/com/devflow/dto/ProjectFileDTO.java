
package com.devflow.dto;

import java.time.LocalDateTime;

public class ProjectFileDTO {

    private Long id;

    private Long projectId;

    private String fileName;

    private String contentType;

    private Long fileSize;

    private LocalDateTime uploadedAt;

    public ProjectFileDTO(
            Long id,
            Long projectId,
            String fileName,
            String contentType,
            Long fileSize,
            LocalDateTime uploadedAt) {

        this.id = id;
        this.projectId = projectId;
        this.fileName = fileName;
        this.contentType = contentType;
        this.fileSize = fileSize;
        this.uploadedAt = uploadedAt;
    }

    public Long getId() {
        return id;
    }

    public Long getProjectId() {
        return projectId;
    }

    public String getFileName() {
        return fileName;
    }

    public String getContentType() {
        return contentType;
    }

    public Long getFileSize() {
        return fileSize;
    }

    public LocalDateTime getUploadedAt() {
        return uploadedAt;
    }
}
