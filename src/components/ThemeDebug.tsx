import { useTheme } from '../contexts/ThemeContext';
import { useEffect, useState } from 'react';

export default function ThemeDebug() {
  const { theme } = useTheme();
  const [htmlClass, setHtmlClass] = useState('');
  const [bodyClass, setBodyClass] = useState('');

  useEffect(() => {
    const checkClasses = () => {
      setHtmlClass(document.documentElement.className);
      setBodyClass(document.body.className);
    };
    
    checkClasses();
    const interval = setInterval(checkClasses, 1000);
    
    return () => clearInterval(interval);
  }, [theme]);

  // Only show in development
  if (import.meta.env.PROD) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[999] bg-black/90 text-white p-4 rounded-lg text-xs font-mono max-w-sm">
      <div className="font-bold mb-2">🔍 Theme Debug</div>
      <div>Context Theme: <span className="text-green-400">{theme}</span></div>
      <div>HTML Class: <span className="text-blue-400">{htmlClass || 'none'}</span></div>
      <div>Body Class: <span className="text-purple-400">{bodyClass || 'none'}</span></div>
      <div className="mt-2 text-yellow-400">
        {theme === 'professional' ? '💼 Professional Mode' : '🎃 Horror Mode'}
      </div>
    </div>
  );
}
