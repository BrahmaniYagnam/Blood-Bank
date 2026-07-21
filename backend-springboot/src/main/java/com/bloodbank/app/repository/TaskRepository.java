package com.bloodbank.app.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.bloodbank.app.model.Task;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    
    @Query("SELECT t FROM Task t WHERE t.user.id = :userId ORDER BY t.createdAt DESC")
    List<Task> findByUserId(@Param("userId") Long userId);
    
    @Query("SELECT t FROM Task t WHERE t.status = :status ORDER BY t.createdAt DESC")
    List<Task> findByStatus(@Param("status") String status);
    
    @Query("SELECT t FROM Task t WHERE t.priority = :priority ORDER BY t.createdAt DESC")
    List<Task> findByPriority(@Param("priority") String priority);
    
    @Query("SELECT t FROM Task t WHERE t.assignee.id = :userId ORDER BY t.createdAt DESC")
    List<Task> findAssignedToUser(@Param("userId") Long userId);
    
    @Query("SELECT t FROM Task t WHERE t.dueDate BETWEEN :startDate AND :endDate ORDER BY t.dueDate ASC")
    List<Task> findByDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT t FROM Task t WHERE t.status != 'completed' ORDER BY t.dueDate ASC")
    List<Task> findPendingTasks();
}
