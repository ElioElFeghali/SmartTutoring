package com.example.tutoring.service;

import com.example.tutoring.entity.Coordinator;
import com.example.tutoring.repository.CoordinatorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CoordinatorService {

    private final CoordinatorRepository coordinatorRepository;

    public List<Coordinator> getAllCoordinators() {
        return coordinatorRepository.findAll();
    }

    public Coordinator getCoordinatorById(Integer id) {
        return coordinatorRepository.findById(id).orElse(null);
    }

    public Coordinator createCoordinator(Coordinator coordinator) {
        return coordinatorRepository.save(coordinator);
    }

    public Coordinator updateCoordinator(Integer id, Coordinator updatedCoordinator) {
        updatedCoordinator.setCoordinatorID(id);
        return coordinatorRepository.save(updatedCoordinator);
    }

    public void deleteCoordinator(Integer id) {
        coordinatorRepository.deleteById(id);
    }
}