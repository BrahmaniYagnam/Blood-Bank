import { useState, useEffect, useCallback } from 'react';
import { getHospitalRequests } from '../services/BloodApi';

/**
 * Custom React Hook to fetch and manage hospital blood requests.
 * Increases React utilization by encapsulating plain JavaScript API logic.
 */
export const useHospitalRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getHospitalRequests().catch(() => []);
      setRequests(data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  return { requests, loading, fetchRequests };
};
