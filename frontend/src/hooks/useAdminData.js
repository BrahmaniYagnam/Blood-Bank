import { useState, useEffect, useCallback } from 'react';
import { getAllUsers, getAllBloodRequests, getSystemAnalytics } from '../services/BloodApi';

/**
 * Custom React Hook to fetch and manage admin dashboard data.
 * Increases React utilization by encapsulating plain JavaScript API logic.
 */
export const useAdminData = () => {
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [usersData, requestsData, analyticsData] = await Promise.all([
        getAllUsers().catch(() => []),
        getAllBloodRequests().catch(() => []),
        getSystemAnalytics().catch(() => null),
      ]);

      setUsers(usersData);
      setRequests(requestsData);
      setAnalytics(analyticsData);
    } catch (error) {
      console.error('Error fetching admin dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return { users, requests, analytics, loading, fetchDashboardData };
};
