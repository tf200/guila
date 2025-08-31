import { useState } from "react";
import { Scale, TrendingDown, TrendingUp, Calendar, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";

const CheckIn = () => {
  const [weight, setWeight] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (weight && bodyFat) {
      setIsSubmitted(true);
      // Here you would typically save the check-in data
      console.log("Check-in submitted:", { weight, bodyFat });
    }
  };

  const weeklyData = [
    { week: "Week 1", weight: 76.5, change: 0 },
    { week: "Week 2", weight: 75.8, change: -0.7 },
    { week: "Week 3", weight: 75.2, change: -0.6 },
    { week: "Week 4", weight: 74.8, change: -0.4 },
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
          <CardContent className="p-6 text-center">
            <h3 className="font-bold mb-2">Nieuwe Macro Doelen</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <span className="block font-medium text-nutrition">Eiwitten</span>
                <span className="text-lg font-bold">145g</span>
              </div>
              <div>
                <span className="block font-medium text-fitness">Koolhydraten</span>
                <span className="text-lg font-bold">210g</span>
              </div>
              <div>
                <span className="block font-medium text-wellness">Vetten</span>
                <span className="text-lg font-bold">70g</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button 
          variant="gradient" 
          className="w-full"
          onClick={() => setIsSubmitted(false)}
        >
          Terug naar Dashboard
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

      {/* Progress Overview */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="h-5 w-5 text-primary" />
            Je Voortgang
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {weeklyData.map((week, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-sm font-medium">{week.week}</span>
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
            onClick={handleSubmit}
            disabled={!weight || !bodyFat}
          >
            Check-in Voltooien
          </Button>
        </CardContent>
      </Card>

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