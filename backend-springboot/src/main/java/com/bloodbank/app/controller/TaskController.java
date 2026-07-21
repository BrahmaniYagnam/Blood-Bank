import com.bloodbank.app.dto.ApiResponse;
import com.bloodbank.app.dto.TaskDTO;
import com.bloodbank.app.service.TaskService;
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
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "*", maxAge = 3600)
public class TaskController {
    private static final Logger log = LoggerFactory.getLogger(TaskController.class);

    @Autowired
    private TaskService taskService;

    @PostMapping("/user/{userId}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<TaskDTO>> createTask(@PathVariable Long userId, @Valid @RequestBody TaskDTO taskDTO) {
        log.info("Create task endpoint called for user: {}", userId);
        TaskDTO createdTask = taskService.createTask(userId, taskDTO);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Task created successfully", createdTask));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<TaskDTO>> getTaskById(@PathVariable Long id) {
        log.info("Get task by id endpoint called for id: {}", id);
        TaskDTO task = taskService.getTaskById(id);
        return ResponseEntity.ok(ApiResponse.success("Task retrieved successfully", task));
    }

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<TaskDTO>>> getTasksByUserId(@PathVariable Long userId) {
        log.info("Get tasks by user id endpoint called for user: {}", userId);
        List<TaskDTO> tasks = taskService.getTasksByUserId(userId);
        return ResponseEntity.ok(ApiResponse.success("Tasks retrieved successfully", tasks));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<TaskDTO>>> getTasksByStatus(@PathVariable String status) {
        log.info("Get tasks by status endpoint called for status: {}", status);
        List<TaskDTO> tasks = taskService.getTasksByStatus(status);
        return ResponseEntity.ok(ApiResponse.success("Tasks retrieved successfully", tasks));
    }

    @GetMapping("/priority/{priority}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<TaskDTO>>> getTasksByPriority(@PathVariable String priority) {
        log.info("Get tasks by priority endpoint called for priority: {}", priority);
        List<TaskDTO> tasks = taskService.getTasksByPriority(priority);
        return ResponseEntity.ok(ApiResponse.success("Tasks retrieved successfully", tasks));
    }

    @GetMapping("/assigned/{userId}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<TaskDTO>>> getTasksAssignedToUser(@PathVariable Long userId) {
        log.info("Get tasks assigned to user endpoint called for user: {}", userId);
        List<TaskDTO> tasks = taskService.getTasksAssignedToUser(userId);
        return ResponseEntity.ok(ApiResponse.success("Tasks retrieved successfully", tasks));
    }

    @GetMapping("/pending/list")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<List<TaskDTO>>> getPendingTasks() {
        log.info("Get pending tasks endpoint called");
        List<TaskDTO> tasks = taskService.getPendingTasks();
        return ResponseEntity.ok(ApiResponse.success("Pending tasks retrieved successfully", tasks));
    }

    @GetMapping
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<Page<TaskDTO>>> getAllTasks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "DESC") Sort.Direction direction) {
        log.info("Get all tasks endpoint called with pagination");
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
        Page<TaskDTO> tasks = taskService.getAllTasks(pageable);
        return ResponseEntity.ok(ApiResponse.success("Tasks retrieved successfully", tasks));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<TaskDTO>> updateTask(@PathVariable Long id, @Valid @RequestBody TaskDTO taskDTO) {
        log.info("Update task endpoint called for id: {}", id);
        TaskDTO updatedTask = taskService.updateTask(id, taskDTO);
        return ResponseEntity.ok(ApiResponse.success("Task updated successfully", updatedTask));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<String>> deleteTask(@PathVariable Long id) {
        log.info("Delete task endpoint called for id: {}", id);
        taskService.deleteTask(id);
        return ResponseEntity.ok(ApiResponse.success("Task deleted successfully", "Task with id " + id + " has been deleted"));
    }

    @PutMapping("/{id}/complete")
    @PreAuthorize("hasRole('DONOR') or hasRole('HOSPITAL') or hasRole('BLOOD_BANK')")
    public ResponseEntity<ApiResponse<TaskDTO>> completeTask(@PathVariable Long id) {
        log.info("Complete task endpoint called for id: {}", id);
        TaskDTO completedTask = taskService.completeTask(id);
        return ResponseEntity.ok(ApiResponse.success("Task completed successfully", completedTask));
    }
}
