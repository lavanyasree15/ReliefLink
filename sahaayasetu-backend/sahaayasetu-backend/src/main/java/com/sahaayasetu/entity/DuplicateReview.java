package com.sahaayasetu.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "duplicate_reviews")
public class DuplicateReview {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String suspectNeedId;
    private String originalNeedId;
    private String matchedCriteria;
    private String confidenceNote;
    private String reviewStatus = "Pending Review";
    private String reviewedBy;
    private LocalDateTime reviewedAt;

    public Long getId() { return id; }
    public String getSuspectNeedId() { return suspectNeedId; }
    public void setSuspectNeedId(String suspectNeedId) { this.suspectNeedId = suspectNeedId; }
    public String getOriginalNeedId() { return originalNeedId; }
    public void setOriginalNeedId(String originalNeedId) { this.originalNeedId = originalNeedId; }
    public String getMatchedCriteria() { return matchedCriteria; }
    public void setMatchedCriteria(String matchedCriteria) { this.matchedCriteria = matchedCriteria; }
    public String getConfidenceNote() { return confidenceNote; }
    public void setConfidenceNote(String confidenceNote) { this.confidenceNote = confidenceNote; }
    public String getReviewStatus() { return reviewStatus; }
    public void setReviewStatus(String reviewStatus) { this.reviewStatus = reviewStatus; }
    public String getReviewedBy() { return reviewedBy; }
    public void setReviewedBy(String reviewedBy) { this.reviewedBy = reviewedBy; }
    public LocalDateTime getReviewedAt() { return reviewedAt; }
    public void setReviewedAt(LocalDateTime reviewedAt) { this.reviewedAt = reviewedAt; }
}