package com.example.projecthubbackend.service;

import com.example.projecthubbackend.DTO.ProjectRequest;
import com.example.projecthubbackend.model.PostProject;
import com.example.projecthubbackend.repo.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {

    private final ProjectRepository repo;

    public ProjectService(ProjectRepository repo) {
        this.repo = repo;
    }

    public PostProject createProject(ProjectRequest req) {
        PostProject project = new PostProject();
        project.setTitle(req.getTitle());
        project.setDescription(req.getDescription());
        project.setCategory(req.getCategory());
        project.setRequiredSkills(req.getRequiredSkills());
        project.setTeamSize(req.getTeamSize());
        project.setDeadline(req.getDeadline());
        project.setContactEmail(req.getContactEmail());
        project.setResources(req.getResources());
        project.setLearningOutcomes(req.getLearningOutcomes());
        project.setStatus(req.getStatus() != null ? req.getStatus() : "open");

        return repo.save(project);
    }

    public List<PostProject> getAllProjects() {
        return repo.findAll();
    }

    public Optional<PostProject> getProject(Long id) {
        return repo.findById(id);
    }

    public void deleteProject(Long id) {
        repo.deleteById(id);
    }
}
