package com.bloodbank.app.service;

import com.bloodbank.app.dto.TaskDTO;
import com.bloodbank.app.exception.ResourceNotFoundException;
import com.bloodbank.app.model.Task;
import com.bloodbank.app.model.User;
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
public class TaskService {

    private static final Logger log = LoggerFactory.getLogger(TaskService.class);

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    public TaskDTO createTask(Long userId, TaskDTO taskDTO) {
        log.info("Creating new task for user: {}", userId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Task task = new Task();
        task.setTitle(taskDTO.getTitle());
        task.setDescription(taskDTO.getDescription());
        task.setStatus(taskDTO.getStatus() != null ? taskDTO.getStatus() : "pending");
        task.setPriority(taskDTO.getPriority() != null ? taskDTO.getPriority() : "medium");
        task.setCategory(taskDTO.getCategory());
        task.setTags(taskDTO.getTags());
        task.setProgress(taskDTO.getProgress() != null ? taskDTO.getProgress() : 0);
        task.setDueDate(taskDTO.getDueDate());
        task.setUser(user);

        if (taskDTO.getAssigneeId() != null) {
            User assignee = userRepository.findById(taskDTO.getAssigneeId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", taskDTO.getAssigneeId()));
            task.setAssignee(assignee);
        }

        Task savedTask = taskRepository.save(task);
        log.info("Task created successfully with id: {}", savedTask.getId());

        return modelMapper.convertToTaskDTO(savedTask);
    }

    public TaskDTO getTaskById(Long id) {
        log.info("Fetching task with id: {}", id);
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));
        return modelMapper.convertToTaskDTO(task);
    }

    public List<TaskDTO> getTasksByUserId(Long userId) {
        log.info("Fetching tasks for user: {}", userId);
        userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return taskRepository.findByUserId(userId).stream()
                .map(modelMapper::convertToTaskDTO)
                .collect(Collectors.toList());
    }

    public List<TaskDTO> getTasksByStatus(String status) {
        log.info("Fetching tasks with status: {}", status);
        return taskRepository.findByStatus(status).stream()
                .map(modelMapper::convertToTaskDTO)
                .collect(Collectors.toList());
    }

    public List<TaskDTO> getTasksByPriority(String priority) {
        log.info("Fetching tasks with priority: {}", priority);
        return taskRepository.findByPriority(priority).stream()
                .map(modelMapper::convertToTaskDTO)
                .collect(Collectors.toList());
    }

    public List<TaskDTO> getTasksAssignedToUser(Long userId) {
        log.info("Fetching tasks assigned to user: {}", userId);
        userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return taskRepository.findAssignedToUser(userId).stream()
                .map(modelMapper::convertToTaskDTO)
                .collect(Collectors.toList());
    }

    public List<TaskDTO> getPendingTasks() {
        log.info("Fetching pending tasks");
        return taskRepository.findPendingTasks().stream()
                .map(modelMapper::convertToTaskDTO)
                .collect(Collectors.toList());
    }

    public Page<TaskDTO> getAllTasks(Pageable pageable) {
        log.info("Fetching all tasks with pagination: {}", pageable);
        Page<Task> tasks = taskRepository.findAll(pageable);
        List<TaskDTO> taskDTOs = tasks.getContent().stream()
                .map(modelMapper::convertToTaskDTO)
                .collect(Collectors.toList());
        return new PageImpl<>(taskDTOs, pageable, tasks.getTotalElements());
    }

    public TaskDTO updateTask(Long id, TaskDTO taskDTO) {
        log.info("Updating task with id: {}", id);
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));

        if (taskDTO.getTitle() != null) {
            task.setTitle(taskDTO.getTitle());
        }
        if (taskDTO.getDescription() != null) {
            task.setDescription(taskDTO.getDescription());
        }
        if (taskDTO.getStatus() != null) {
            task.setStatus(taskDTO.getStatus());
        }
        if (taskDTO.getPriority() != null) {
            task.setPriority(taskDTO.getPriority());
        }
        if (taskDTO.getCategory() != null) {
            task.setCategory(taskDTO.getCategory());
        }
        if (taskDTO.getTags() != null) {
            task.setTags(taskDTO.getTags());
        }
        if (taskDTO.getProgress() != null) {
            task.setProgress(taskDTO.getProgress());
        }
        if (taskDTO.getDueDate() != null) {
            task.setDueDate(taskDTO.getDueDate());
        }
        if (taskDTO.getCompletionDate() != null) {
            task.setCompletionDate(taskDTO.getCompletionDate());
        }
        if (taskDTO.getAssigneeId() != null) {
            User assignee = userRepository.findById(taskDTO.getAssigneeId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", taskDTO.getAssigneeId()));
            task.setAssignee(assignee);
        }

        Task updatedTask = taskRepository.save(task);
        log.info("Task updated successfully with id: {}", id);

        return modelMapper.convertToTaskDTO(updatedTask);
    }

    public void deleteTask(Long id) {
        log.info("Deleting task with id: {}", id);
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));
        taskRepository.delete(task);
        log.info("Task deleted successfully with id: {}", id);
    }

    public TaskDTO completeTask(Long id) {
        log.info("Completing task with id: {}", id);
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));
        task.setStatus("completed");
        task.setProgress(100);
        task.setCompletionDate(LocalDateTime.now());
        Task completedTask = taskRepository.save(task);
        log.info("Task completed successfully with id: {}", id);

        return modelMapper.convertToTaskDTO(completedTask);
    }
}
