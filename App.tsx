import React, { useState } from 'react';
import ImageEditor from './components/ImageEditor';
import InstallApp from './components/InstallApp';
import { User } from './types';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  // Hardcoded Guest User to bypass Login
  const [user, setUser] = useState<User | null>({
    id: 'guest-id',
    name: 'Guest Preview',
    email: 'guest@celiarif.ai',
    photoUrl: 'https://ui-avatars.com/api/?name=Guest+User&background=2563EB&color=fff'
  });
  const [loading, setLoading] = useState(false);

  // Removed Firebase Auth Listeners and Login Logic

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f0f2f5]">
        <Spinner label="Loading Studio..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://i.imgur.com/KqlzI0P.png" 
              alt="Celia Rif Logo" 
              className="w-12 h-12 rounded-xl shadow-lg object-cover border border-gray-100"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }} 
            />
            <div className="hidden bg-gradient-to-br from-blue-600 to-indigo-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg">
              CR
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Celia Rif <span className="text-blue-600">AI Studio</span></h1>
              <p className="text-xs text-gray-500 font-medium">Powered by Gemini 2.5 Flash & Veo</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
             <div className="hidden md:flex items-center space-x-6 mr-2">
               {user?.photoUrl && (
                 <img src={user.photoUrl} alt={user.name} className="w-8 h-8 rounded-full border border-gray-200" />
               )}
               <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">Preview Mode</span>
            </div>
            <InstallApp />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <ImageEditor />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Celia Rif AI Studio. All rights reserved.</p>
          <p className="mt-2">Designed for creative professionals.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;