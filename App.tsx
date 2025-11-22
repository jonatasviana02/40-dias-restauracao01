import React, { useState, useEffect } from 'react';
import { UserData, JournalEntry, AppMode } from './types';
import { DAYS_CONTENT } from './constants';
import DisclaimerModal from './components/DisclaimerModal';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import DayView from './components/DayView';

const STORAGE_KEY = 'restauracao_casamento_v1';

const INITIAL_STATE: UserData = {
  name: '',
  mode: null,
  currentDay: 1,
  completedDays: [],
  journal: {},
  hasAcceptedDisclaimer: false,
};

const App: React.FC = () => {
  const [user, setUser] = useState<UserData>(INITIAL_STATE);
  const [view, setView] = useState<'ONBOARDING' | 'DASHBOARD' | 'DAY_VIEW'>('ONBOARDING');
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // Load data on mount
  useEffect(() => {
    const loaded = localStorage.getItem(STORAGE_KEY);
    if (loaded) {
      try {
        const parsed = JSON.parse(loaded);
        setUser(parsed);
        // Determine view based on state
        if (!parsed.hasAcceptedDisclaimer || !parsed.name) {
          setView('ONBOARDING');
        } else {
          setView('DASHBOARD');
        }
      } catch (e) {
        console.error("Failed to load save data", e);
      }
    } else {
      // New user
      setView('ONBOARDING');
    }
    setLoading(false);
  }, []);

  // Save data on change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    }
  }, [user, loading]);

  const handleAcceptDisclaimer = () => {
    setUser(prev => ({ ...prev, hasAcceptedDisclaimer: true }));
  };

  const handleOnboardingComplete = (name: string, mode: AppMode) => {
    setUser(prev => ({ ...prev, name, mode }));
    setView('DASHBOARD');
  };

  const handleSelectDay = (dayNumber: number) => {
    setActiveDay(dayNumber);
    setView('DAY_VIEW');
  };

  const handleSaveJournal = (entry: JournalEntry) => {
    if (!activeDay) return;

    setUser(prev => {
      const newCompletedDays = prev.completedDays.includes(activeDay) 
        ? prev.completedDays 
        : [...prev.completedDays, activeDay];
      
      // Determine next current day pointer (if linearly progressing)
      const nextDay = Math.max(prev.currentDay, newCompletedDays.length + 1);

      return {
        ...prev,
        completedDays: newCompletedDays,
        currentDay: nextDay,
        journal: {
          ...prev.journal,
          [activeDay]: entry
        }
      };
    });
  };

  const handleBackToDashboard = () => {
    setActiveDay(null);
    setView('DASHBOARD');
  };

  if (loading) return null;

  if (!user.hasAcceptedDisclaimer) {
    return <DisclaimerModal onAccept={handleAcceptDisclaimer} />;
  }

  if (!user.name || !user.mode) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  if (view === 'DAY_VIEW' && activeDay) {
    const content = DAYS_CONTENT.find(d => d.dayNumber === activeDay);
    if (!content) return <div>Erro ao carregar dia.</div>;

    return (
      <DayView 
        content={content} 
        userMode={user.mode}
        savedJournal={user.journal[activeDay]}
        onSaveJournal={handleSaveJournal}
        onBack={handleBackToDashboard}
      />
    );
  }

  return (
    <Dashboard 
      user={user} 
      onSelectDay={handleSelectDay} 
    />
  );
};

export default App;