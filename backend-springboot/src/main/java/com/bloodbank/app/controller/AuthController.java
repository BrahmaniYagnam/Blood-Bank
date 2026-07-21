package com.bloodbank.app.controller;

import com.bloodbank.app.dto.ApiResponse;
import com.bloodbank.app.dto.LoginRequest;
import com.bloodbank.app.dto.LoginResponse;
import com.bloodbank.app.dto.RegisterRequest;
import com.bloodbank.app.dto.UserDTO;
import com.bloodbank.app.service.AuthService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AuthController {
    private static final Logger log = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<UserDTO>> register(@Valid @RequestBody RegisterRequest registerRequest) {
        log.info("Register endpoint called for email: {}", registerRequest.getEmail());
        UserDTO user = authService.register(registerRequest);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("User registered successfully", user));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@Valid @RequestBody LoginRequest loginRequest) {
        log.info("Login endpoint called for email: {}", loginRequest.getEmail());
        LoginResponse loginResponse = authService.login(loginRequest);
        return ResponseEntity.ok(ApiResponse.success("Login successful", loginResponse));
    }

    @GetMapping("/validate/{token}")
    public ResponseEntity<ApiResponse<Boolean>> validateToken(@PathVariable String token) {
        log.info("Validate token endpoint called");
        boolean isValid = authService.validateToken(token);
        return ResponseEntity.ok(ApiResponse.success("Token validation result", isValid));
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> health() {
        log.info("Health check endpoint called");
        return ResponseEntity.ok(ApiResponse.success("Server is running", "Blood Bank Management System API"));
    }
}
