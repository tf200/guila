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
  Edit3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

const Tracker = () => {
  const [selectedMeal, setSelectedMeal] = useState("ontbijt");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showFoodSelector, setShowFoodSelector] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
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
  
  const [foodDatabase, setFoodDatabase] = useState([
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
  
  const macroTargets = {
    calories: 2100,
    protein: 140,
    carbs: 220,
    fat: 75,
    fiber: 25
  };

  const [currentIntake, setCurrentIntake] = useState({
    calories: 1850,
    protein: 120,
    carbs: 180,
    fat: 45,
    fiber: 18
  });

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

  const filteredFood = foodDatabase.filter(food =>
    food.naam.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addFood = () => {
    const food = {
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

  const addFoodToMeal = (food: any, mealId: string, portieSize: number = 100) => {
    // Calculate macros based on portion size
    const factor = portieSize / 100;
    const addedCalories = food.calorieen * factor;
    const addedProtein = food.eiwitten * factor;
    const addedCarbs = food.koolhydraten * factor;
    const addedFat = food.vetten * factor;
    const addedFiber = food.vezels * factor;

    // Update current intake
    setCurrentIntake(prev => ({
      calories: Math.round(prev.calories + addedCalories),
      protein: Math.round((prev.protein + addedProtein) * 10) / 10,
      carbs: Math.round((prev.carbs + addedCarbs) * 10) / 10,
      fat: Math.round((prev.fat + addedFat) * 10) / 10,
      fiber: Math.round((prev.fiber + addedFiber) * 10) / 10
    }));

    console.log(`Added ${food.naam} (${portieSize}g) to ${mealId}`);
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
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tracker" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Tracker
          </TabsTrigger>
          <TabsTrigger value="dagboek" className="flex items-center gap-2">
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
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">{food.icon}</span>
                          <h4 className="font-medium">{food.naam}</h4>
                          <Badge variant="secondary" className={getCategoryColor(food.category)}>
                            {food.category}
                          </Badge>
                        </div>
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
          {/* Search & Actions */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Zoek voedingsmiddelen..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex gap-2">
              <Dialog open={isAddingFood} onOpenChange={setIsAddingFood}>
                <DialogTrigger asChild>
                  <Button variant="gradient" className="flex-1">
                    <Plus className="h-4 w-4 mr-2" />
                    Voedsel Toevoegen
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Nieuw Voedingsmiddel</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="naam">Naam</Label>
                      <Input
                        id="naam"
                        placeholder="Bijv. Havermout"
                        value={newFood.naam}
                        onChange={(e) => setNewFood({...newFood, naam: e.target.value})}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="portie">Portie (g)</Label>
                        <Input
                          id="portie"
                          type="number"
                          placeholder="100"
                          value={newFood.portie}
                          onChange={(e) => setNewFood({...newFood, portie: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="calorieen">Calorieën</Label>
                        <Input
                          id="calorieen"
                          type="number"
                          step="0.1"
                          placeholder="389"
                          value={newFood.calorieen}
                          onChange={(e) => setNewFood({...newFood, calorieen: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="eiwitten">Eiwitten (g)</Label>
                        <Input
                          id="eiwitten"
                          type="number"
                          step="0.1"
                          placeholder="16.9"
                          value={newFood.eiwitten}
                          onChange={(e) => setNewFood({...newFood, eiwitten: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="koolhydraten">Koolhydraten (g)</Label>
                        <Input
                          id="koolhydraten"
                          type="number"
                          step="0.1"
                          placeholder="66.3"
                          value={newFood.koolhydraten}
                          onChange={(e) => setNewFood({...newFood, koolhydraten: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="vetten">Vetten (g)</Label>
                        <Input
                          id="vetten"
                          type="number"
                          step="0.1"
                          placeholder="6.9"
                          value={newFood.vetten}
                          onChange={(e) => setNewFood({...newFood, vetten: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vezels">Vezels (g)</Label>
                        <Input
                          id="vezels"
                          type="number"
                          step="0.1"
                          placeholder="10.6"
                          value={newFood.vezels}
                          onChange={(e) => setNewFood({...newFood, vezels: e.target.value})}
                        />
                      </div>
                    </div>

                    <Button 
                      onClick={addFood}
                      className="w-full"
                      disabled={!newFood.naam || !newFood.calorieen}
                    >
                      Voedingsmiddel Toevoegen
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Button variant="outline" className="aspect-square p-0">
                <Scan className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Food Database */}
          <div className="space-y-3">
            {filteredFood.length === 0 ? (
              <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <Apple className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-medium mb-2">Geen voedingsmiddelen gevonden</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {searchQuery ? "Probeer een andere zoekterm" : "Voeg je eerste voedingsmiddel toe"}
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredFood.map((food) => (
                <Card key={food.id} className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm hover:shadow-md transition-all">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium">{food.naam}</h3>
                          <Badge variant="secondary" className={getCategoryColor(food.category)}>
                            {food.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Per {food.portie}g</p>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Edit3 className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                          onClick={() => deleteFood(food.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-5 gap-2 text-xs">
                      <div className="text-center p-2 bg-muted/30 rounded">
                        <Apple className="h-3 w-3 mx-auto mb-1 text-primary" />
                        <span className="block font-medium">{food.calorieen}</span>
                        <span className="text-muted-foreground">kcal</span>
                      </div>
                      <div className="text-center p-2 bg-nutrition/10 rounded">
                        <Beef className="h-3 w-3 mx-auto mb-1 text-nutrition" />
                        <span className="block font-medium">{food.eiwitten}g</span>
                        <span className="text-muted-foreground">eiwit</span>
                      </div>
                      <div className="text-center p-2 bg-fitness/10 rounded">
                        <Wheat className="h-3 w-3 mx-auto mb-1 text-fitness" />
                        <span className="block font-medium">{food.koolhydraten}g</span>
                        <span className="text-muted-foreground">kh</span>
                      </div>
                      <div className="text-center p-2 bg-wellness/10 rounded">
                        <Droplets className="h-3 w-3 mx-auto mb-1 text-wellness" />
                        <span className="block font-medium">{food.vetten}g</span>
                        <span className="text-muted-foreground">vet</span>
                      </div>
                      <div className="text-center p-2 bg-accent/10 rounded">
                        <div className="h-3 w-3 mx-auto mb-1 bg-accent rounded-full"></div>
                        <span className="block font-medium">{food.vezels}g</span>
                        <span className="text-muted-foreground">vezel</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="historie" className="space-y-6">
          <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-primary" />
                Voedingshistorie
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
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