import { useState, useEffect, useCallback } from 'react';
import { getBloodInventory, getBloodBankStats } from '../services/BloodApi';

/**
 * Custom React Hook to fetch and manage blood bank dashboard data.
 * Increases React utilization by encapsulating plain JavaScript API logic.
 */
export const useBloodBankData = () => {
  const [inventory, setInventory] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [inventoryData, statsData] = await Promise.all([
        getBloodInventory().catch(() => []),
        getBloodBankStats().catch(() => null),
      ]);

      setInventory(inventoryData);
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return { inventory, stats, loading, fetchDashboardData };
};
