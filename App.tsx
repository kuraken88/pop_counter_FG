import React, { useEffect, useState, useRef } from 'react';
import RecipePanel from './components/RecipePanel';
import LinePanel from './components/LinePanel';
import AdminPanel from './components/AdminPanel';
import { logVisitToApi, prepareVisitPayload } from './services/visitor';

const App: React.FC = () => {
  const [totalVisits, setTotalVisits] = useState<number | null>(null);
  const [isAdminVisible, setIsAdminVisible] = useState(false);
  const hasLoggedRef = useRef(false);
  const pressedKeys = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Prevent double logging in React Strict Mode
    if (hasLoggedRef.current) return;
    hasLoggedRef.current = true;

    const logVisit = async () => {
      const payload = prepareVisitPayload();
      console.log('Recording visit:', payload);
      const visits = await logVisitToApi(payload);
      if (visits !== null) {
        setTotalVisits(visits);
      }
    };

    logVisit();
  }, []);

  useEffect(() => {
    // Keyboard shortcut: Press "e" and "m" together to open admin panel
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in an input field
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      const key = e.key.toLowerCase();
      
      // Close admin panel with Escape key
      if (key === 'escape' && isAdminVisible) {
        setIsAdminVisible(false);
        return;
      }

      pressedKeys.current.add(key);

      // Check if both "e" and "m" are pressed
      if (pressedKeys.current.has('e') && pressedKeys.current.has('m')) {
        setIsAdminVisible(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      pressedKeys.current.delete(key);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isAdminVisible]);

  return (
    <div className="flex flex-col md:flex-row h-full w-full">
      {/* Admin Panel - Hidden, accessible via keyboard shortcut (e + m) */}
      <AdminPanel isVisible={isAdminVisible} onClose={() => setIsAdminVisible(false)} />

      {/* Left / Top Side - Recipe */}
      <RecipePanel url="https://www.pelican14.co.jp/blog.php#a02" />

      {/* Right / Bottom Side - LINE Contacts */}
      <LinePanel />

      {/* Visitor Counter - Bottom Right Floating Badge */}
      <div className="fixed bottom-4 right-4 z-50 pointer-events-none select-none">
        <div className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-sm rounded-full px-4 py-1.5 text-xs font-medium text-gray-500">
          {totalVisits !== null ? `累計訪問数: ${totalVisits}` : '集計中...'}
        </div>
      </div>
    </div>
  );
};

export default App;