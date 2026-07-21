package com.bloodbank.app.util;

import com.bloodbank.app.dto.UserDTO;
import com.bloodbank.app.dto.TaskDTO;
import com.bloodbank.app.dto.CommentDTO;
import com.bloodbank.app.model.User;
import com.bloodbank.app.model.Task;
import com.bloodbank.app.model.Comment;
import org.springframework.stereotype.Component;

@Component
public class ModelMapper {

    public UserDTO convertToUserDTO(User user) {
        if (user == null) {
            return null;
        }

        UserDTO userDTO = new UserDTO();
        userDTO.setId(user.getId());
        userDTO.setName(user.getName());
        userDTO.setEmail(user.getEmail());
        userDTO.setRole(user.getRole());
        userDTO.setPhone(user.getPhone());
        userDTO.setBloodType(user.getBloodType());
        userDTO.setAddress(user.getAddress());
        userDTO.setIsActive(user.getIsActive());
        userDTO.setLastLogin(user.getLastLogin());
        userDTO.setProfileImage(user.getProfileImage());
        userDTO.setBio(user.getBio());
        userDTO.setDepartment(user.getDepartment());
        userDTO.setCreatedAt(user.getCreatedAt());
        userDTO.setUpdatedAt(user.getUpdatedAt());

        return userDTO;
    }

    public User convertToUser(UserDTO userDTO) {
        if (userDTO == null) {
            return null;
        }

        User user = new User();
        user.setId(userDTO.getId());
        user.setName(userDTO.getName());
        user.setEmail(userDTO.getEmail());
        user.setRole(userDTO.getRole());
        user.setPhone(userDTO.getPhone());
        user.setBloodType(userDTO.getBloodType());
        user.setAddress(userDTO.getAddress());
        user.setIsActive(userDTO.getIsActive());
        user.setProfileImage(userDTO.getProfileImage());
        user.setBio(userDTO.getBio());
        user.setDepartment(userDTO.getDepartment());

        return user;
    }

    public TaskDTO convertToTaskDTO(Task task) {
        if (task == null) {
            return null;
        }

        TaskDTO taskDTO = new TaskDTO();
        taskDTO.setId(task.getId());
        taskDTO.setTitle(task.getTitle());
        taskDTO.setDescription(task.getDescription());
        taskDTO.setStatus(task.getStatus());
        taskDTO.setPriority(task.getPriority());
        taskDTO.setCategory(task.getCategory());
        taskDTO.setTags(task.getTags());
        taskDTO.setProgress(task.getProgress());
        taskDTO.setDueDate(task.getDueDate());
        taskDTO.setCompletionDate(task.getCompletionDate());
        taskDTO.setUserId(task.getUser().getId());
        if (task.getAssignee() != null) {
            taskDTO.setAssigneeId(task.getAssignee().getId());
        }
        taskDTO.setCreatedAt(task.getCreatedAt());
        taskDTO.setUpdatedAt(task.getUpdatedAt());

        return taskDTO;
    }

    public Task convertToTask(TaskDTO taskDTO) {
        if (taskDTO == null) {
            return null;
        }

        Task task = new Task();
        task.setId(taskDTO.getId());
        task.setTitle(taskDTO.getTitle());
        task.setDescription(taskDTO.getDescription());
        task.setStatus(taskDTO.getStatus());
        task.setPriority(taskDTO.getPriority());
        task.setCategory(taskDTO.getCategory());
        task.setTags(taskDTO.getTags());
        task.setProgress(taskDTO.getProgress());
        task.setDueDate(taskDTO.getDueDate());
        task.setCompletionDate(taskDTO.getCompletionDate());

        return task;
    }

    public CommentDTO convertToCommentDTO(Comment comment) {
        if (comment == null) {
            return null;
        }

        CommentDTO commentDTO = new CommentDTO();
        commentDTO.setId(comment.getId());
        commentDTO.setContent(comment.getContent());
        commentDTO.setTaskId(comment.getTask().getId());
        commentDTO.setUserId(comment.getUser().getId());
        commentDTO.setLikes(comment.getLikes());
        commentDTO.setEdited(comment.getEdited());
        commentDTO.setCreatedAt(comment.getCreatedAt());
        commentDTO.setUpdatedAt(comment.getUpdatedAt());

        return commentDTO;
    }

    public Comment convertToComment(CommentDTO commentDTO) {
        if (commentDTO == null) {
            return null;
        }

        Comment comment = new Comment();
        comment.setId(commentDTO.getId());
        comment.setContent(commentDTO.getContent());
        comment.setLikes(commentDTO.getLikes());

        return comment;
    }
}
