import axiosInstance from './axiosInstance';

/**
 * Chat and Messaging API endpoints
 */

/**
 * Get all conversations for current user
 * @returns {Promise<Array>} List of conversations
 */
export const getConversations = async () => {
  try {
    const response = await axiosInstance.get('/chat/conversations');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get messages for a specific conversation
 * @param {string} conversationId - Conversation ID
 * @returns {Promise<Array>} List of messages
 */
export const getMessages = async (conversationId) => {
  try {
    const response = await axiosInstance.get(`/chat/conversations/${conversationId}/messages`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Send a new message
 * @param {string} conversationId - Conversation ID
 * @param {string} message - Message text
 * @returns {Promise<Object>} Sent message
 */
export const sendMessage = async (conversationId, message) => {
  try {
    const response = await axiosInstance.post(`/chat/conversations/${conversationId}/messages`, {
      message,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new conversation
 * @param {string} recipientId - User ID to chat with
 * @returns {Promise<Object>} Created conversation
 */
export const createConversation = async (recipientId) => {
  try {
    const response = await axiosInstance.post('/chat/conversations', {
      recipientId,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Mark messages as read
 * @param {string} conversationId - Conversation ID
 * @returns {Promise<Object>} Success response
 */
export const markAsRead = async (conversationId) => {
  try {
    const response = await axiosInstance.patch(`/chat/conversations/${conversationId}/read`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get unread message count
 * @returns {Promise<number>} Unread count
 */
export const getUnreadCount = async () => {
  try {
    const response = await axiosInstance.get('/chat/unread-count');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Search users for chat
 * @param {string} query - Search query
 * @returns {Promise<Array>} List of users
 */
export const searchUsers = async (query) => {
  try {
    const response = await axiosInstance.get(`/chat/users/search?q=${query}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};