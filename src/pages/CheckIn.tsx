import { useState, useEffect } from "react";
import { Scale, TrendingDown, TrendingUp, Calendar, CheckCircle, Calculator, BarChart3, Brain, Moon, Zap, Coffee, Target } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, subWeeks, startOfWeek } from "date-fns";
import { nl } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { adjustMacrosBasedOnProgress } from "@/utils/macroCalculator";
import { useAppData } from "@/hooks/useAppData";

const CheckIn = () => {
  const [weight, setWeight] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [showReflection, setShowReflection] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reflection, setReflection] = useState({
    stressLevel: 5,
    sleepQuality: 5,
    energyLevel: 5,
    hungerLevel: 5,
    compliance: 5
  });
  const [adjustedMacros, setAdjustedMacros] = useState({
    calories: 2050,
    protein: 145,
    carbs: 210,
    fat: 70,
    fiber: 25
  });
  
  const { checkIns, addCheckIn, currentMacros } = useAppData();

  const handleWeightSubmit = () => {
    if (weight && bodyFat) {
      setShowReflection(true);
    }
  };

  const handleFinalSubmit = () => {
    // Calculate weight change from last week (mock data)
    const lastWeekWeight = 74.8;
    const weightChange = parseFloat(weight) - lastWeekWeight;
    const targetWeightChange = -0.5; // Target: lose 0.5kg per week
    
    // Adjust macros based on progress
    const currentMacros = {
      calories: 2100,
      protein: 140,
      carbs: 220,
      fat: 75,
      fiber: 25
    };
    
    const newMacros = adjustMacrosBasedOnProgress(currentMacros, weightChange, targetWeightChange);
    setAdjustedMacros(newMacros);
    
    // Save using the app data hook
    const checkInData = {
      date: new Date().toISOString(),
      weight: parseFloat(weight),
      bodyFat: parseFloat(bodyFat),
      reflection,
      macros: newMacros
    };
    
    addCheckIn(checkInData);
    localStorage.setItem('currentWeight', weight);
    
    setIsSubmitted(true);
    console.log("Check-in submitted and macros updated:", checkInData);
  };

  // Generate weekly data from check-ins
  const weeklyData = checkIns.length > 0 
    ? checkIns.slice(-4).map((checkIn, index, arr) => {
        const prevWeight = index > 0 ? arr[index - 1].weight : checkIn.weight;
        const checkInDate = new Date(checkIn.date);
        return {
          week: `Week ${index + 1}`,
          date: format(checkInDate, "d MMM yyyy", { locale: nl }),
          weight: checkIn.weight,
          change: index > 0 ? Math.round((checkIn.weight - prevWeight) * 10) / 10 : 0
        };
      })
    : [
        { 
          week: "Week 1", 
          date: format(subWeeks(startOfWeek(new Date()), 3), "d MMM yyyy", { locale: nl }),
          weight: 76.5, 
          change: 0 
        },
        { 
          week: "Week 2", 
          date: format(subWeeks(startOfWeek(new Date()), 2), "d MMM yyyy", { locale: nl }),
          weight: 75.8, 
          change: -0.7 
        },
        { 
          week: "Week 3", 
          date: format(subWeeks(startOfWeek(new Date()), 1), "d MMM yyyy", { locale: nl }),
          weight: 75.2, 
          change: -0.6 
        },
        { 
          week: "Week 4", 
          date: format(startOfWeek(new Date()), "d MMM yyyy", { locale: nl }),
          weight: 74.8, 
          change: -0.4 
        },
      ];

  if (isSubmitted) {
    return (
      <div className="max-w-md mx-auto pb-20 space-y-6">
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-gradient-to-br from-success to-green-400 rounded-full mx-auto mb-4 flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Check-in Voltooid! 🎉</h1>
          <p className="text-muted-foreground">
            Je macro's zijn automatisch aangepast op basis van je voortgang
          </p>
        </div>

        <Card className="bg-gradient-to-br from-success/10 to-green-400/10 border-success/20">
          <CardContent className="p-6 text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Calculator className="h-5 w-5 text-success" />
              <h3 className="font-bold">Nieuwe Macro Doelen</h3>
            </div>
            <div className="grid grid-cols-4 gap-4 text-sm">
              <div className="p-3 bg-white/50 rounded-lg">
                <span className="block font-medium text-primary">Calorieën</span>
                <span className="text-lg font-bold">{adjustedMacros.calories}</span>
                <span className="text-xs text-muted-foreground">kcal</span>
              </div>
              <div className="p-3 bg-white/50 rounded-lg">
                <span className="block font-medium text-nutrition">Eiwitten</span>
                <span className="text-lg font-bold">{adjustedMacros.protein}</span>
                <span className="text-xs text-muted-foreground">gram</span>
              </div>
              <div className="p-3 bg-white/50 rounded-lg">
                <span className="block font-medium text-fitness">Koolhydraten</span>
                <span className="text-lg font-bold">{adjustedMacros.carbs}</span>
                <span className="text-xs text-muted-foreground">gram</span>
              </div>
              <div className="p-3 bg-white/50 rounded-lg">
                <span className="block font-medium text-wellness">Vetten</span>
                <span className="text-lg font-bold">{adjustedMacros.fat}</span>
                <span className="text-xs text-muted-foreground">gram</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              Macro's zijn aangepast op basis van je voortgang deze week
            </div>
          </CardContent>
        </Card>

        <Button 
          variant="gradient" 
          className="w-full"
          onClick={() => {
            setIsSubmitted(false);
            // Trigger navigation to dashboard would go here
            window.dispatchEvent(new CustomEvent('navigateToTab', { detail: 'dashboard' }));
          }}
        >
          Ga naar Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto pb-20 space-y-6">
      {/* Header */}
      <div className="text-center py-6">
        <div className="w-16 h-16 bg-gradient-to-br from-fitness to-blue-400 rounded-full mx-auto mb-4 flex items-center justify-center">
          <Scale className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Wekelijkse Check-in</h1>
        <p className="text-muted-foreground">
          Update je voortgang om je macro's aan te passen
        </p>
      </div>

      {/* Progress Chart */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <BarChart3 className="h-5 w-5 text-primary" />
            Gewichtsvoortgang
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={10}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  labelFormatter={(value) => `Datum: ${value}`}
                  formatter={(value, name) => [`${value} kg`, 'Gewicht']}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Progress Overview */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="h-5 w-5 text-primary" />
            Wekelijkse Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {weeklyData.map((week, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-border/30 last:border-0">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{week.week}</span>
                  <span className="text-xs text-muted-foreground">{week.date}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-bold">{week.weight} kg</span>
                {week.change !== 0 && (
                  <div className={`flex items-center space-x-1 text-xs px-2 py-1 rounded-full ${
                    week.change < 0 
                      ? "bg-success/20 text-success" 
                      : "bg-destructive/20 text-destructive"
                  }`}>
                    {week.change < 0 ? <TrendingDown className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
                    <span>{Math.abs(week.change)}kg</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Check-in Form */}
      {!showReflection ? (
        <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Nieuwe Check-in</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="weight">Huidig Gewicht (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                placeholder="74.5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bodyfat">Lichaamsvetpercentage (%)</Label>
              <Input
                id="bodyfat"
                type="number"
                step="0.1"
                placeholder="15.2"
                value={bodyFat}
                onChange={(e) => setBodyFat(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Gebruik een weegschaal met bioëlektrische impedantie of de huidplooimeting
              </p>
            </div>

            <Button 
              variant="gradient" 
              className="w-full mt-6"
              onClick={handleWeightSubmit}
              disabled={!weight || !bodyFat}
            >
              Verder naar Reflectie
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Wekelijkse Reflectie
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Geef je ervaring van deze week weer (1 = laag, 10 = hoog)
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Stress Level */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Brain className="h-4 w-4 text-primary" />
                <Label className="flex-1">Stressniveau deze week</Label>
                <span className="text-sm font-medium text-primary">{reflection.stressLevel}</span>
              </div>
              <Slider
                value={[reflection.stressLevel]}
                onValueChange={(value) => setReflection(prev => ({ ...prev, stressLevel: value[0] }))}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Laag stress</span>
                <span>Hoog stress</span>
              </div>
            </div>

            {/* Sleep Quality */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Moon className="h-4 w-4 text-primary" />
                <Label className="flex-1">Slaapkwaliteit</Label>
                <span className="text-sm font-medium text-primary">{reflection.sleepQuality}</span>
              </div>
              <Slider
                value={[reflection.sleepQuality]}
                onValueChange={(value) => setReflection(prev => ({ ...prev, sleepQuality: value[0] }))}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Slecht</span>
                <span>Uitstekend</span>
              </div>
            </div>

            {/* Energy Level */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                <Label className="flex-1">Energielevel</Label>
                <span className="text-sm font-medium text-primary">{reflection.energyLevel}</span>
              </div>
              <Slider
                value={[reflection.energyLevel]}
                onValueChange={(value) => setReflection(prev => ({ ...prev, energyLevel: value[0] }))}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Laag</span>
                <span>Hoog</span>
              </div>
            </div>

            {/* Hunger Level */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Coffee className="h-4 w-4 text-primary" />
                <Label className="flex-1">Hongerniveau</Label>
                <span className="text-sm font-medium text-primary">{reflection.hungerLevel}</span>
              </div>
              <Slider
                value={[reflection.hungerLevel]}
                onValueChange={(value) => setReflection(prev => ({ ...prev, hungerLevel: value[0] }))}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Geen honger</span>
                <span>Veel honger</span>
              </div>
            </div>

            {/* Compliance */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <Label className="flex-1">Hoe goed hield je je aan je plan?</Label>
                <span className="text-sm font-medium text-primary">{reflection.compliance}</span>
              </div>
              <Slider
                value={[reflection.compliance]}
                onValueChange={(value) => setReflection(prev => ({ ...prev, compliance: value[0] }))}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Slecht</span>
                <span>Perfect</span>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowReflection(false)}
              >
                Terug
              </Button>
              <Button 
                variant="gradient" 
                className="flex-1"
                onClick={handleFinalSubmit}
              >
                Check-in Voltooien
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Weekly Target */}
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <CardContent className="p-4">
          <div className="text-center">
            <h3 className="font-medium mb-2">Wekelijks Doel</h3>
            <div className="text-2xl font-bold text-primary mb-1">-0.5 kg</div>
            <p className="text-xs text-muted-foreground">
              Gebaseerd op je afval doel
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CheckIn;