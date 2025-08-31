import { useState, useEffect } from 'react';

export interface FoodItem {
  id: number;
  naam: string;
  calorieen: number;
  eiwitten: number;
  koolhydraten: number;
  vetten: number;
  vezels: number;
  portie: number;
  category: string;
  icon: string;
}

export interface MealEntry {
  id: string;
  foodId: number;
  foodName: string;
  portieSize: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  date: string;
  mealType: string;
}

export interface CheckInData {
  date: string;
  weight: number;
  bodyFat: number;
  reflection: {
    stressLevel: number; // 1-10
    sleepQuality: number; // 1-10
    energyLevel: number; // 1-10
    hungerLevel: number; // 1-10
    compliance: number; // 1-10 "Hoe goed hield je je aan je plan?"
  };
  macros: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
}

export interface DailyTracking {
  date: string;
  water: number; // in liters
  sleep: number; // in hours
  steps: number;
  workouts: {
    type: string;
    duration: number; // in minutes
  }[];
}

export const useAppData = () => {
  const [checkIns, setCheckIns] = useState<CheckInData[]>([]);
  const [mealEntries, setMealEntries] = useState<MealEntry[]>([]);
  const [dailyTracking, setDailyTracking] = useState<DailyTracking[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [currentMacros, setCurrentMacros] = useState({
    calories: 2100,
    protein: 140,
    carbs: 220,
    fat: 75,
    fiber: 25
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const storedCheckIns = JSON.parse(localStorage.getItem('checkins') || '[]');
    const storedMeals = JSON.parse(localStorage.getItem('mealEntries') || '[]');
    const storedTracking = JSON.parse(localStorage.getItem('dailyTracking') || '[]');
    const storedProfile = JSON.parse(localStorage.getItem('userProfile') || 'null');
    const storedMacros = JSON.parse(localStorage.getItem('currentMacros') || JSON.stringify(currentMacros));
    
    setCheckIns(storedCheckIns);
    setMealEntries(storedMeals);
    setDailyTracking(storedTracking);
    setUserProfile(storedProfile);
    setCurrentMacros(storedMacros);
  }, []);

  const addCheckIn = (checkIn: CheckInData) => {
    const updatedCheckIns = [...checkIns, checkIn];
    setCheckIns(updatedCheckIns);
    setCurrentMacros(checkIn.macros);
    localStorage.setItem('checkins', JSON.stringify(updatedCheckIns));
    localStorage.setItem('currentMacros', JSON.stringify(checkIn.macros));
  };

  const addMealEntry = (entry: MealEntry) => {
    const updatedEntries = [...mealEntries, entry];
    setMealEntries(updatedEntries);
    localStorage.setItem('mealEntries', JSON.stringify(updatedEntries));
  };

  const updateDailyTracking = (date: string, updates: Partial<DailyTracking>) => {
    const existingIndex = dailyTracking.findIndex(d => d.date === date);
    let updatedTracking;
    
    if (existingIndex >= 0) {
      updatedTracking = [...dailyTracking];
      updatedTracking[existingIndex] = { ...updatedTracking[existingIndex], ...updates };
    } else {
      const newEntry: DailyTracking = {
        date,
        water: 0,
        sleep: 0,
        steps: 0,
        workouts: [],
        ...updates
      };
      updatedTracking = [...dailyTracking, newEntry];
    }
    
    setDailyTracking(updatedTracking);
    localStorage.setItem('dailyTracking', JSON.stringify(updatedTracking));
  };

  const getMealEntriesForDate = (date: string): MealEntry[] => {
    return mealEntries.filter(entry => entry.date === date);
  };

  const getDailyTrackingForDate = (date: string): DailyTracking | null => {
    return dailyTracking.find(d => d.date === date) || null;
  };

  const getCurrentIntakeForDate = (date: string) => {
    const entries = getMealEntriesForDate(date);
    return entries.reduce(
      (acc, entry) => ({
        calories: acc.calories + entry.calories,
        protein: acc.protein + entry.protein,
        carbs: acc.carbs + entry.carbs,
        fat: acc.fat + entry.fat,
        fiber: acc.fiber + entry.fiber
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
    );
  };

  const saveUserProfile = (profile: any) => {
    setUserProfile(profile);
    localStorage.setItem('userProfile', JSON.stringify(profile));
  };

  const updateCurrentMacros = (macros: any) => {
    setCurrentMacros(macros);
    localStorage.setItem('currentMacros', JSON.stringify(macros));
  };

  return {
    checkIns,
    mealEntries,
    dailyTracking,
    userProfile,
    currentMacros,
    addCheckIn,
    addMealEntry,
    updateDailyTracking,
    getMealEntriesForDate,
    getDailyTrackingForDate,
    getCurrentIntakeForDate,
    saveUserProfile,
    updateCurrentMacros
  };
};