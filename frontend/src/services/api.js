/**
 * API Service for Frontend-Backend Communication
 * Base URL: http://localhost:5000
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Default headers
const defaultHeaders = {
  'Content-Type': 'application/json',
};

/**
 * Helper function to handle API responses
 */
async function handleResponse(response) {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || `HTTP error! status: ${response.status}`);
  }
  
  return data;
}

/**
 * User API endpoints
 */
export const userAPI = {
  // Get all users
  getUsers: async (page = 1, perPage = 10) => {
    const response = await fetch(
      `${API_BASE_URL}/api/users?page=${page}&per_page=${perPage}`,
      {
        method: 'GET',
        headers: defaultHeaders,
      }
    );
    return handleResponse(response);
  },

  // Get a specific user
  getUser: async (userId) => {
    const response = await fetch(
      `${API_BASE_URL}/api/users/${userId}`,
      {
        method: 'GET',
        headers: defaultHeaders,
      }
    );
    return handleResponse(response);
  },

  // Create a new user
  createUser: async (userData) => {
    const response = await fetch(
      `${API_BASE_URL}/api/users`,
      {
        method: 'POST',
        headers: defaultHeaders,
        body: JSON.stringify(userData),
      }
    );
    return handleResponse(response);
  },

  // Update a user
  updateUser: async (userId, userData) => {
    const response = await fetch(
      `${API_BASE_URL}/api/users/${userId}`,
      {
        method: 'PUT',
        headers: defaultHeaders,
        body: JSON.stringify(userData),
      }
    );
    return handleResponse(response);
  },

  // Delete a user
  deleteUser: async (userId) => {
    const response = await fetch(
      `${API_BASE_URL}/api/users/${userId}`,
      {
        method: 'DELETE',
        headers: defaultHeaders,
      }
    );
    return handleResponse(response);
  },
};

/**
 * Task API endpoints
 */
export const taskAPI = {
  // Get all tasks
  getTasks: async (page = 1, perPage = 10, filters = {}) => {
    const params = new URLSearchParams({
      page,
      per_page: perPage,
      ...filters,
    });
    
    const response = await fetch(
      `${API_BASE_URL}/api/tasks?${params}`,
      {
        method: 'GET',
        headers: defaultHeaders,
      }
    );
    return handleResponse(response);
  },

  // Get a specific task
  getTask: async (taskId) => {
    const response = await fetch(
      `${API_BASE_URL}/api/tasks/${taskId}`,
      {
        method: 'GET',
        headers: defaultHeaders,
      }
    );
    return handleResponse(response);
  },

  // Create a new task
  createTask: async (taskData) => {
    const response = await fetch(
      `${API_BASE_URL}/api/tasks`,
      {
        method: 'POST',
        headers: defaultHeaders,
        body: JSON.stringify(taskData),
      }
    );
    return handleResponse(response);
  },

  // Update a task
  updateTask: async (taskId, taskData) => {
    const response = await fetch(
      `${API_BASE_URL}/api/tasks/${taskId}`,
      {
        method: 'PUT',
        headers: defaultHeaders,
        body: JSON.stringify(taskData),
      }
    );
    return handleResponse(response);
  },

  // Delete a task
  deleteTask: async (taskId) => {
    const response = await fetch(
      `${API_BASE_URL}/api/tasks/${taskId}`,
      {
        method: 'DELETE',
        headers: defaultHeaders,
      }
    );
    return handleResponse(response);
  },
};

/**
 * Health check to verify backend is running
 */
export const healthCheck = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/health`,
      {
        method: 'GET',
        headers: defaultHeaders,
      }
    );
    return handleResponse(response);
  } catch (error) {
    console.error('Backend is not accessible:', error);
    return null;
  }
};

export default {
  userAPI,
  taskAPI,
  healthCheck,
};
