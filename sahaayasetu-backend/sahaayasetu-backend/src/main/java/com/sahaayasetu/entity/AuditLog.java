package com.sahaayasetu.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "audit_logs")
public class AuditLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String actor;
    private String action;
    private String recordId;
    private String statusChange;
    private LocalDateTime timestamp = LocalDateTime.now();

    public Long getId() { return id; }
    public String getActor() { return actor; }
    public void setActor(String actor) { this.actor = actor; }
    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }
    public String getRecordId() { return recordId; }
    public void setRecordId(String recordId) { this.recordId = recordId; }
    public String getStatusChange() { return statusChange; }
    public void setStatusChange(String statusChange) { this.statusChange = statusChange; }
    public LocalDateTime getTimestamp() { return timestamp; }
}