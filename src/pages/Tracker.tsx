import { useState } from "react";
import { 
  Plus, 
  Search, 
  Clock, 
  Target, 
  Apple, 
  Utensils,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Beef,
  Wheat,
  Droplets,
  Scan,
  Trash2,
  Edit3,
  Filter,
  Footprints,
  Moon,
  Dumbbell,
  Timer,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAppData, type FoodItem, type MealEntry } from "@/hooks/useAppData";

const Tracker = () => {
  const [selectedMeal, setSelectedMeal] = useState("ontbijt");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showFoodSelector, setShowFoodSelector] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isAddingFood, setIsAddingFood] = useState(false);
  const [newFood, setNewFood] = useState({
    naam: "",
    calorieen: "",
    eiwitten: "",
    koolhydraten: "",
    vetten: "",
    vezels: "",
    portie: "100"
  });

  // New tracking states
  const [waterIntake, setWaterIntake] = useState(0);
  const [sleepHours, setSleepHours] = useState(0);
  const [stepsCount, setStepsCount] = useState(0);
  const [workoutType, setWorkoutType] = useState("");
  const [workoutDuration, setWorkoutDuration] = useState(0);

  const { 
    addMealEntry, 
    getMealEntriesForDate, 
    getCurrentIntakeForDate, 
    updateDailyTracking, 
    getDailyTrackingForDate,
    getMacrosForDate,
    getDayType,
    cyclingSettings
  } = useAppData();
  
  const [foodDatabase, setFoodDatabase] = useState<FoodItem[]>([
    {
      id: 1,
      naam: "Havermout",
      calorieen: 389,
      eiwitten: 16.9,
      koolhydraten: 66.3,
      vetten: 6.9,
      vezels: 10.6,
      portie: 100,
      category: "Granen",
      icon: "🌾"
    },
    {
      id: 2,
      naam: "Kipfilet",
      calorieen: 165,
      eiwitten: 31,
      koolhydraten: 0,
      vetten: 3.6,
      vezels: 0,
      portie: 100,
      category: "Vlees",
      icon: "🍗"
    },
    {
      id: 3,
      naam: "Banaan",
      calorieen: 89,
      eiwitten: 1.1,
      koolhydraten: 22.8,
      vetten: 0.3,
      vezels: 2.6,
      portie: 100,
      category: "Fruit",
      icon: "🍌"
    },
    {
      id: 4,
      naam: "Amandelen",
      calorieen: 579,
      eiwitten: 21.2,
      koolhydraten: 21.6,
      vetten: 49.9,
      vezels: 12.5,
      portie: 100,
      category: "Noten",
      icon: "🥜"
    },
    {
      id: 5,
      naam: "Zalm",
      calorieen: 208,
      eiwitten: 25.4,
      koolhydraten: 0,
      vetten: 12.4,
      vezels: 0,
      portie: 100,
      category: "Vis",
      icon: "🐟"
    },
    {
      id: 6,
      naam: "Avocado",
      calorieen: 160,
      eiwitten: 2,
      koolhydraten: 8.5,
      vetten: 14.7,
      vezels: 6.7,
      portie: 100,
      category: "Fruit",
      icon: "🥑"
    },
    {
      id: 7,
      naam: "Spinazie",
      calorieen: 23,
      eiwitten: 2.9,
      koolhydraten: 3.6,
      vetten: 0.4,
      vezels: 2.2,
      portie: 100,
      category: "Groenten",
      icon: "🥬"
    },
    {
      id: 8,
      naam: "Volkoren Brood",
      calorieen: 247,
      eiwitten: 13,
      koolhydraten: 41,
      vetten: 4.2,
      vezels: 7,
      portie: 100,
      category: "Granen",
      icon: "🍞"
    },
    {
      id: 9,
      naam: "Griekse Yoghurt",
      calorieen: 59,
      eiwitten: 10,
      koolhydraten: 3.6,
      vetten: 0.4,
      vezels: 0,
      portie: 100,
      category: "Zuivel",
      icon: "🥛"
    },
    {
      id: 10,
      naam: "Eieren",
      calorieen: 155,
      eiwitten: 13,
      koolhydraten: 1.1,
      vetten: 11,
      vezels: 0,
      portie: 100,
      category: "Eieren",
      icon: "🥚"
    }
  ]);

  const categories = ["all", "Granen", "Vlees", "Vis", "Fruit", "Groenten", "Noten", "Zuivel", "Eieren"];
  
  const formatDateString = (date: Date) => date.toISOString().split('T')[0];
  const currentDateString = formatDateString(selectedDate);
  const currentIntake = getCurrentIntakeForDate(currentDateString);
  const todayMealEntries = getMealEntriesForDate(currentDateString);
  const dailyTracking = getDailyTrackingForDate(currentDateString);
  
  // Get date-specific macros for consistent calorie cycling
  const selectedDateMacros = getMacrosForDate(selectedDate);
  const selectedDayType = getDayType(selectedDate);
  const isHighDay = selectedDayType === 'training';

  const meals = [
    { id: "ontbijt", name: "Ontbijt", time: "08:00" },
    { id: "lunch", name: "Lunch", time: "12:30" },
    { id: "diner", name: "Diner", time: "18:00" },
    { id: "snacks", name: "Snacks", time: "Tussentijd" }
  ];

  const getMealEntries = (mealType: string): MealEntry[] => {
    return todayMealEntries.filter(entry => entry.mealType === mealType);
  };

  const getMealCalories = (mealType: string): number => {
    return getMealEntries(mealType).reduce((sum, entry) => sum + entry.calories, 0);
  };

  const calculatePercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('nl-NL', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 1 : -1));
    setSelectedDate(newDate);
  };

  const filteredFood = foodDatabase.filter(food => {
    const matchesSearch = food.naam.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || food.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addFood = () => {
    const food: FoodItem = {
      id: Date.now(),
      naam: newFood.naam,
      calorieen: parseFloat(newFood.calorieen),
      eiwitten: parseFloat(newFood.eiwitten),
      koolhydraten: parseFloat(newFood.koolhydraten),
      vetten: parseFloat(newFood.vetten),
      vezels: parseFloat(newFood.vezels),
      portie: parseInt(newFood.portie),
      category: "Aangepast",
      icon: "🍽️"
    };
    
    setFoodDatabase([...foodDatabase, food]);
    setNewFood({
      naam: "",
      calorieen: "",
      eiwitten: "",
      koolhydraten: "",
      vetten: "",
      vezels: "",
      portie: "100"
    });
    setIsAddingFood(false);
  };

  const deleteFood = (id: number) => {
    setFoodDatabase(foodDatabase.filter(food => food.id !== id));
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "Granen": "bg-amber-100 text-amber-800",
      "Vlees": "bg-red-100 text-red-800", 
      "Vis": "bg-blue-100 text-blue-800",
      "Fruit": "bg-green-100 text-green-800",
      "Groenten": "bg-emerald-100 text-emerald-800",
      "Noten": "bg-orange-100 text-orange-800",
      "Zuivel": "bg-purple-100 text-purple-800",
      "Eieren": "bg-yellow-100 text-yellow-800",
      "Aangepast": "bg-blue-100 text-blue-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  const addFoodToMeal = (food: FoodItem, mealId: string, portieSize: number = 100) => {
    const factor = portieSize / 100;
    const mealEntry: MealEntry = {
      id: `${Date.now()}-${Math.random()}`,
      foodId: food.id,
      foodName: food.naam,
      portieSize,
      calories: Math.round(food.calorieen * factor),
      protein: Math.round((food.eiwitten * factor) * 10) / 10,
      carbs: Math.round((food.koolhydraten * factor) * 10) / 10,
      fat: Math.round((food.vetten * factor) * 10) / 10,
      fiber: Math.round((food.vezels * factor) * 10) / 10,
      date: currentDateString,
      mealType: mealId
    };

    addMealEntry(mealEntry);
    setShowFoodSelector(false);
  };

  const updateTracking = (type: 'water' | 'sleep' | 'steps' | 'workout', value: any) => {
    const updates: any = {};
    
    if (type === 'workout') {
      const existingWorkouts = dailyTracking?.workouts || [];
      updates.workouts = [...existingWorkouts, { type: workoutType, duration: workoutDuration }];
    } else {
      updates[type] = value;
    }
    
    updateDailyTracking(currentDateString, updates);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="text-center py-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          Macro Tracker
        </h1>
        <p className="text-muted-foreground">Houd je voeding bij en bereik je doelen</p>
      </div>

      <Tabs defaultValue="tracker" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="tracker" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Tracker
          </TabsTrigger>
          <TabsTrigger value="lifestyle" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Lifestyle
          </TabsTrigger>
          <TabsTrigger value="database" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Database
          </TabsTrigger>
          <TabsTrigger value="historie" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Historie
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tracker" className="space-y-6">
          {/* Date Navigation */}
          <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigateDate('prev')}
                  className="h-8 w-8 p-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                <div className="text-center">
                  <div className="flex items-center gap-2 text-lg font-semibold">
                    <Calendar className="h-4 w-4 text-primary" />
                    {formatDate(selectedDate)}
                  </div>
                  
                  {/* Day Type Indicator */}
                  {cyclingSettings.enabled && (
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mt-2 ${
                      isHighDay 
                        ? 'bg-gradient-to-r from-fitness/20 to-primary/20 text-fitness border border-fitness/30' 
                        : 'bg-gradient-to-r from-wellness/20 to-accent/20 text-wellness border border-wellness/30'
                    }`}>
                      {isHighDay ? '🏋️ Hoogdag' : '🛌 Laagdag'}
                    </div>
                  )}
                </div>
                
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigateDate('next')}
                  className="h-8 w-8 p-0"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Daily Progress */}
          <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="h-5 w-5 text-primary" />
                Macro Voortgang
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Calories */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Calorieën</span>
                  <span className="text-sm text-muted-foreground">
                    {currentIntake.calories} / {selectedDateMacros.calories} kcal
                  </span>
                </div>
                <Progress value={calculatePercentage(currentIntake.calories, selectedDateMacros.calories)} className="h-3" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{selectedDateMacros.calories - currentIntake.calories} kcal resterend</span>
                  <span className={currentIntake.calories > selectedDateMacros.calories ? "text-destructive" : "text-success"}>
                    {currentIntake.calories > selectedDateMacros.calories ? "+" : ""}{currentIntake.calories - selectedDateMacros.calories} kcal
                  </span>
                </div>
              </div>

              {/* Macros Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                {[
                  { name: "Eiwitten", current: currentIntake.protein, target: selectedDateMacros.protein, unit: "g", color: "nutrition" },
                  { name: "Koolhydraten", current: currentIntake.carbs, target: selectedDateMacros.carbs, unit: "g", color: "fitness" },
                  { name: "Vetten", current: currentIntake.fat, target: selectedDateMacros.fat, unit: "g", color: "wellness" },
                  { name: "Vezels", current: currentIntake.fiber, target: selectedDateMacros.fiber, unit: "g", color: "accent" }
                ].map((macro, index) => (
                  <div key={index} className="space-y-2">
                    <div className="text-center">
                      <p className="text-xs font-medium text-muted-foreground">{macro.name}</p>
                      <p className="text-lg font-bold">
                        {macro.current}<span className="text-sm text-muted-foreground">/{macro.target}{macro.unit}</span>
                      </p>
                    </div>
                    <Progress 
                      value={calculatePercentage(macro.current, macro.target)} 
                      className="h-2"
                    />
                    <div className="text-center text-xs text-muted-foreground">
                      <span className={macro.current > macro.target ? "text-destructive" : "text-success"}>
                        {macro.current > macro.target ? "+" : ""}{Math.round((macro.current - macro.target) * 10) / 10}{macro.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Meals */}
          <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Utensils className="h-5 w-5 text-primary" />
                Maaltijden
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {meals.map((meal) => {
                const mealEntries = getMealEntries(meal.id);
                const mealCalories = getMealCalories(meal.id);
                
                return (
                  <div key={meal.id} className="p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{meal.name}</h3>
                        <span className="text-sm font-bold text-primary">{mealCalories} kcal</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="h-3 w-3 mr-1" />
                          {meal.time}
                        </div>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => {
                            setSelectedMeal(meal.id);
                            setShowFoodSelector(true);
                          }}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Meal Entries */}
                    {mealEntries.length > 0 ? (
                      <div className="space-y-2">
                        {mealEntries.map((entry) => (
                          <div key={entry.id} className="flex justify-between items-center p-2 bg-muted/30 rounded text-sm">
                            <div>
                              <span className="font-medium">{entry.foodName}</span>
                              <span className="text-muted-foreground ml-2">({entry.portieSize}g)</span>
                            </div>
                            <div className="text-right text-xs">
                              <div className="font-medium">{entry.calories} kcal</div>
                              <div className="text-muted-foreground">
                                {entry.protein}p • {entry.carbs}k • {entry.fat}v
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground italic">Nog geen voedsel toegevoegd</p>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Food Selector Modal */}
          {showFoodSelector && (
            <Card className="fixed inset-x-4 top-20 z-50 max-h-[80vh] overflow-hidden border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Apple className="h-5 w-5 text-primary" />
                    Voedsel Toevoegen aan {meals.find(m => m.id === selectedMeal)?.name}
                  </CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setShowFoodSelector(false)}
                    className="h-8 w-8 p-0"
                  >
                    ×
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 overflow-y-auto max-h-[60vh]">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Zoek in voedingsdatabase..." 
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-32">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Alle</SelectItem>
                      {categories.slice(1).map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  {filteredFood.map((food) => (
                    <div 
                      key={food.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors cursor-pointer"
                      onClick={() => addFoodToMeal(food, selectedMeal)}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">{food.icon}</span>
                          <h4 className="font-medium">{food.naam}</h4>
                          <Badge variant="secondary" className={getCategoryColor(food.category)}>
                            {food.category}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground grid grid-cols-4 gap-2">
                          <span>{food.calorieen} kcal</span>
                          <span>{food.eiwitten}g eiwitten</span>
                          <span>{food.koolhydraten}g koolhydraten</span>
                          <span>{food.vetten}g vetten</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="lifestyle" className="space-y-6">
          {/* Lifestyle Trackers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Water Tracker */}
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Droplets className="h-5 w-5 text-primary" />
                  Water Tracker
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {dailyTracking?.water || 0}L
                  </div>
                  <p className="text-sm text-muted-foreground">Vandaag gedronken</p>
                </div>
                <div className="flex gap-2">
                  <Input 
                    type="number" 
                    step="0.1" 
                    placeholder="0.5"
                    value={waterIntake}
                    onChange={(e) => setWaterIntake(parseFloat(e.target.value) || 0)}
                  />
                  <Button 
                    onClick={() => {
                      updateTracking('water', (dailyTracking?.water || 0) + waterIntake);
                      setWaterIntake(0);
                    }}
                    disabled={!waterIntake}
                  >
                    + Toevoegen
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Sleep Tracker */}
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Moon className="h-5 w-5 text-primary" />
                  Slaap Tracker
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {dailyTracking?.sleep || 0}h
                  </div>
                  <p className="text-sm text-muted-foreground">Afgelopen nacht</p>
                </div>
                <div className="flex gap-2">
                  <Input 
                    type="number" 
                    step="0.5" 
                    placeholder="8.0"
                    value={sleepHours}
                    onChange={(e) => setSleepHours(parseFloat(e.target.value) || 0)}
                  />
                  <Button 
                    onClick={() => {
                      updateTracking('sleep', sleepHours);
                      setSleepHours(0);
                    }}
                    disabled={!sleepHours}
                  >
                    Vastleggen
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Steps Tracker */}
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Footprints className="h-5 w-5 text-primary" />
                  Stappen Tracker
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {dailyTracking?.steps || 0}
                  </div>
                  <p className="text-sm text-muted-foreground">Stappen vandaag</p>
                </div>
                <div className="flex gap-2">
                  <Input 
                    type="number" 
                    placeholder="10000"
                    value={stepsCount}
                    onChange={(e) => setStepsCount(parseInt(e.target.value) || 0)}
                  />
                  <Button 
                    onClick={() => {
                      updateTracking('steps', stepsCount);
                      setStepsCount(0);
                    }}
                    disabled={!stepsCount}
                  >
                    Update
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Workout Tracker */}
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Dumbbell className="h-5 w-5 text-primary" />
                  Workout Tracker
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {dailyTracking?.workouts?.reduce((sum, w) => sum + w.duration, 0) || 0}min
                  </div>
                  <p className="text-sm text-muted-foreground">Vandaag getraind</p>
                </div>
                
                {dailyTracking?.workouts && dailyTracking.workouts.length > 0 && (
                  <div className="space-y-2">
                    {dailyTracking.workouts.map((workout, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-muted/30 rounded text-sm">
                        <span className="font-medium">{workout.type}</span>
                        <span className="text-muted-foreground">{workout.duration} min</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                  <Select value={workoutType} onValueChange={setWorkoutType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecteer workout type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cardio">Cardio</SelectItem>
                      <SelectItem value="Kracht">Kracht</SelectItem>
                      <SelectItem value="HIIT">HIIT</SelectItem>
                      <SelectItem value="Yoga">Yoga</SelectItem>
                      <SelectItem value="Stretching">Stretching</SelectItem>
                      <SelectItem value="Zwemmen">Zwemmen</SelectItem>
                      <SelectItem value="Fietsen">Fietsen</SelectItem>
                      <SelectItem value="Hardlopen">Hardlopen</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex gap-2">
                    <Input 
                      type="number" 
                      placeholder="Minuten"
                      value={workoutDuration}
                      onChange={(e) => setWorkoutDuration(parseInt(e.target.value) || 0)}
                    />
                    <Button 
                      onClick={() => {
                        if (workoutType && workoutDuration) {
                          updateTracking('workout', { type: workoutType, duration: workoutDuration });
                          setWorkoutType("");
                          setWorkoutDuration(0);
                        }
                      }}
                      disabled={!workoutType || !workoutDuration}
                    >
                      + Toevoegen
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="database" className="space-y-6">
          {/* Database controls */}
          <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Voedingsdatabase
                </CardTitle>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setIsAddingFood(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Voedsel Toevoegen
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Zoeken in database..." 
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Alle categorieën</SelectItem>
                    {categories.slice(1).map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Scan className="h-4 w-4 mr-2" />
                  Scannen
                </Button>
              </div>

              <div className="grid gap-3">
                {filteredFood.map((food) => (
                  <div 
                    key={food.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{food.icon}</span>
                        <div>
                          <h3 className="font-medium">{food.naam}</h3>
                          <Badge variant="secondary" className={getCategoryColor(food.category)}>
                            {food.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs text-muted-foreground">
                        <span className="font-medium">📊 {food.calorieen} kcal</span>
                        <span className="font-medium">🥩 {food.eiwitten}g eiwitten</span>
                        <span className="font-medium">🍞 {food.koolhydraten}g koolhydraten</span>
                        <span className="font-medium">🥑 {food.vetten}g vetten</span>
                        <span className="font-medium">🌾 {food.vezels}g vezels</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => deleteFood(food.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Add Food Dialog */}
          <Dialog open={isAddingFood} onOpenChange={setIsAddingFood}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nieuw Voedsel Toevoegen</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="naam" className="text-right">Naam</Label>
                  <Input
                    id="naam"
                    value={newFood.naam}
                    onChange={(e) => setNewFood({ ...newFood, naam: e.target.value })}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="calorieen" className="text-right">Calorieën</Label>
                  <Input
                    id="calorieen"
                    type="number"
                    value={newFood.calorieen}
                    onChange={(e) => setNewFood({ ...newFood, calorieen: e.target.value })}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="eiwitten" className="text-right">Eiwitten (g)</Label>
                  <Input
                    id="eiwitten"
                    type="number"
                    step="0.1"
                    value={newFood.eiwitten}
                    onChange={(e) => setNewFood({ ...newFood, eiwitten: e.target.value })}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="koolhydraten" className="text-right">Koolhydraten (g)</Label>
                  <Input
                    id="koolhydraten"
                    type="number"
                    step="0.1"
                    value={newFood.koolhydraten}
                    onChange={(e) => setNewFood({ ...newFood, koolhydraten: e.target.value })}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="vetten" className="text-right">Vetten (g)</Label>
                  <Input
                    id="vetten"
                    type="number"
                    step="0.1"
                    value={newFood.vetten}
                    onChange={(e) => setNewFood({ ...newFood, vetten: e.target.value })}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="vezels" className="text-right">Vezels (g)</Label>
                  <Input
                    id="vezels"
                    type="number"
                    step="0.1"
                    value={newFood.vezels}
                    onChange={(e) => setNewFood({ ...newFood, vezels: e.target.value })}
                    className="col-span-3"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddingFood(false)}>
                  Annuleren
                </Button>
                <Button onClick={addFood}>
                  Toevoegen
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="historie" className="space-y-6">
          <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-primary" />
                Voedsel Historie
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todayMealEntries.length > 0 ? (
                  todayMealEntries.map((entry) => (
                    <div key={entry.id} className="flex justify-between items-center p-3 border border-border/50 rounded-lg">
                      <div>
                        <h4 className="font-medium">{entry.foodName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {entry.mealType} • {entry.portieSize}g • {entry.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-primary">{entry.calories} kcal</div>
                        <div className="text-xs text-muted-foreground">
                          {entry.protein}p • {entry.carbs}k • {entry.fat}v
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    Nog geen voedsel gelogd voor vandaag
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Tracker;