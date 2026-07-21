import { useState, useEffect } from 'react';
import { useAuth } from '../Authenticationcontext/useAthu';
import {
  getHealthMetrics,
  getDonorBenefits,
  getAchievements,
  getWellnessTips,
  getSupportResources,
  getNutritionGuidelines,
  getRewardsBalance,
  claimBenefit,
} from '../services/WelfareApi';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';

/**
 * Welfare Page Component
 * Donor welfare, benefits, health tracking, and support
 */
const Welfare = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [healthMetrics, setHealthMetrics] = useState(null);
  const [benefits, setBenefits] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [wellnessTips, setWellnessTips] = useState([]);
  const [supportResources, setSupportResources] = useState([]);
  const [nutrition, setNutrition] = useState(null);
  const [rewardsBalance, setRewardsBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showBenefitModal, setShowBenefitModal] = useState(false);
  const [selectedBenefit, setSelectedBenefit] = useState(null);

  useEffect(() => {
    fetchWelfareData();
  }, []);

  const fetchWelfareData = async () => {
    setLoading(true);
    try {
      const [
        metricsData,
        benefitsData,
        achievementsData,
        tipsData,
        resourcesData,
        nutritionData,
        rewardsData,
      ] = await Promise.all([
        getHealthMetrics().catch(() => null),
        getDonorBenefits().catch(() => []),
        getAchievements().catch(() => []),
        getWellnessTips().catch(() => []),
        getSupportResources().catch(() => []),
        getNutritionGuidelines().catch(() => null),
        getRewardsBalance().catch(() => ({ balance: 0 })),
      ]);

      setHealthMetrics(metricsData);
      setBenefits(benefitsData.benefits || mockBenefits);
      setAchievements(achievementsData.achievements || mockAchievements);
      setWellnessTips(tipsData.tips || mockWellnessTips);
      setSupportResources(resourcesData.resources || mockSupportResources);
      setNutrition(nutritionData);
      setRewardsBalance(rewardsData.balance || 1250);
    } catch (error) {
      console.error('Error fetching welfare data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClaimBenefit = async (benefit) => {
    try {
      await claimBenefit(benefit.id);
      setShowBenefitModal(false);
      fetchWelfareData();
      alert('Benefit claimed successfully!');
    } catch (error) {
      console.error('Error claiming benefit:', error);
      alert('Failed to claim benefit. Please try again.');
    }
  };

  // Mock data for demonstration
  const mockBenefits = [
    {
      id: 1,
      title: 'Free Health Checkup',
      description: 'Annual comprehensive health checkup at partner hospitals',
      points: 500,
      icon: '🏥',
      category: 'Health',
    },
    {
      id: 2,
      title: 'Meal Voucher',
      description: '$20 meal voucher at partner restaurants',
      points: 200,
      icon: '🍽️',
      category: 'Food',
    },
    {
      id: 3,
      title: 'Donation Certificate',
      description: 'Official certificate of appreciation',
      points: 100,
      icon: '📜',
      category: 'Recognition',
    },
    {
      id: 4,
      title: 'Fitness Membership',
      description: '3 months free gym membership',
      points: 800,
      icon: '💪',
      category: 'Wellness',
    },
  ];

  const mockAchievements = [
    { id: 1, title: 'First Donation', icon: '🌟', unlocked: true, date: '2024-01-15' },
    { id: 2, title: '5 Donations', icon: '🏆', unlocked: true, date: '2024-06-20' },
    { id: 3, title: '10 Donations', icon: '🥇', unlocked: true, date: '2024-12-10' },
    { id: 4, title: 'Lifesaver', icon: '💝', unlocked: false },
    { id: 5, title: 'Hero Status', icon: '🦸', unlocked: false },
    { id: 6, title: 'Legend', icon: '👑', unlocked: false },
  ];

  const mockWellnessTips = [
    {
      id: 1,
      title: 'Stay Hydrated',
      content: 'Drink plenty of water before and after donating blood to help your body recover.',
      category: 'Hydration',
    },
    {
      id: 2,
      title: 'Iron-Rich Diet',
      content: 'Include iron-rich foods like spinach, red meat, and lentils in your diet.',
      category: 'Nutrition',
    },
    {
      id: 3,
      title: 'Rest Well',
      content: 'Get adequate sleep and avoid strenuous activities for 24 hours after donation.',
      category: 'Recovery',
    },
  ];

  const mockSupportResources = [
    {
      id: 1,
      title: 'Donor Helpline',
      contact: '1-800-DONATE',
      description: '24/7 support for donors',
      icon: '📞',
    },
    {
      id: 2,
      title: 'Medical Consultation',
      contact: 'health@bloodbank.org',
      description: 'Free medical advice for donors',
      icon: '⚕️',
    },
    {
      id: 3,
      title: 'Emergency Support',
      contact: '911',
      description: 'For urgent medical assistance',
      icon: '🚨',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-medical-teal border-t-transparent"></div>
          <p className="mt-4 text-slate-600 font-medium">Loading welfare information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Donor Welfare 💝</h1>
          <p className="text-slate-600">
            Your health, rewards, and well-being matter to us
          </p>
        </div>

        {/* Rewards Balance */}
        <Card className="mb-8 bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm mb-1">Your Reward Points</p>
              <p className="text-4xl font-bold">{rewardsBalance}</p>
              <p className="text-purple-100 text-sm mt-1">Keep donating to earn more!</p>
            </div>
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <Card className="mb-8">
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
            {['overview', 'benefits', 'achievements', 'wellness', 'support'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg font-medium text-sm capitalize transition-colors ${
                  activeTab === tab
                    ? 'bg-medical-teal text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </Card>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card title="Health Metrics" subtitle="Your donation health stats">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-700">Last Donation</span>
                  <span className="font-semibold text-slate-900">15 days ago</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-700">Next Eligible Date</span>
                  <span className="font-semibold text-green-600">Available Now</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-700">Total Donations</span>
                  <span className="font-semibold text-slate-900">12</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-700">Lives Impacted</span>
                  <span className="font-semibold text-red-600">36+</span>
                </div>
              </div>
            </Card>

            <Card title="Recent Achievements" subtitle="Your milestones">
              <div className="space-y-3">
                {achievements.slice(0, 4).map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      achievement.unlocked ? 'bg-green-50' : 'bg-slate-50 opacity-50'
                    }`}
                  >
                    <div className="text-3xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">{achievement.title}</p>
                      {achievement.unlocked && (
                        <p className="text-xs text-green-600">
                          Unlocked on {new Date(achievement.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    {achievement.unlocked && (
                      <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Benefits Tab */}
        {activeTab === 'benefits' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <Card key={benefit.id} hover className="relative overflow-hidden">
                <div className="absolute top-3 right-3 text-4xl opacity-20">{benefit.icon}</div>
                <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium mb-3">
                  {benefit.category}
                </span>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-slate-600 mb-4">{benefit.description}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="flex items-center gap-1 text-purple-600 font-semibold">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {benefit.points}
                  </div>
                  <Button
                    variant={rewardsBalance >= benefit.points ? 'primary' : 'secondary'}
                    size="sm"
                    disabled={rewardsBalance < benefit.points}
                    onClick={() => {
                      setSelectedBenefit(benefit);
                      setShowBenefitModal(true);
                    }}
                  >
                    Claim
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {achievements.map((achievement) => (
              <Card
                key={achievement.id}
                className={`text-center ${
                  achievement.unlocked ? 'bg-gradient-to-br from-yellow-50 to-yellow-100' : 'opacity-50'
                }`}
              >
                <div className="text-6xl mb-3">{achievement.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-1">{achievement.title}</h3>
                {achievement.unlocked ? (
                  <p className="text-xs text-green-600">
                    ✓ Unlocked {new Date(achievement.date).toLocaleDateString()}
                  </p>
                ) : (
                  <p className="text-xs text-slate-500">🔒 Locked</p>
                )}
              </Card>
            ))}
          </div>
        )}

        {/* Wellness Tab */}
        {activeTab === 'wellness' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card title="Wellness Tips" subtitle="Stay healthy and strong">
              <div className="space-y-4">
                {wellnessTips.map((tip) => (
                  <div key={tip.id} className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-slate-900">{tip.title}</h4>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                        {tip.category}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{tip.content}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Nutrition Guidelines" subtitle="What to eat before & after donation">
              <div className="space-y-3">
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">Before Donation</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• Drink 2-3 glasses of water</li>
                    <li>• Eat iron-rich foods (spinach, red meat)</li>
                    <li>• Avoid fatty foods</li>
                    <li>• Get good sleep</li>
                  </ul>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg">
                  <h4 className="font-semibold text-orange-900 mb-2">After Donation</h4>
                  <ul className="text-sm text-orange-800 space-y-1">
                    <li>• Rest for 10-15 minutes</li>
                    <li>• Drink plenty of fluids</li>
                    <li>• Eat a healthy snack</li>
                    <li>• Avoid heavy exercise for 24 hours</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Support Tab */}
        {activeTab === 'support' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportResources.map((resource) => (
              <Card key={resource.id} hover>
                <div className="text-4xl mb-3">{resource.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-2">{resource.title}</h3>
                <p className="text-sm text-slate-600 mb-3">{resource.description}</p>
                <a
                  href={`tel:${resource.contact}`}
                  className="text-medical-teal font-semibold hover:underline"
                >
                  {resource.contact}
                </a>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Benefit Claim Modal */}
      <Modal
        isOpen={showBenefitModal}
        onClose={() => setShowBenefitModal(false)}
        title="Claim Benefit"
        size="md"
      >
        {selectedBenefit && (
          <div className="text-center">
            <div className="text-6xl mb-4">{selectedBenefit.icon}</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{selectedBenefit.title}</h3>
            <p className="text-slate-600 mb-4">{selectedBenefit.description}</p>
            <div className="flex items-center justify-center gap-2 mb-6 text-purple-600 font-semibold">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-2xl">{selectedBenefit.points} Points</span>
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={() => setShowBenefitModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={() => handleClaimBenefit(selectedBenefit)}
                className="flex-1"
              >
                Confirm Claim
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Welfare;