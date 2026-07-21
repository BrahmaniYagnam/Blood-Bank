package com.bloodbank.app.service;

import com.bloodbank.app.dto.CommentDTO;
import com.bloodbank.app.exception.ResourceNotFoundException;
import com.bloodbank.app.model.Comment;
import com.bloodbank.app.model.Task;
import com.bloodbank.app.model.User;
import com.bloodbank.app.repository.CommentRepository;
import com.bloodbank.app.repository.TaskRepository;
import com.bloodbank.app.repository.UserRepository;
import com.bloodbank.app.util.ModelMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class CommentService {
    private static final Logger log = LoggerFactory.getLogger(CommentService.class);

    @Autowired
    private CommentRepository commentRepository;

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    public CommentDTO createComment(Long taskId, Long userId, CommentDTO commentDTO) {
        log.info("Creating new comment for task: {} by user: {}", taskId, userId);
        
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", taskId));
        
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Comment comment = new Comment();
        comment.setContent(commentDTO.getContent());
        comment.setTask(task);
        comment.setUser(user);
        comment.setLikes(0);
        comment.setEdited(false);

        Comment savedComment = commentRepository.save(comment);
        log.info("Comment created successfully with id: {}", savedComment.getId());

        return modelMapper.convertToCommentDTO(savedComment);
    }

    public CommentDTO getCommentById(Long id) {
        log.info("Fetching comment with id: {}", id);
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment", "id", id));
        return modelMapper.convertToCommentDTO(comment);
    }

    public List<CommentDTO> getCommentsByTaskId(Long taskId) {
        log.info("Fetching comments for task: {}", taskId);
        taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", taskId));
        return commentRepository.findByTaskId(taskId).stream()
                .map(modelMapper::convertToCommentDTO)
                .collect(Collectors.toList());
    }

    public List<CommentDTO> getCommentsByUserId(Long userId) {
        log.info("Fetching comments for user: {}", userId);
        userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return commentRepository.findByUserId(userId).stream()
                .map(modelMapper::convertToCommentDTO)
                .collect(Collectors.toList());
    }

    public Page<CommentDTO> getCommentsWithPagination(Pageable pageable) {
        log.info("Fetching comments with pagination: {}", pageable);
        Page<Comment> comments = commentRepository.findAll(pageable);
        List<CommentDTO> commentDTOs = comments.getContent().stream()
                .map(modelMapper::convertToCommentDTO)
                .collect(Collectors.toList());
        return new PageImpl<>(commentDTOs, pageable, comments.getTotalElements());
    }

    public CommentDTO updateComment(Long id, CommentDTO commentDTO) {
        log.info("Updating comment with id: {}", id);
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment", "id", id));

        if (commentDTO.getContent() != null) {
            comment.setContent(commentDTO.getContent());
            comment.setEdited(true);
        }

        comment.setUpdatedAt(LocalDateTime.now());
        Comment updatedComment = commentRepository.save(comment);
        log.info("Comment updated successfully with id: {}", id);

        return modelMapper.convertToCommentDTO(updatedComment);
    }

    public void deleteComment(Long id) {
        log.info("Deleting comment with id: {}", id);
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment", "id", id));
        commentRepository.delete(comment);
        log.info("Comment deleted successfully with id: {}", id);
    }

    public CommentDTO likeComment(Long id) {
        log.info("Liking comment with id: {}", id);
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment", "id", id));
        comment.setLikes(comment.getLikes() + 1);
        Comment updatedComment = commentRepository.save(comment);
        log.info("Comment liked successfully with id: {}", id);

        return modelMapper.convertToCommentDTO(updatedComment);
    }

    public CommentDTO unlikeComment(Long id) {
        log.info("Unliking comment with id: {}", id);
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment", "id", id));
        if (comment.getLikes() > 0) {
            comment.setLikes(comment.getLikes() - 1);
        }
        Comment updatedComment = commentRepository.save(comment);
        log.info("Comment unliked successfully with id: {}", id);

        return modelMapper.convertToCommentDTO(updatedComment);
    }
}
