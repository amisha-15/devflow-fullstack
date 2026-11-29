package com.devflow.repository;

import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.devflow.entity.IssueActivity;
import org.springframework.data.domain.Page;

public interface IssueActivityRepository
        extends JpaRepository<IssueActivity, Long>{
	
	List<IssueActivity> findByIssueIdOrderByCreatedAtDesc(Long issueId);
	
	 org.springframework.data.domain.Page<IssueActivity>
	    findByIssueIdOrderByCreatedAtDesc(Long issueId, Pageable pageable);
	 
	 Page<IssueActivity> findAllByOrderByCreatedAtDesc(Pageable pageable);
	 
	 void deleteByIssueId(Long issueId);
}