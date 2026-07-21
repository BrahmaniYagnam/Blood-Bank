import { Link } from 'react-router-dom';
import Button from '../components/Button';
import homeHeroImg from '../assets/medical_home_hero.png';

/**
 * Home Page Component
 * Landing page for the Blood Donor Management System
 */
const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-300 relative overflow-hidden">
      {/* Background blobs for rich aesthetics */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-red-400/20 dark:bg-red-900/20 blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-teal-400/20 dark:bg-teal-900/20 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10 flex flex-col-reverse lg:flex-row items-center gap-12">
        
        {/* Left Side: Text & Actions */}
        <div className="lg:w-1/2 text-center lg:text-left animate-slide-up">
          {/* Main Heading */}
          <div className="mb-8">
            <span className="inline-block px-5 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full text-sm font-bold mb-6 shadow-sm border border-red-200 dark:border-red-800/50">
              Save Lives Today
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight leading-tight">
              Blood Donation <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 dark:from-red-500 dark:to-red-300 drop-shadow-sm">
                Made Simple
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-10 font-light">
              Connect donors with those in need. Manage blood inventory efficiently. 
              Save lives with our comprehensive blood management platform.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mb-16">
            <Link to="/register">
              <Button variant="primary" size="lg" className="w-full sm:w-auto text-lg px-8 py-4 rounded-full shadow-glow">
                Register Now
                <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-4 rounded-full dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800">
                Sign In
              </Button>
            </Link>
          </div>

          {/* Stats Glassmorphism */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto lg:mx-0">
            <div className="glass-card rounded-2xl p-4 text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <p className="text-3xl font-black text-red-600 dark:text-red-400 mb-1 drop-shadow-sm">10K+</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wider">Donors</p>
            </div>
            <div className="glass-card rounded-2xl p-4 text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <p className="text-3xl font-black text-red-600 dark:text-red-400 mb-1 drop-shadow-sm">50K+</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wider">Lives Saved</p>
            </div>
            <div className="glass-card rounded-2xl p-4 text-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <p className="text-3xl font-black text-red-600 dark:text-red-400 mb-1 drop-shadow-sm">200+</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wider">Banks</p>
            </div>
            <div className="glass-card rounded-2xl p-4 text-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <p className="text-3xl font-black text-red-600 dark:text-red-400 mb-1 drop-shadow-sm">100+</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wider">Hospitals</p>
            </div>
          </div>
        </div>

        {/* Right Side: Hero Image */}
        <div className="lg:w-1/2 relative w-full max-w-lg mx-auto lg:max-w-none animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="relative w-full aspect-square rounded-[3rem] overflow-hidden shadow-2xl glass-card border border-white/20 dark:border-slate-700/50 p-2">
            <img 
              src={homeHeroImg} 
              alt="Medical Hero Illustration" 
              className="w-full h-full object-cover rounded-[2.5rem] transform hover:scale-105 transition-transform duration-700"
            />
            {/* Glowing orb behind the image to make it pop */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-red-500/20 dark:bg-red-500/30 blur-[100px] -z-10 rounded-full mix-blend-screen"></div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white dark:bg-dark-card py-24 relative z-10 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              A comprehensive solution for managing blood donations and inventory
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-3xl hover:shadow-xl dark:hover:shadow-none hover:-translate-y-2 transition-all duration-300 border border-transparent dark:border-slate-700">
              <div className="w-14 h-14 bg-red-100 dark:bg-red-900/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <svg className="w-7 h-7 text-red-600 dark:text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Easy Donation</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Schedule donations quickly and easily. Find nearby blood banks and book appointments in seconds.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-3xl hover:shadow-xl dark:hover:shadow-none hover:-translate-y-2 transition-all duration-300 border border-transparent dark:border-slate-700">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <svg className="w-7 h-7 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Real-time Inventory</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Track blood inventory in real-time. Manage stock levels efficiently across all your blood banks.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-3xl hover:shadow-xl dark:hover:shadow-none hover:-translate-y-2 transition-all duration-300 border border-transparent dark:border-slate-700">
              <div className="w-14 h-14 bg-green-100 dark:bg-green-900/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <svg className="w-7 h-7 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                  <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Secure & Reliable</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Your data is protected with industry-standard security. Reliable 24/7 access to critical information.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="blood-gradient py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 drop-shadow-md">
            Ready to Make a Difference?
          </h2>
          <p className="text-red-100 text-xl md:text-2xl mb-10 max-w-2xl mx-auto font-light">
            Join thousands of donors saving lives every day. Your contribution matters.
          </p>
          <Link to="/register">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-red-600 hover:bg-slate-50 text-lg px-10 py-4 rounded-full shadow-xl hover:-translate-y-1 transition-transform"
            >
              Get Started Now
              <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-black text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center opacity-80">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <p className="mb-6 font-medium text-slate-300">
            © 2026 Blood Donor Management System. All rights reserved.
          </p>
          <div className="flex justify-center gap-8">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;