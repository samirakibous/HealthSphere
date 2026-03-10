import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

export type Workout = {
  id: string;
  type: string;
  duration: number;
  intensity: 'faible' | 'moyenne' | 'élevée';
  date: string;
  notes?: string;
};

interface WorkoutContextProps {
  workouts: Workout[];
  loading: boolean;
  error: string;
  addWorkout: (workout: Workout) => void;
  deleteWorkout: (id: string) => void;
}

const WorkoutContext = createContext<WorkoutContextProps | undefined>(undefined);

export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error('useWorkout must be used within a WorkoutProvider');
  }
  return context;
};

export const WorkoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadWorkouts = async () => {
      try {
        const data = await AsyncStorage.getItem('workouts');
        if (data) {
          setWorkouts(JSON.parse(data));
        }
      } catch (e) {
        setError('Erreur de chargement des séances.');
      } finally {
        setLoading(false);
      }
    };
    loadWorkouts();
  }, []);

  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem('workouts', JSON.stringify(workouts)).catch(() => {
        setError('Erreur de sauvegarde des séances.');
      });
    }
  }, [workouts, loading]);

  const addWorkout = (workout: Workout) => {
    setWorkouts(prev => [...prev, workout]);
  };

  const deleteWorkout = (id: string) => {
    setWorkouts(prev => prev.filter(w => w.id !== id));
  };

  return (
    <WorkoutContext.Provider value={{ workouts, loading, error, addWorkout, deleteWorkout }}>
      {children}
    </WorkoutContext.Provider>
  );
};
