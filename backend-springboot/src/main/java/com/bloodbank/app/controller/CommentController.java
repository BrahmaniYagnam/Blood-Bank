package com.bloodbank.app.controller;

import com.bloodbank.app.dto.ApiResponse;
import com.bloodbank.app.dto.CommentDTO;
import com.bloodbank.app.service.CommentService;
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

@RestController
@RequestMapping("/api/comments")
@CrossOrigin(origins = "*", maxAge = 3600)
public class CommentController {
    private static final Logger log = LoggerFactory.getLogger(CommentController.class);

    @Autowired
    private CommentService commentService;

    @PostMapping("/task/{taskId}/user/{userId}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<CommentDTO>> createComment(
            @PathVariable Long taskId,
            @PathVariable Long userId,
            @Valid @RequestBody CommentDTO commentDTO) {
        log.info("Create comment endpoint called for task: {}, user: {}", taskId, userId);
        CommentDTO createdComment = commentService.createComment(taskId, userId, commentDTO);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Comment created successfully", createdComment));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<CommentDTO>> getCommentById(@PathVariable Long id) {
        log.info("Get comment by id endpoint called for id: {}", id);
        CommentDTO comment = commentService.getCommentById(id);
        return ResponseEntity.ok(ApiResponse.success("Comment retrieved successfully", comment));
    }

    @GetMapping("/task/{taskId}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<CommentDTO>>> getCommentsByTaskId(@PathVariable Long taskId) {
        log.info("Get comments by task id endpoint called for task: {}", taskId);
        List<CommentDTO> comments = commentService.getCommentsByTaskId(taskId);
        return ResponseEntity.ok(ApiResponse.success("Comments retrieved successfully", comments));
    }

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<CommentDTO>>> getCommentsByUserId(@PathVariable Long userId) {
        log.info("Get comments by user id endpoint called for user: {}", userId);
        List<CommentDTO> comments = commentService.getCommentsByUserId(userId);
        return ResponseEntity.ok(ApiResponse.success("Comments retrieved successfully", comments));
    }

    @GetMapping
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<Page<CommentDTO>>> getCommentsWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "DESC") Sort.Direction direction) {
        log.info("Get comments with pagination endpoint called");
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
        Page<CommentDTO> comments = commentService.getCommentsWithPagination(pageable);
        return ResponseEntity.ok(ApiResponse.success("Comments retrieved successfully", comments));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<CommentDTO>> updateComment(@PathVariable Long id, @Valid @RequestBody CommentDTO commentDTO) {
        log.info("Update comment endpoint called for id: {}", id);
        CommentDTO updatedComment = commentService.updateComment(id, commentDTO);
        return ResponseEntity.ok(ApiResponse.success("Comment updated successfully", updatedComment));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<String>> deleteComment(@PathVariable Long id) {
        log.info("Delete comment endpoint called for id: {}", id);
        commentService.deleteComment(id);
        return ResponseEntity.ok(ApiResponse.success("Comment deleted successfully", "Comment with id " + id + " has been deleted"));
    }

    @PostMapping("/{id}/like")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<CommentDTO>> likeComment(@PathVariable Long id) {
        log.info("Like comment endpoint called for id: {}", id);
        CommentDTO likedComment = commentService.likeComment(id);
        return ResponseEntity.ok(ApiResponse.success("Comment liked successfully", likedComment));
    }

    @PostMapping("/{id}/unlike")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<CommentDTO>> unlikeComment(@PathVariable Long id) {
        log.info("Unlike comment endpoint called for id: {}", id);
        CommentDTO unlikedComment = commentService.unlikeComment(id);
        return ResponseEntity.ok(ApiResponse.success("Comment unliked successfully", unlikedComment));
    }
}
