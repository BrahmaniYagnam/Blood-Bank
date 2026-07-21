import axiosInstance from './axiosInstance';

/**
 * Blood Inventory and Donor Request APIs
 */

/**
 * Get blood inventory
 * @returns {Promise<Array>} Blood inventory data
 */
export const getBloodInventory = async () => {
  try {
    const response = await axiosInstance.get('/blood/inventory');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get blood requests for donor
 * @returns {Promise<Array>} Blood requests
 */
export const getDonorRequests = async () => {
  try {
    const response = await axiosInstance.get('/donor/requests');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get donor's donation history
 * @returns {Promise<Array>} Donation history
 */
export const getDonationHistory = async () => {
  try {
    const response = await axiosInstance.get('/donor/history');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a blood request
 * @param {Object} requestData - Blood request data
 * @returns {Promise<Object>} Created request
 */
export const createBloodRequest = async (requestData) => {
  try {
    const response = await axiosInstance.post('/blood/request', requestData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update blood request status
 * @param {string} requestId - Request ID
 * @param {string} status - New status
 * @returns {Promise<Object>} Updated request
 */
export const updateRequestStatus = async (requestId, status) => {
  try {
    const response = await axiosInstance.patch(`/blood/request/${requestId}`, { status });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Schedule donation appointment
 * @param {Object} appointmentData - Appointment data
 * @returns {Promise<Object>} Created appointment
 */
export const scheduleDonation = async (appointmentData) => {
  try {
    const response = await axiosInstance.post('/donor/appointment', appointmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get upcoming appointments
 * @returns {Promise<Array>} Upcoming appointments
 */
export const getUpcomingAppointments = async () => {
  try {
    const response = await axiosInstance.get('/donor/appointments');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get blood bank statistics
 * @returns {Promise<Object>} Statistics data
 */
export const getBloodBankStats = async () => {
  try {
    const response = await axiosInstance.get('/bloodbank/stats');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get hospital blood requests
 * @returns {Promise<Array>} Blood requests
 */
export const getHospitalRequests = async () => {
  try {
    const response = await axiosInstance.get('/hospital/requests');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all users (Admin only)
 * @returns {Promise<Array>} Users list
 */
export const getAllUsers = async () => {
  try {
    const response = await axiosInstance.get('/admin/users');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all blood requests (Admin only)
 * @returns {Promise<Array>} All blood requests
 */
export const getAllBloodRequests = async () => {
  try {
    const response = await axiosInstance.get('/admin/requests');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get system analytics (Admin only)
 * @returns {Promise<Object>} System analytics
 */
export const getSystemAnalytics = async () => {
  try {
    const response = await axiosInstance.get('/admin/analytics');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Search for donors by blood type
 * @param {string} bloodType - Blood type to search
 * @returns {Promise<Array>} Available donors
 */
export const searchDonorsByBloodType = async (bloodType) => {
  try {
    const response = await axiosInstance.get(`/donor/search?bloodType=${bloodType}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update blood inventory
 * @param {Object} inventoryData - Inventory update data
 * @returns {Promise<Object>} Updated inventory
 */
export const updateBloodInventory = async (inventoryData) => {
  try {
    const response = await axiosInstance.put('/blood/inventory', inventoryData);
    return response.data;
  } catch (error) {
    throw error;
  }
};