import { useState, useEffect } from 'react';
import { useAuth } from '../Authenticationcontext/useAthu';
import {
  getDonorRequests,
  getDonationHistory,
  getUpcomingAppointments,
  scheduleDonation,
} from '../services/bloodApi';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';

/**
 * Donor Dashboard Component
 * Displays donor-specific information and actions
 */
 const DonorDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [history, setHistory] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch all dashboard data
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

  const handleScheduleAppointment = () => {
    setShowAppointmentModal(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-300">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-medical-teal border-t-transparent"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Welcome back, {user?.name || 'Donor'}! 👋
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Thank you for being a lifesaver. Here's your donation overview.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white shadow-lg shadow-red-500/20 dark:shadow-none border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm mb-1">Total Donations</p>
                <p className="text-3xl font-bold drop-shadow-sm">{history.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/20 dark:shadow-none border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm mb-1">Lives Saved</p>
                <p className="text-3xl font-bold drop-shadow-sm">{(history.length * 3) || 0}</p>
                <p className="text-xs text-blue-100 mt-1 opacity-80">Est. 3 per donation</p>
              </div>
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg shadow-green-500/20 dark:shadow-none border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1">Blood Type</p>
                <p className="text-3xl font-bold drop-shadow-sm">{user?.bloodType || 'N/A'}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/20 dark:shadow-none border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm mb-1">Next Donation</p>
                <p className="text-lg font-bold drop-shadow-sm">
                  {appointments.length > 0 ? 'Scheduled' : 'Not Set'}
                </p>
                <p className="text-xs text-purple-100 mt-1 opacity-80">
                  {appointments.length > 0
                    ? new Date(appointments[0]?.date).toLocaleDateString()
                    : 'Schedule now'}
                </p>
              </div>
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <Card>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                variant="primary"
                onClick={handleScheduleAppointment}
                className="w-full h-full min-h-[56px]"
              >
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Schedule Donation
              </Button>

              <Button variant="outline" className="w-full h-full min-h-[56px] dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800">
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Find Blood Banks
              </Button>

              <Button variant="outline" className="w-full h-full min-h-[56px] dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800">
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                View Certificates
              </Button>
            </div>
          </Card>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Donation Requests */}
          <Card title="Blood Requests Near You" subtitle="Help someone in need">
            <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar pr-2">
              {requests.length > 0 ? (
                requests.map((request) => (
                  <div
                    key={request.id}
                    className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent dark:border-slate-700/50"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Blood Type: {request.bloodType}
                      </span>
                      <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold border border-red-200 dark:border-red-800/50">
                        Urgent
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-2 font-medium">
                      {request.hospital || 'Hospital Name'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 flex items-center">
                      <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      {request.location || 'Location'} • {request.distance || '2.5 km'} away
                    </p>
                    <Button variant="primary" size="sm" className="w-full">
                      Respond to Request
                    </Button>
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 font-medium">No active requests at the moment</p>
                </div>
              )}
            </div>
          </Card>

          {/* Donation History */}
          <Card title="Recent Donation History" subtitle="Your lifesaving journey">
            <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar pr-2">
              {history.length > 0 ? (
                history.slice(0, 5).map((donation, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent dark:border-slate-700/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center border border-green-200 dark:border-green-800/50">
                        <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {donation.bloodBank || 'Blood Bank Name'}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {donation.units || 1} unit(s) • <span className="font-medium text-red-600 dark:text-red-400">{donation.bloodType || user?.bloodType}</span>
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-200">
                        {new Date(donation.date).toLocaleDateString()}
                      </p>
                      <span className="inline-block mt-1 px-2.5 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-medium border border-green-200 dark:border-green-800/50">
                        {donation.status || 'Completed'}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 font-medium mb-1">No donation history yet</p>
                  <p className="text-sm text-slate-500">
                    Schedule your first donation to start saving lives
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Appointment Modal */}
      <Modal
        isOpen={showAppointmentModal}
        onClose={() => setShowAppointmentModal(false)}
        title="Schedule Blood Donation"
        size="md"
      >
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Choose a convenient date and location for your blood donation.
        </p>
        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Select Date
            </label>
            <input
              type="date"
              className="w-full px-4 py-2.5 bg-white dark:bg-dark-bg text-slate-900 dark:text-white border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-teal transition-all custom-calendar-icon"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Select Blood Bank
            </label>
            <select className="w-full px-4 py-2.5 bg-white dark:bg-dark-bg text-slate-900 dark:text-white border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-teal transition-all">
              <option value="">Choose a blood bank</option>
              <option value="1">City Blood Bank - 2.5 km away</option>
              <option value="2">General Hospital Blood Bank - 4.0 km away</option>
              <option value="3">Red Cross Blood Center - 6.2 km away</option>
            </select>
          </div>
          <div className="flex gap-4 pt-4 mt-2 border-t border-slate-100 dark:border-slate-700/50">
            <Button
              variant="secondary"
              onClick={() => setShowAppointmentModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button variant="primary" type="submit" className="flex-1">
              Schedule Appointment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DonorDashboard;