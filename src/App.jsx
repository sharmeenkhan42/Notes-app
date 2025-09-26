import { useState, useEffect } from 'react';
import QuickCapture from './components/QuickCapture';
import Navigation from './components/Navigation';
import Notes from './components/Notes';
import Login from './components/Login';

const STORAGE_KEY = 'userNotes';

function App() {
  const [user, setUser] = useState(null); // simple user simulation: null or { username }
  const [notes, setNotes] = useState([]);
  const [activeType, setActiveType] = useState(null);

  // Load notes for user from localStorage
  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`${STORAGE_KEY}_${user.username}`);
      setNotes(saved ? JSON.parse(saved) : []);
    } else {
      setNotes([]);
    }
  }, [user]);

  // Save notes to localStorage when notes change
  useEffect(() => {
    if (user) {
      localStorage.setItem(`${STORAGE_KEY}_${user.username}`, JSON.stringify(notes));
    }
  }, [notes, user]);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold">Welcome, {user.username}</h1>
          <button
            onClick={() => setUser(null)}
            className="mt-4 sm:mt-0 bg-red-600 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-3 space-y-8">
            <QuickCapture notes={notes} activeType={activeType} setActiveType={setActiveType} />
            <Navigation />
          </div>

          <div className="md:col-span-9 space-y-6">
            <Notes
              notes={notes}
              setNotes={setNotes}
              activeType={activeType}
              setActiveType={setActiveType}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
