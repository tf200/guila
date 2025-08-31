import { useState } from "react";
import { 
  Plus, 
  Search, 
  Clock, 
  Target, 
  Apple, 
  Utensils,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Tracker = () => {
  const [selectedMeal, setSelectedMeal] = useState("ontbijt");
  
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
          {/* Daily Progress */}
          <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="h-5 w-5 text-primary" />
                Vandaag ({new Date().toLocaleDateString('nl-NL')})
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
                  <Button size="sm" variant="ghost" className="ml-4">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Add Food */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Zoek voedsel om toe te voegen..." 
                className="pl-10"
              />
            </div>
            <Button variant="gradient" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Voedsel Toevoegen
            </Button>
          </div>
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