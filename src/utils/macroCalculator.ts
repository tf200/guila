interface UserData {
  gewicht: number;
  lengte: number;
  leeftijd: number;
  doel: string;
  kgPerWeek: number;
  lichaamType: string;
}

interface MacroTargets {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export const calculateMacros = (userData: UserData): MacroTargets => {
  // Basic Mifflin-St Jeor BMR calculation (assuming male for simplicity)
  const bmr = 88.362 + (13.397 * userData.gewicht) + (4.799 * userData.lengte) - (5.677 * userData.leeftijd);
  
  // Activity factor (moderate activity)
  const tdee = bmr * 1.55;
  
  let calories = tdee;
  
  // Adjust calories based on goal
  switch (userData.doel) {
    case "afvallen":
      calories = tdee - (userData.kgPerWeek * 7700 / 7); // 7700 kcal per kg fat
      break;
    case "aankomen":
      calories = tdee + (userData.kgPerWeek * 7700 / 7);
      break;
    case "spiermassa":
      calories = tdee + 300; // Slight surplus for muscle gain
      break;
    case "onderhouden":
      calories = tdee;
      break;
  }
  
  // Macro distribution based on body type and goal
  let proteinPerKg = 2.0; // Base protein
  let fatPercentage = 0.25; // 25% of calories from fat
  
  // Adjust based on body type
  switch (userData.lichaamType) {
    case "ectomorph":
      fatPercentage = 0.20;
      proteinPerKg = 1.8;
      break;
    case "mesomorph":
      fatPercentage = 0.25;
      proteinPerKg = 2.0;
      break;
    case "endomorph":
      fatPercentage = 0.30;
      proteinPerKg = 2.2;
      break;
  }
  
  const protein = userData.gewicht * proteinPerKg;
  const fat = (calories * fatPercentage) / 9; // 9 kcal per gram fat
  const carbs = (calories - (protein * 4) - (fat * 9)) / 4; // 4 kcal per gram carb/protein
  const fiber = Math.round(calories / 1000) * 14; // 14g fiber per 1000 kcal
  
  return {
    calories: Math.round(calories),
    protein: Math.round(protein),
    carbs: Math.round(carbs),
    fat: Math.round(fat),
    fiber: Math.round(fiber)
  };
};

export const adjustMacrosBasedOnProgress = (
  currentMacros: MacroTargets,
  weightChange: number,
  targetWeightChange: number
): MacroTargets => {
  // If weight loss/gain is slower than target, adjust calories
  const adjustmentFactor = targetWeightChange / (weightChange || 0.1); // Avoid division by zero
  
  let calorieAdjustment = 0;
  
  if (Math.abs(adjustmentFactor - 1) > 0.2) {
    // Adjust by 10% if progress is significantly off target
    calorieAdjustment = currentMacros.calories * 0.1 * (adjustmentFactor > 1 ? -1 : 1);
  }
  
  const newCalories = currentMacros.calories + calorieAdjustment;
  const adjustmentRatio = newCalories / currentMacros.calories;
  
  return {
    calories: Math.round(newCalories),
    protein: currentMacros.protein, // Keep protein stable
    carbs: Math.round(currentMacros.carbs * adjustmentRatio),
    fat: Math.round(currentMacros.fat * adjustmentRatio),
    fiber: currentMacros.fiber
  };
};