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
  Droplets
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Tracker = () => {
  const [selectedMeal, setSelectedMeal] = useState("ontbijt");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showFoodSelector, setShowFoodSelector] = useState(false);
  
  const foodDatabase = [
    { id: 1, naam: "Havermout", calorieen: 389, eiwitten: 16.9, koolhydraten: 66.3, vetten: 6.9, vezels: 10.6 },
    { id: 2, naam: "Kipfilet", calorieen: 165, eiwitten: 31, koolhydraten: 0, vetten: 3.6, vezels: 0 },
    { id: 3, naam: "Banaan", calorieen: 89, eiwitten: 1.1, koolhydraten: 22.8, vetten: 0.3, vezels: 2.6 },
    { id: 4, naam: "Amandelen", calorieen: 579, eiwitten: 21.2, koolhydraten: 21.6, vetten: 49.9, vezels: 12.5 }
  ];
  
  const macroTargets = {
    calories: 2100,
    protein: 140,
    carbs: 220,
    fat: 75,
    fiber: 25
  };

  const currentIntake = {
    calories: 1850,
    protein: 120,
    carbs: 180,
    fat: 45,
    fiber: 18
  };

  const meals = [
    {
      id: "ontbijt",
      name: "Ontbijt",
      time: "08:00",
      calories: 420,
      items: ["Havermout met banaan", "Griekse yoghurt", "Amandelen"]
    },
    {
      id: "lunch", 
      name: "Lunch",
      time: "12:30",
      calories: 550,
      items: ["Kipsalade", "Volkoren brood", "Avocado"]
    },
    {
      id: "diner",
      name: "Diner", 
      time: "18:00",
      calories: 680,
      items: ["Zalm", "Rijst", "Groenten"]
    },
    {
      id: "snacks",
      name: "Snacks",
      time: "Tussentijd", 
      calories: 200,
      items: ["Proteïne shake", "Appel"]
    }
  ];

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

  const addFoodToMeal = (food: any, mealId: string) => {
    // Here you would add the food to the meal
    console.log(`Adding ${food.naam} to ${mealId}`);
    setShowFoodSelector(false);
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
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="tracker" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Tracker
          </TabsTrigger>
          <TabsTrigger value="dagboek" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Dagboek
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
                    {currentIntake.calories} / {macroTargets.calories} kcal
                  </span>
                </div>
                <Progress value={calculatePercentage(currentIntake.calories, macroTargets.calories)} className="h-3" />
                <div className="text-right">
                  <span className="text-xs text-muted-foreground">
                    {macroTargets.calories - currentIntake.calories} kcal resterend
                  </span>
                </div>
              </div>

              {/* Macros Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                {[
                  { name: "Eiwitten", current: currentIntake.protein, target: macroTargets.protein, unit: "g", color: "nutrition" },
                  { name: "Koolhydraten", current: currentIntake.carbs, target: macroTargets.carbs, unit: "g", color: "fitness" },
                  { name: "Vetten", current: currentIntake.fat, target: macroTargets.fat, unit: "g", color: "wellness" },
                  { name: "Vezels", current: currentIntake.fiber, target: macroTargets.fiber, unit: "g", color: "accent" }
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
              {meals.map((meal) => (
                <div 
                  key={meal.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">{meal.name}</h3>
                      <span className="text-sm font-bold text-primary">{meal.calories} kcal</span>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground mb-1">
                      <Clock className="h-3 w-3 mr-1" />
                      {meal.time}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {meal.items.join(" • ")}
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className="ml-4"
                    onClick={() => {
                      setSelectedMeal(meal.id);
                      setShowFoodSelector(true);
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Food Selector Modal */}
          {showFoodSelector && (
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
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
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Zoek in voedingsdatabase..." 
                    className="pl-10"
                  />
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {foodDatabase.map((food) => (
                    <div 
                      key={food.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors cursor-pointer"
                      onClick={() => addFoodToMeal(food, selectedMeal)}
                    >
                      <div className="flex-1">
                        <h4 className="font-medium">{food.naam}</h4>
                        <div className="flex gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Apple className="h-3 w-3" />
                            {food.calorieen} kcal
                          </span>
                          <span className="flex items-center gap-1">
                            <Beef className="h-3 w-3" />
                            {food.eiwitten}g P
                          </span>
                          <span className="flex items-center gap-1">
                            <Wheat className="h-3 w-3" />
                            {food.koolhydraten}g K
                          </span>
                          <span className="flex items-center gap-1">
                            <Droplets className="h-3 w-3" />
                            {food.vetten}g V
                          </span>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="dagboek" className="space-y-6">
          <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BarChart3 className="h-5 w-5 text-primary" />
                Voedingsdagboek
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <Apple className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">Binnenkort Beschikbaar</h3>
                <p className="text-sm">
                  Hier kun je binnenkort je complete voedingshistorie bekijken met grafieken en trends.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Tracker;