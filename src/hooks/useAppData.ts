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
  measurements: {
    waist: number; // cm
    chest: number; // cm
    arms: number; // cm
    legs: number; // cm
  };
  reflection: {
    stressLevel: number; // 1-10
    sleepQuality: number; // 1-10
    energyLevel: number; // 1-10
    hungerLevel: number; // 1-10
    compliance: number; // 1-10 "Hoe goed hield je je aan je plan?"
  };
  dietType: string; // e.g., "Keto", "Afvallen", "Bulken", etc.
  macros: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
}

export interface TrainingSchedule {
  [key: string]: 'training' | 'rust'; // key is day of week (0-6, Sunday = 0)
}

export interface CyclingSettings {
  enabled: boolean;
  highLowRatio: number; // e.g., 1.3 means high days get 30% more calories
  proteinConstant: boolean; // keep protein same on both days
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
  const [trainingSchedule, setTrainingSchedule] = useState<TrainingSchedule>({
    '1': 'training', // Monday
    '2': 'rust',    // Tuesday  
    '3': 'training', // Wednesday
    '4': 'rust',    // Thursday
    '5': 'training', // Friday
    '6': 'rust',    // Saturday
    '0': 'rust'     // Sunday
  });
  const [cyclingSettings, setCyclingSettings] = useState<CyclingSettings>({
    enabled: true,
    highLowRatio: 1.3,
    proteinConstant: true
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const storedCheckIns = JSON.parse(localStorage.getItem('checkins') || '[]');
    const storedMeals = JSON.parse(localStorage.getItem('mealEntries') || '[]');
    const storedTracking = JSON.parse(localStorage.getItem('dailyTracking') || '[]');
    const storedProfile = JSON.parse(localStorage.getItem('userProfile') || 'null');
    const storedMacros = JSON.parse(localStorage.getItem('currentMacros') || JSON.stringify(currentMacros));
    const storedSchedule = JSON.parse(localStorage.getItem('trainingSchedule') || JSON.stringify(trainingSchedule));
    const storedCycling = JSON.parse(localStorage.getItem('cyclingSettings') || JSON.stringify(cyclingSettings));
    
    setCheckIns(storedCheckIns);
    setMealEntries(storedMeals);
    setDailyTracking(storedTracking);
    setUserProfile(storedProfile);
    setCurrentMacros(storedMacros);
    setTrainingSchedule(storedSchedule);
    setCyclingSettings(storedCycling);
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

  const updateTrainingSchedule = (schedule: TrainingSchedule) => {
    setTrainingSchedule(schedule);
    localStorage.setItem('trainingSchedule', JSON.stringify(schedule));
  };

  const updateCyclingSettings = (settings: CyclingSettings) => {
    setCyclingSettings(settings);
    localStorage.setItem('cyclingSettings', JSON.stringify(settings));
  };

  const getDayType = (date: Date): 'training' | 'rust' => {
    const dayOfWeek = date.getDay().toString();
    return trainingSchedule[dayOfWeek] || 'rust';
  };

  const getMacrosForDate = (date: Date) => {
    if (!cyclingSettings.enabled) {
      return currentMacros;
    }

    const dayType = getDayType(date);
    const isHighDay = dayType === 'training';
    
    // Calculate weekly total calories
    const weeklyCalories = currentMacros.calories * 7;
    
    // Count training days in current schedule
    const trainingDays = Object.values(trainingSchedule).filter(day => day === 'training').length;
    const restDays = 7 - trainingDays;
    
    // Distribute calories based on ratio
    const totalRatioUnits = (trainingDays * cyclingSettings.highLowRatio) + restDays;
    const lowDayCalories = weeklyCalories / totalRatioUnits;
    const highDayCalories = lowDayCalories * cyclingSettings.highLowRatio;
    
    const targetCalories = isHighDay ? highDayCalories : lowDayCalories;
    
    // Calculate macros
    let protein = currentMacros.protein;
    if (!cyclingSettings.proteinConstant) {
      protein = (protein * targetCalories) / currentMacros.calories;
    }
    
    // Adjust carbs and fats
    const calorieRatio = targetCalories / currentMacros.calories;
    let carbs = currentMacros.carbs;
    let fat = currentMacros.fat;
    
    if (isHighDay) {
      // High day: more carbs, slightly less fat
      carbs = currentMacros.carbs * (calorieRatio * 1.2);
      fat = currentMacros.fat * (calorieRatio * 0.9);
    } else {
      // Low day: less carbs, maintain fats for satiety
      carbs = currentMacros.carbs * (calorieRatio * 0.7);
      fat = currentMacros.fat * calorieRatio;
    }
    
    return {
      calories: Math.round(targetCalories),
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fat: Math.round(fat),
      fiber: currentMacros.fiber
    };
  };

  return {
    checkIns,
    mealEntries,
    dailyTracking,
    userProfile,
    currentMacros,
    trainingSchedule,
    cyclingSettings,
    addCheckIn,
    addMealEntry,
    updateDailyTracking,
    getMealEntriesForDate,
    getDailyTrackingForDate,
    getCurrentIntakeForDate,
    saveUserProfile,
    updateCurrentMacros,
    updateTrainingSchedule,
    updateCyclingSettings,
    getDayType,
    getMacrosForDate
  };
};