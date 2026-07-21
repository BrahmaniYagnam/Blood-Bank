package com.bloodbank.app.service;

import com.bloodbank.app.dto.LoginRequest;
import com.bloodbank.app.dto.LoginResponse;
import com.bloodbank.app.dto.RegisterRequest;
import com.bloodbank.app.dto.UserDTO;
import com.bloodbank.app.exception.BadRequestException;
import com.bloodbank.app.exception.ResourceNotFoundException;
import com.bloodbank.app.model.User;
import com.bloodbank.app.repository.UserRepository;
import com.bloodbank.app.security.JwtTokenProvider;
import com.bloodbank.app.util.ModelMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AuthService {
    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @Autowired
    private ModelMapper modelMapper;

    public UserDTO register(RegisterRequest registerRequest) {
        log.info("Registering new user with email: {}", registerRequest.getEmail());

        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new BadRequestException("Email is already in use");
        }

        User user = new User();
        user.setName(registerRequest.getName());
        user.setEmail(registerRequest.getEmail());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setRole(registerRequest.getRole());
        user.setPhone(registerRequest.getPhone());
        user.setBloodType(registerRequest.getBloodType());
        user.setAddress(registerRequest.getAddress());
        user.setIsActive(true);

        User savedUser = userRepository.save(user);
        log.info("User registered successfully with id: {}", savedUser.getId());

        return modelMapper.convertToUserDTO(savedUser);
    }

    public LoginResponse login(LoginRequest loginRequest) {
        log.info("User login attempt with email: {}", loginRequest.getEmail());

        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", loginRequest.getEmail()));

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getEmail(),
                        loginRequest.getPassword()
                )
        );

        String token = jwtTokenProvider.generateToken(user.getId(), user.getEmail(), user.getRole());
        user.setLastLogin(java.time.LocalDateTime.now());
        userRepository.save(user);

        log.info("User logged in successfully: {}", loginRequest.getEmail());

        return new LoginResponse(token, user.getId(), user.getEmail(), user.getName(), user.getRole());
    }

    public boolean validateToken(String token) {
        return jwtTokenProvider.validateToken(token);
    }

    public Long getUserIdFromToken(String token) {
        return jwtTokenProvider.getUserIdFromJWT(token);
    }

    public String getEmailFromToken(String token) {
        return jwtTokenProvider.getEmailFromJWT(token);
    }
}
