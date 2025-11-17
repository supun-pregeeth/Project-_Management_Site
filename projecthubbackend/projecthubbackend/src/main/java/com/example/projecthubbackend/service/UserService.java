package com.example.projecthubbackend.service;

import org.springframework.stereotype.Service;
import com.example.projecthubbackend.repo.UserRepository;
import com.example.projecthubbackend.model.User;
import com.example.projecthubbackend.payload.SignupRequest;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder encoder;

    public UserService(UserRepository userRepository, BCryptPasswordEncoder encoder) {
        this.userRepository = userRepository;
        this.encoder = encoder;
    }

    public User register(SignupRequest req){
        if(userRepository.existsByEmail(req.email())){
            throw new IllegalArgumentException("Email already in use");
        }
        User u = new User();
        u.setName(req.name());
        u.setEmail(req.email());
        u.setPassword(encoder.encode(req.password()));
        return userRepository.save(u);
    }

    public User authenticate(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Invalid email"));

        if (!encoder.matches(password, user.getPassword())) {
            throw new IllegalArgumentException("Invalid password");
        }

        return user;
    }
    }

