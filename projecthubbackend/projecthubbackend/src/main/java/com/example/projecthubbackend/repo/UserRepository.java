package com.example.projecthubbackend.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.projecthubbackend.model.User;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
}
