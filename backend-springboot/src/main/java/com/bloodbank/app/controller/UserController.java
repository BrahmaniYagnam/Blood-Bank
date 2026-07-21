package com.bloodbank.app.controller;

import com.bloodbank.app.dto.ApiResponse;
import com.bloodbank.app.dto.UserDTO;
import com.bloodbank.app.service.UserService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*", maxAge = 3600)
public class UserController {
    private static final Logger log = LoggerFactory.getLogger(UserController.class);

    @Autowired
    private UserService userService;

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<UserDTO>> getUserById(@PathVariable Long id) {
        log.info("Get user by id endpoint called for id: {}", id);
        UserDTO user = userService.getUserById(id);
        return ResponseEntity.ok(ApiResponse.success("User retrieved successfully", user));
    }

    @GetMapping("/email/{email}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<UserDTO>> getUserByEmail(@PathVariable String email) {
        log.info("Get user by email endpoint called for email: {}", email);
        UserDTO user = userService.getUserByEmail(email);
        return ResponseEntity.ok(ApiResponse.success("User retrieved successfully", user));
    }

    @GetMapping
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<UserDTO>>> getAllUsers() {
        log.info("Get all users endpoint called");
        List<UserDTO> users = userService.getAllUsers();
        return ResponseEntity.ok(ApiResponse.success("Users retrieved successfully", users));
    }

    @GetMapping("/active/list")
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<UserDTO>>> getAllActiveUsers() {
        log.info("Get all active users endpoint called");
        List<UserDTO> users = userService.getAllActiveUsers();
        return ResponseEntity.ok(ApiResponse.success("Active users retrieved successfully", users));
    }

    @GetMapping("/role/{role}")
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<UserDTO>>> getUsersByRole(@PathVariable String role) {
        log.info("Get users by role endpoint called for role: {}", role);
        List<UserDTO> users = userService.getUsersByRole(role);
        return ResponseEntity.ok(ApiResponse.success("Users retrieved successfully", users));
    }

    @GetMapping("/blood-type/{bloodType}")
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<UserDTO>>> getUsersByBloodType(@PathVariable String bloodType) {
        log.info("Get users by blood type endpoint called for blood type: {}", bloodType);
        List<UserDTO> users = userService.getUsersByBloodType(bloodType);
        return ResponseEntity.ok(ApiResponse.success("Users retrieved successfully", users));
    }

    @GetMapping("/paginated")
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<Page<UserDTO>>> getUsersWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "DESC") Sort.Direction direction) {
        log.info("Get paginated users endpoint called with page: {}, size: {}", page, size);
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
        Page<UserDTO> users = userService.getUsersWithPagination(pageable);
        return ResponseEntity.ok(ApiResponse.success("Users retrieved successfully", users));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<UserDTO>> updateUser(@PathVariable Long id, @Valid @RequestBody UserDTO userDTO) {
        log.info("Update user endpoint called for id: {}", id);
        UserDTO updatedUser = userService.updateUser(id, userDTO);
        return ResponseEntity.ok(ApiResponse.success("User updated successfully", updatedUser));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<String>> deleteUser(@PathVariable Long id) {
        log.info("Delete user endpoint called for id: {}", id);
        userService.deleteUser(id);
        return ResponseEntity.ok(ApiResponse.success("User deleted successfully", "User with id " + id + " has been deleted"));
    }

    @PutMapping("/{id}/deactivate")
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<String>> deactivateUser(@PathVariable Long id) {
        log.info("Deactivate user endpoint called for id: {}", id);
        userService.deactivateUser(id);
        return ResponseEntity.ok(ApiResponse.success("User deactivated successfully", "User with id " + id + " has been deactivated"));
    }

    @PostMapping("/{id}/change-password")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<UserDTO>> changePassword(@PathVariable Long id, @RequestBody Map<String, String> request) {
        log.info("Change password endpoint called for id: {}", id);
        String oldPassword = request.get("oldPassword");
        String newPassword = request.get("newPassword");
        UserDTO updatedUser = userService.changePassword(id, oldPassword, newPassword);
        return ResponseEntity.ok(ApiResponse.success("Password changed successfully", updatedUser));
    }
}
