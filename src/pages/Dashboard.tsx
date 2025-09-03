import { 
  Activity,
  Target, 
  TrendingUp, 
  Calendar,
  Apple,
  Zap,
  Heart,
  Scale,
  Plus,
  Flame,
  Droplets,
  Timer,
  Award,
  BarChart3,
  Ruler
} from "lucide-react";
import PhysicalAvatar from "@/components/PhysicalAvatar";
import TrainingScheduleSettings from "@/components/TrainingScheduleSettings";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { format, subDays, startOfWeek, addDays } from "date-fns";
import { nl } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import MetricCard from "@/components/MetricCard";
import { useAppData } from "@/hooks/useAppData";

const Dashboard = () => {
  const { 
    checkIns, 
    currentMacros, 
    getCurrentIntakeForDate, 
    getDailyTrackingForDate, 
    userProfile,
    cyclingSettings,
    getDayType,
    getMacrosForDate
  } = useAppData();
  
  const today = new Date().toISOString().split('T')[0];
  const todayDate = new Date();
  const currentIntake = getCurrentIntakeForDate(today);
  const todayTracking = getDailyTrackingForDate(today);
  
  // Get today's day type and macros - ensure consistency
  const todayDayType = getDayType(todayDate);
  const todayMacros = getMacrosForDate(todayDate);
  const isHighDay = todayDayType === 'training';
  
  // Use todayMacros as the reference for all progress calculations to ensure consistency
  
  // Generate weekly progress from actual data with dates and day types
  const startOfCurrentWeek = startOfWeek(new Date(), { weekStartsOn: 1 }); // Monday start
  const weeklyProgress = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(startOfCurrentWeek, index);
    const dayType = getDayType(date);
    const dayMacros = getMacrosForDate(date);
    const isToday = format(date, 'yyyy-MM-dd') === today;
    
    return {
      day: ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo'][index],
      date: format(date, "d MMM", { locale: nl }),
      calories: isToday ? currentIntake.calories : (index < new Date().getDay() ? dayMacros.calories - 50 + Math.random() * 100 : 0),
      target: dayMacros.calories,
      consumed: isToday ? currentIntake.calories : (index < new Date().getDay() ? dayMacros.calories - 50 + Math.random() * 100 : 0),
      difference: isToday ? currentIntake.calories - dayMacros.calories : (index < new Date().getDay() ? -50 + Math.random() * 100 : 0),
      dayType: dayType,
      isHighDay: dayType === 'training'
    };
  });

  const handleNavigateToTracker = () => {
    window.dispatchEvent(new CustomEvent('navigateToTab', { detail: 'tracker' }));
  };

  const handleNavigateToCheckIn = () => {
    window.dispatchEvent(new CustomEvent('navigateToTab', { detail: 'checkin' }));
  };

  // Generate weight progress from check-ins
  const weightProgress = checkIns.length > 0 
    ? checkIns.slice(-4).map((checkIn, index) => ({
        week: `Week ${index + 1}`,
        weight: checkIn.weight,
        bodyFat: checkIn.bodyFat
      }))
    : [
        { week: 'Week 1', weight: 76.5, bodyFat: 18.5 },
        { week: 'Week 2', weight: 75.8, bodyFat: 18.1 },
        { week: 'Week 3', weight: 75.2, bodyFat: 17.8 },
        { week: 'Week 4', weight: 74.8, bodyFat: 17.4 },
      ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header with personality */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-large animate-float">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold gradient-text">
                Dashboard
              </h1>
              <p className="text-muted-foreground text-sm">
                Jouw persoonlijke fitnessoverzicht
              </p>
            </div>
          </div>
          
          {/* Motivational message */}
          <div className="max-w-2xl mx-auto p-4 bg-gradient-to-r from-primary-light to-accent-light rounded-2xl border border-primary/20">
            <p className="text-foreground font-medium">
              💪 Je bent op de goede weg! Blijf volhouden en bereik je doelen.
            </p>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard
            title="Gewicht"
            value={checkIns.length > 0 ? checkIns[checkIns.length - 1].weight : 74.8}
            unit="kg"
            subtitle="Laatste check-in"
            icon={Scale}
            gradient="wellness"
            trend={{ value: -0.4, isPositive: true }}
          />
          <MetricCard
            title="Vetpercentage"
            value={checkIns.length > 0 ? checkIns[checkIns.length - 1].bodyFat : 17.4}
            unit="%"
            subtitle="Laatste meting"
            icon={Activity}
            gradient="fitness"
            trend={{ value: -0.4, isPositive: true }}
          />
          <MetricCard
            title="Calorieën"
            value={currentIntake.calories}
            unit="kcal"
            subtitle="Vandaag gegeten"
            icon={Flame}
            gradient="nutrition"
            trend={{ value: Math.round((currentIntake.calories / todayMacros.calories) * 100), isPositive: true }}
          />
          <MetricCard
            title="Water"
            value={todayTracking?.water || 0}
            unit="L"
            subtitle="Vandaag gedronken"
            icon={Droplets}
            gradient="wellness"
            trend={{ value: Math.round(((todayTracking?.water || 0) / 2.5) * 100), isPositive: true }}
          />
        </div>

        {/* Body Measurements */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard
            title="Taille"
            value={checkIns.length > 0 && checkIns[checkIns.length - 1].measurements ? checkIns[checkIns.length - 1].measurements.waist : 85}
            unit="cm"
            subtitle="Laatste meting"
            icon={Ruler}
            gradient="wellness"
            trend={{ 
              value: checkIns.length > 1 && checkIns[checkIns.length - 1].measurements && checkIns[checkIns.length - 2].measurements ? 
                Math.round((checkIns[checkIns.length - 1].measurements.waist - checkIns[checkIns.length - 2].measurements.waist) * 10) / 10 : -1, 
              isPositive: checkIns.length > 1 && checkIns[checkIns.length - 1].measurements && checkIns[checkIns.length - 2].measurements ? 
                checkIns[checkIns.length - 1].measurements.waist < checkIns[checkIns.length - 2].measurements.waist : true 
            }}
          />
          <MetricCard
            title="Borst"
            value={checkIns.length > 0 && checkIns[checkIns.length - 1].measurements ? checkIns[checkIns.length - 1].measurements.chest : 104}
            unit="cm"
            subtitle="Laatste meting"
            icon={Ruler}
            gradient="fitness"
            trend={{ 
              value: checkIns.length > 1 && checkIns[checkIns.length - 1].measurements && checkIns[checkIns.length - 2].measurements ? 
                Math.round((checkIns[checkIns.length - 1].measurements.chest - checkIns[checkIns.length - 2].measurements.chest) * 10) / 10 : 0, 
              isPositive: checkIns.length > 1 && checkIns[checkIns.length - 1].measurements && checkIns[checkIns.length - 2].measurements ? 
                checkIns[checkIns.length - 1].measurements.chest >= checkIns[checkIns.length - 2].measurements.chest : true 
            }}
          />
          <MetricCard
            title="Armen"
            value={checkIns.length > 0 && checkIns[checkIns.length - 1].measurements ? checkIns[checkIns.length - 1].measurements.arms : 35.5}
            unit="cm"
            subtitle="Laatste meting"
            icon={Ruler}
            gradient="nutrition"
            trend={{ 
              value: checkIns.length > 1 && checkIns[checkIns.length - 1].measurements && checkIns[checkIns.length - 2].measurements ? 
                Math.round((checkIns[checkIns.length - 1].measurements.arms - checkIns[checkIns.length - 2].measurements.arms) * 10) / 10 : 0, 
              isPositive: checkIns.length > 1 && checkIns[checkIns.length - 1].measurements && checkIns[checkIns.length - 2].measurements ? 
                checkIns[checkIns.length - 1].measurements.arms >= checkIns[checkIns.length - 2].measurements.arms : true 
            }}
          />
          <MetricCard
            title="Benen"
            value={checkIns.length > 0 && checkIns[checkIns.length - 1].measurements ? checkIns[checkIns.length - 1].measurements.legs : 56.5}
            unit="cm"
            subtitle="Laatste meting"
            icon={Ruler}
            gradient="primary"
            trend={{ 
              value: checkIns.length > 1 && checkIns[checkIns.length - 1].measurements && checkIns[checkIns.length - 2].measurements ? 
                Math.round((checkIns[checkIns.length - 1].measurements.legs - checkIns[checkIns.length - 2].measurements.legs) * 10) / 10 : 0, 
              isPositive: checkIns.length > 1 && checkIns[checkIns.length - 1].measurements && checkIns[checkIns.length - 2].measurements ? 
                checkIns[checkIns.length - 1].measurements.legs >= checkIns[checkIns.length - 2].measurements.legs : true 
            }}
          />
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard
            title="Slaap"
            value={checkIns.length > 0 && checkIns[checkIns.length - 1].reflection ? checkIns[checkIns.length - 1].reflection.sleepQuality : todayTracking?.sleep || 8}
            unit={checkIns.length > 0 && checkIns[checkIns.length - 1].reflection ? "/10" : "uur"}
            subtitle={checkIns.length > 0 && checkIns[checkIns.length - 1].reflection ? "Kwaliteit rating" : "Afgelopen nacht"}
            icon={Timer}
            gradient="wellness"
          />
          <MetricCard
            title="Stress"
            value={checkIns.length > 0 && checkIns[checkIns.length - 1].reflection ? checkIns[checkIns.length - 1].reflection.stressLevel : 4}
            unit="/10"
            subtitle="Laatste week"
            icon={TrendingUp}
            gradient="primary"
          />
          <MetricCard
            title="Energie"
            value={checkIns.length > 0 && checkIns[checkIns.length - 1].reflection ? checkIns[checkIns.length - 1].reflection.energyLevel : 7}
            unit="/10"
            subtitle="Laatste week"
            icon={Zap}
            gradient="fitness"
          />
          <MetricCard
            title="Dieet Type"
            value={checkIns.length > 0 ? checkIns[checkIns.length - 1].dietType : "Afvallen"}
            unit=""
            subtitle="Huidig programma"
            icon={Apple}
            gradient="nutrition"
          />
        </div>

        {/* Today's Macros */}
        <Card className="card-elevated group mb-8">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-3 text-lg font-semibold">
              <div className="p-2 bg-primary/10 rounded-xl transition-all duration-200 group-hover:scale-110">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div>
                <span>Macro Voortgang Vandaag</span>
                {cyclingSettings.enabled && (
                  <div className={`text-xs px-3 py-1 rounded-full border ml-2 inline-block ${
                    isHighDay 
                      ? 'bg-blue-50 text-blue-700 border-blue-200' 
                      : 'bg-green-50 text-green-700 border-green-200'
                  }`}>
                    {isHighDay ? '🏋️ Hoogdag' : '🛌 Laagdag'}
                  </div>
                )}
              </div>
            </CardTitle>
          </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            {/* Calories */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Calorieën</span>
                <span className="text-muted-foreground">{currentIntake.calories} / {todayMacros.calories} kcal</span>
              </div>
              <Progress value={Math.round((currentIntake.calories / todayMacros.calories) * 100)} className="h-2 bg-muted" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{todayMacros.calories - currentIntake.calories} kcal resterend</span>
                <span className={currentIntake.calories > todayMacros.calories ? "text-destructive" : "text-success"}>
                  {currentIntake.calories > todayMacros.calories ? "+" : ""}{currentIntake.calories - todayMacros.calories} kcal verschil
                </span>
              </div>
            </div>

            {/* Macros Row */}
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-nutrition">Eiwitten</span>
                  <span>{currentIntake.protein}/{todayMacros.protein}g</span>
                </div>
                <Progress value={Math.round((currentIntake.protein / todayMacros.protein) * 100)} className="h-1.5" />
                <div className="text-center text-xs text-muted-foreground">
                  <span className={currentIntake.protein > todayMacros.protein ? "text-destructive" : "text-success"}>
                    {currentIntake.protein > todayMacros.protein ? "+" : ""}{Math.round((currentIntake.protein - todayMacros.protein) * 10) / 10}g
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-fitness">Koolhydraten</span>
                  <span>{currentIntake.carbs}/{todayMacros.carbs}g</span>
                </div>
                <Progress value={Math.round((currentIntake.carbs / todayMacros.carbs) * 100)} className="h-1.5" />
                <div className="text-center text-xs text-muted-foreground">
                  <span className={currentIntake.carbs > todayMacros.carbs ? "text-destructive" : "text-success"}>
                    {currentIntake.carbs > todayMacros.carbs ? "+" : ""}{Math.round((currentIntake.carbs - todayMacros.carbs) * 10) / 10}g
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-wellness">Vetten</span>
                  <span>{currentIntake.fat}/{todayMacros.fat}g</span>
                </div>
                <Progress value={Math.round((currentIntake.fat / todayMacros.fat) * 100)} className="h-1.5" />
                <div className="text-center text-xs text-muted-foreground">
                  <span className={currentIntake.fat > todayMacros.fat ? "text-destructive" : "text-success"}>
                    {currentIntake.fat > todayMacros.fat ? "+" : ""}{Math.round((currentIntake.fat - todayMacros.fat) * 10) / 10}g
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

        {/* Quick Actions with character */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card 
            className="card-elevated group cursor-pointer bg-gradient-to-br from-nutrition/5 to-orange-100/50 border-nutrition/20 hover:border-nutrition/40"
            onClick={handleNavigateToTracker}
          >
            <div className="p-6 flex items-center space-x-4">
              <div className="p-3 rounded-2xl bg-nutrition/10 group-hover:bg-nutrition/20 transition-all duration-200 group-hover:scale-110">
                <Plus className="h-6 w-6 text-nutrition" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Voedsel Toevoegen</h3>
                <p className="text-sm text-muted-foreground">Log je maaltijd en track je voortgang</p>
              </div>
            </div>
          </Card>

          <Card 
            className="card-elevated group cursor-pointer bg-gradient-to-br from-fitness/5 to-blue-100/50 border-fitness/20 hover:border-fitness/40"
            onClick={handleNavigateToCheckIn}
          >
            <div className="p-6 flex items-center space-x-4">
              <div className="p-3 rounded-2xl bg-fitness/10 group-hover:bg-fitness/20 transition-all duration-200 group-hover:scale-110">
                <Calendar className="h-6 w-6 text-fitness" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Wekelijkse Check-in</h3>
                <p className="text-sm text-muted-foreground">Update metingen en reflecteer</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Weekly Calorie Chart */}
        <Card className="card-elevated group mb-8">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3 text-lg font-semibold">
                <div className="p-2 bg-primary/10 rounded-xl transition-all duration-200 group-hover:scale-110">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                Calorie Voortgang Deze Week
              </CardTitle>
              <TrainingScheduleSettings />
            </div>
          </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                 <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  labelFormatter={(label) => `${label}`}
                  formatter={(value, name) => {
                    const numValue = typeof value === 'number' ? value : 0;
                    if (name === 'consumed') return [`${numValue} kcal`, 'Geconsumeerd'];
                    if (name === 'target') return [`${numValue} kcal`, 'Doel'];
                    if (name === 'difference') return [`${numValue > 0 ? '+' : ''}${numValue} kcal`, 'Verschil'];
                    return [value, name];
                  }}
                />
                <Bar dataKey="consumed" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-2 text-xs">
            {weeklyProgress.map((day, index) => (
              <div key={index} className="text-center">
                <div className="font-medium">{day.day}</div>
                <div className="text-xs text-muted-foreground mb-1">{day.date}</div>
                <div className={`px-1 py-0.5 rounded text-xs mb-1 ${
                  day.isHighDay ? 'bg-fitness/20 text-fitness' : 'bg-wellness/20 text-wellness'
                }`}>
                  {day.isHighDay ? '🏋️' : '🛌'}
                </div>
                <div className={`p-1 rounded text-xs ${day.difference > 0 ? 'bg-destructive/20 text-destructive' : 'bg-success/20 text-success'}`}>
                  {day.difference > 0 ? '+' : ''}{Math.round(day.difference)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Body Composition Progress Chart */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Scale className="h-5 w-5 text-primary" />
            Lichaamssamenstelling
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="weight" orientation="left" stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="bodyFat" orientation="right" stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value, name) => {
                    if (name === 'weight') return [`${value} kg`, 'Gewicht'];
                    if (name === 'bodyFat') return [`${value}%`, 'Vetpercentage'];
                    return [value, name];
                  }}
                />
                <Line 
                  yAxisId="weight"
                  type="monotone" 
                  dataKey="weight" 
                  stroke="hsl(var(--success))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--success))', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'hsl(var(--success))', strokeWidth: 2 }}
                />
                <Line 
                  yAxisId="bodyFat"
                  type="monotone" 
                  dataKey="bodyFat" 
                  stroke="hsl(var(--fitness))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--fitness))', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'hsl(var(--fitness))', strokeWidth: 2 }}
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-success"></div>
              <span>Gewicht (kg)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-fitness border-dashed"></div>
              <span>Vetpercentage (%)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Body Measurements Chart */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Ruler className="h-5 w-5 text-primary" />
            Lichaamsmaten Voortgang
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={checkIns.length > 0 
                ? checkIns.slice(-4).map((checkIn, index) => ({
                    week: `Week ${index + 1}`,
                    waist: checkIn.measurements?.waist || 85,
                    chest: checkIn.measurements?.chest || 104,
                    arms: checkIn.measurements?.arms || 35.5,
                    legs: checkIn.measurements?.legs || 56.5
                  }))
                : [
                    { week: 'Week 1', waist: 88, chest: 105, arms: 36, legs: 58 },
                    { week: 'Week 2', waist: 87, chest: 105, arms: 36, legs: 57.5 },
                    { week: 'Week 3', waist: 86, chest: 104, arms: 35.5, legs: 57 },
                    { week: 'Week 4', waist: 85, chest: 104, arms: 35.5, legs: 56.5 },
                  ]
              }>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value, name) => {
                    const nameMap: {[key: string]: string} = {
                      waist: 'Taille',
                      chest: 'Borst', 
                      arms: 'Armen',
                      legs: 'Benen'
                    };
                    return [`${value} cm`, nameMap[name] || name];
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="waist" 
                  stroke="hsl(var(--wellness))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--wellness))', strokeWidth: 2, r: 3 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="chest" 
                  stroke="hsl(var(--fitness))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--fitness))', strokeWidth: 2, r: 3 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="arms" 
                  stroke="hsl(var(--nutrition))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--nutrition))', strokeWidth: 2, r: 3 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="legs" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-wellness"></div>
              <span>Taille</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-fitness"></div>
              <span>Borst</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-nutrition"></div>
              <span>Armen</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-primary"></div>
              <span>Benen</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goal Progress Chart */}
      {userProfile?.doel && (
        <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Target className="h-5 w-5 text-primary" />
              Doelvoortgang - {userProfile.doel === "afvallen" ? "Afvallen" : 
                              userProfile.doel === "aankomen" ? "Aankomen" : 
                              userProfile.doel === "spiermassa" ? "Spiermassa" : 
                              userProfile.doel === "reverse-diet" ? "Reverse Diet" : "Onderhouden"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Huidige Voortgang</p>
                  <p className="text-2xl font-bold text-primary">
                    {checkIns.length > 0 ? `${checkIns[checkIns.length - 1].weight} kg` : "74.8 kg"}
                  </p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-sm font-medium">Streefdoel</p>
                  <p className="text-2xl font-bold text-accent">
                    {userProfile.doel === "afvallen" ? "70.0 kg" : 
                     userProfile.doel === "aankomen" ? "80.0 kg" : 
                     userProfile.doel === "reverse-diet" ? "75.0 kg" : "Huidig"}
                  </p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Voortgang naar doel</span>
                  <span>
                    {userProfile.doel === "afvallen" ? "68%" : 
                     userProfile.doel === "aankomen" ? "42%" : 
                     userProfile.doel === "reverse-diet" ? "85%" : "100%"}
                  </span>
                </div>
                <Progress 
                  value={userProfile.doel === "afvallen" ? 68 : 
                         userProfile.doel === "aankomen" ? 42 : 
                         userProfile.doel === "reverse-diet" ? 85 : 100} 
                  className="h-3" 
                />
                <p className="text-xs text-muted-foreground text-center">
                  {userProfile.doel === "afvallen" ? "Nog 4.8 kg te gaan!" : 
                   userProfile.doel === "aankomen" ? "Nog 5.2 kg te gaan!" : 
                   userProfile.doel === "reverse-diet" ? "Bijna op doelgewicht!" : "Doel bereikt!"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Activity */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="h-5 w-5 text-primary" />
            Recente Activiteit
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { time: "14:30", activity: "Lunch toegevoegd", calories: "450 kcal" },
              { time: "12:00", activity: "Workout voltooid", duration: "45 min" },
              { time: "08:00", activity: "Ontbijt gelogd", calories: "320 kcal" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <div>
                    <p className="text-sm font-medium">{item.activity}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-primary">
                  {item.calories || item.duration}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;