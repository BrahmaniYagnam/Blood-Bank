import axiosInstance from './axiosInstance';

/**
 * Welfare Section API endpoints
 * For donor welfare, benefits, health tracking, and support
 */

/**
 * Get donor health metrics
 * @returns {Promise<Object>} Health metrics data
 */
export const getHealthMetrics = async () => {
  try {
    const response = await axiosInstance.get('/welfare/health-metrics');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update donor health status
 * @param {Object} healthData - Health information
 * @returns {Promise<Object>} Updated health data
 */
export const updateHealthStatus = async (healthData) => {
  try {
    const response = await axiosInstance.post('/welfare/health-status', healthData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get donor benefits and rewards
 * @returns {Promise<Array>} List of benefits
 */
export const getDonorBenefits = async () => {
  try {
    const response = await axiosInstance.get('/welfare/benefits');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Claim a benefit
 * @param {string} benefitId - Benefit ID to claim
 * @returns {Promise<Object>} Claim response
 */
export const claimBenefit = async (benefitId) => {
  try {
    const response = await axiosInstance.post(`/welfare/benefits/${benefitId}/claim`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get wellness tips and articles
 * @returns {Promise<Array>} Wellness content
 */
export const getWellnessTips = async () => {
  try {
    const response = await axiosInstance.get('/welfare/wellness-tips');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get donor achievements and badges
 * @returns {Promise<Array>} List of achievements
 */
export const getAchievements = async () => {
  try {
    const response = await axiosInstance.get('/welfare/achievements');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get donation milestones
 * @returns {Promise<Object>} Milestone data
 */
export const getMilestones = async () => {
  try {
    const response = await axiosInstance.get('/welfare/milestones');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get support resources
 * @returns {Promise<Array>} Support resources and helplines
 */
export const getSupportResources = async () => {
  try {
    const response = await axiosInstance.get('/welfare/support-resources');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Submit welfare feedback
 * @param {Object} feedback - Feedback data
 * @returns {Promise<Object>} Submission response
 */
export const submitWelfareFeedback = async (feedback) => {
  try {
    const response = await axiosInstance.post('/welfare/feedback', feedback);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get nutrition guidelines for donors
 * @returns {Promise<Object>} Nutrition information
 */
export const getNutritionGuidelines = async () => {
  try {
    const response = await axiosInstance.get('/welfare/nutrition');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get eligibility checker results
 * @param {Object} checkData - Health check data
 * @returns {Promise<Object>} Eligibility status
 */
export const checkDonationEligibility = async (checkData) => {
  try {
    const response = await axiosInstance.post('/welfare/eligibility-check', checkData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get donor points/rewards balance
 * @returns {Promise<Object>} Points balance
 */
export const getRewardsBalance = async () => {
  try {
    const response = await axiosInstance.get('/welfare/rewards-balance');
    return response.data;
  } catch (error) {
    throw error;
  }
};