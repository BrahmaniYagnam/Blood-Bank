import { useState, useEffect } from 'react';
import {
  getDonorRequests,
  getDonationHistory,
  getUpcomingAppointments,
} from '../services/BloodApi';

/**
 * Custom React Hook to fetch and manage dashboard data.
 * This converts previous plain JavaScript side-effects into a reusable React Hook.
 */
export const useDashboardData = () => {
  const [requests, setRequests] = useState([]);
  const [history, setHistory] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        // Fetch all dashboard data concurrently
        const [requestsData, historyData, appointmentsData] = await Promise.all([
          getDonorRequests().catch(() => []),
          getDonationHistory().catch(() => []),
          getUpcomingAppointments().catch(() => []),
        ]);

        setRequests(requestsData);
        setHistory(historyData);
        setAppointments(appointmentsData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return { requests, history, appointments, loading };
};
