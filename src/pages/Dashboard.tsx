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
  BarChart3
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import MetricCard from "@/components/MetricCard";

const Dashboard = () => {
  // Mock data for charts
  const weeklyProgress = [
    { day: 'Ma', calories: 2050, target: 2100 },
    { day: 'Di', calories: 1890, target: 2100 },
    { day: 'Wo', calories: 2180, target: 2100 },
    { day: 'Do', calories: 2010, target: 2100 },
    { day: 'Vr', calories: 2230, target: 2100 },
    { day: 'Za', calories: 1950, target: 2100 },
    { day: 'Zo', calories: 1850, target: 2100 },
  ];

  const weightProgress = [
    { week: 'Week 1', weight: 76.5 },
    { week: 'Week 2', weight: 75.8 },
    { week: 'Week 3', weight: 75.2 },
    { week: 'Week 4', weight: 74.8 },
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Welcome Section */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          Welkom terug! 👋
        </h1>
        <p className="text-muted-foreground">
          Hier is je dagelijkse overzicht
        </p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Gewicht"
          value={74.8}
          unit="kg"
          subtitle="Afgelopen week"
          icon={Scale}
          gradient="wellness"
          trend={{ value: -0.4, isPositive: true }}
        />
        <MetricCard
          title="Calorieën"
          value={1850}
          unit="kcal"
          subtitle="Vandaag gegeten"
          icon={Flame}
          gradient="nutrition"
          trend={{ value: 88, isPositive: true }}
        />
        <MetricCard
          title="Eiwitten"
          value={120}
          unit="g"
          subtitle="Doel: 145g"
          icon={Target}
          gradient="fitness"
          trend={{ value: 83, isPositive: true }}
        />
        <MetricCard
          title="Water"
          value={2.1}
          unit="L"
          subtitle="Vandaag gedronken"
          icon={Droplets}
          gradient="wellness"
          trend={{ value: 70, isPositive: true }}
        />
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Streak"
          value={28}
          unit="dagen"
          subtitle="Op rij gelogd"
          icon={Award}
          gradient="success"
        />
        <MetricCard
          title="Gemiddeld"
          value={2050}
          unit="kcal"
          subtitle="Deze week"
          icon={TrendingUp}
          gradient="primary"
        />
        <MetricCard
          title="Workout"
          value={45}
          unit="min"
          subtitle="Vandaag"
          icon={Timer}
          gradient="fitness"
        />
        <MetricCard
          title="Slaap"
          value={7.5}
          unit="uur"
          subtitle="Afgelopen nacht"
          icon={Heart}
          gradient="wellness"
        />
      </div>

      {/* Today's Macros */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Target className="h-5 w-5 text-primary" />
            Macro Voortgang Vandaag
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            {/* Calories */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Calorieën</span>
                <span className="text-muted-foreground">1850 / 2100 kcal</span>
              </div>
              <Progress value={88} className="h-2 bg-muted" />
            </div>

            {/* Macros Row */}
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-nutrition">Eiwitten</span>
                  <span>120/140g</span>
                </div>
                <Progress value={85} className="h-1.5" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-fitness">Koolhydraten</span>
                  <span>180/220g</span>
                </div>
                <Progress value={82} className="h-1.5" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-wellness">Vetten</span>
                  <span>45/75g</span>
                </div>
                <Progress value={60} className="h-1.5" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-nutrition/10 to-orange-400/10 border-nutrition/20">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-nutrition/20">
              <Plus className="h-5 w-5 text-nutrition" />
            </div>
            <div>
              <h3 className="font-medium">Voedsel Toevoegen</h3>
              <p className="text-xs text-muted-foreground">Log je maaltijd</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-fitness/10 to-blue-400/10 border-fitness/20">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-fitness/20">
              <Calendar className="h-5 w-5 text-fitness" />
            </div>
            <div>
              <h3 className="font-medium">Wekelijkse Check-in</h3>
              <p className="text-xs text-muted-foreground">Update je voortgang</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Weekly Calorie Chart */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <BarChart3 className="h-5 w-5 text-primary" />
            Calorie Voortgang Deze Week
          </CardTitle>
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
                />
                <Bar dataKey="calories" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Weight Progress Chart */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Scale className="h-5 w-5 text-primary" />
            Gewichtsvoortgang
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="hsl(var(--success))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--success))', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'hsl(var(--success))', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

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
  );
};

export default Dashboard;