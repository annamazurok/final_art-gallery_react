import { useNavigate } from 'react-router-dom';

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 flex items-center justify-center p-4">
      <div className="text-center text-white max-w-2xl">
        <svg className="w-24 h-24 mx-auto mb-6 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
        </svg>
        <h1 className="text-6xl font-bold mb-4">Art Gallery</h1>
        <p className="text-xl mb-8 opacity-90">
          Art Collection Management System
        </p>
        <button
          onClick={() => navigate('/home')}
          className="bg-white text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105"
        >
          Enter System
        </button>
      </div>
    </div>
  );
};

export default WelcomePage;