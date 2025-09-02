import { useState } from "react";
import { Calendar, Settings, Save, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useAppData, TrainingSchedule, CyclingSettings } from "@/hooks/useAppData";

const TrainingScheduleSettings = () => {
  const { 
    trainingSchedule, 
    cyclingSettings, 
    updateTrainingSchedule, 
    updateCyclingSettings 
  } = useAppData();
  
  const [localSchedule, setLocalSchedule] = useState<TrainingSchedule>(trainingSchedule);
  const [localSettings, setLocalSettings] = useState<CyclingSettings>(cyclingSettings);
  const [isOpen, setIsOpen] = useState(false);

  const dayNames = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'];
  const dayAbbr = ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'];

  const toggleDayType = (dayKey: string) => {
    const newType = localSchedule[dayKey] === 'training' ? 'rust' : 'training';
    setLocalSchedule(prev => ({
      ...prev,
      [dayKey]: newType
    }));
  };

  const handleSave = () => {
    updateTrainingSchedule(localSchedule);
    updateCyclingSettings(localSettings);
    setIsOpen(false);
  };

  const handleReset = () => {
    const defaultSchedule: TrainingSchedule = {
      '1': 'training', // Monday
      '2': 'rust',    // Tuesday  
      '3': 'training', // Wednesday
      '4': 'rust',    // Thursday
      '5': 'training', // Friday
      '6': 'rust',    // Saturday
      '0': 'rust'     // Sunday
    };
    setLocalSchedule(defaultSchedule);
  };

  const trainingDays = Object.values(localSchedule).filter(day => day === 'training').length;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4 mr-2" />
          Schema Instellen
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Hoog-Laag Dagen Instellen
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* Enable/Disable Cycling */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label className="text-sm font-medium">Calorie Cycling</Label>
              <p className="text-xs text-muted-foreground">
                Automatisch verschillende calorieën per dag op basis van training
              </p>
            </div>
            <Switch
              checked={localSettings.enabled}
              onCheckedChange={(enabled) => 
                setLocalSettings(prev => ({ ...prev, enabled }))
              }
            />
          </div>

          {localSettings.enabled && (
            <>
              {/* High/Low Day Ratio */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">
                  Hoog/Laag Verhouding: {localSettings.highLowRatio.toFixed(1)}x
                </Label>
                <p className="text-xs text-muted-foreground">
                  Hoogdagen krijgen {Math.round((localSettings.highLowRatio - 1) * 100)}% meer calorieën dan laagdagen
                </p>
                <Slider
                  value={[localSettings.highLowRatio]}
                  onValueChange={([value]) => 
                    setLocalSettings(prev => ({ ...prev, highLowRatio: value }))
                  }
                  min={1.1}
                  max={2.0}
                  step={0.1}
                  className="w-full"
                />
              </div>

              {/* Protein Setting */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-sm font-medium">Constante Eiwitten</Label>
                  <p className="text-xs text-muted-foreground">
                    Houd eiwitinname hetzelfde op alle dagen
                  </p>
                </div>
                <Switch
                  checked={localSettings.proteinConstant}
                  onCheckedChange={(proteinConstant) => 
                    setLocalSettings(prev => ({ ...prev, proteinConstant }))
                  }
                />
              </div>

              {/* Training Schedule */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Trainingsschema</Label>
                  <Button variant="ghost" size="sm" onClick={handleReset}>
                    <RotateCcw className="h-3 w-3 mr-1" />
                    Reset
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Selecteer welke dagen trainingsdagen zijn ({trainingDays}/7 dagen)
                </p>
                
                <div className="grid grid-cols-7 gap-2">
                  {[0, 1, 2, 3, 4, 5, 6].map((dayIndex) => {
                    const dayKey = dayIndex.toString();
                    const isTraining = localSchedule[dayKey] === 'training';
                    
                    return (
                      <div key={dayIndex} className="text-center">
                        <Button
                          variant={isTraining ? "default" : "outline"}
                          size="sm"
                          className={`w-full h-16 flex flex-col gap-1 text-xs ${
                            isTraining 
                              ? 'bg-fitness/20 text-fitness border-fitness/50 hover:bg-fitness/30' 
                              : 'bg-wellness/10 text-wellness border-wellness/30 hover:bg-wellness/20'
                          }`}
                          onClick={() => toggleDayType(dayKey)}
                        >
                          <span className="font-medium">{dayAbbr[dayIndex]}</span>
                          <span className="text-xs">
                            {isTraining ? '🏋️' : '🛌'}
                          </span>
                          <span className="text-[10px] opacity-75">
                            {isTraining ? 'Hoog' : 'Laag'}
                          </span>
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Preview */}
              <Card className="bg-muted/30">
                <CardContent className="p-4">
                  <h4 className="text-sm font-medium mb-2">Preview Schema</h4>
                  <div className="grid grid-cols-7 gap-1 text-xs">
                    {[0, 1, 2, 3, 4, 5, 6].map((dayIndex) => {
                      const dayKey = dayIndex.toString();
                      const isTraining = localSchedule[dayKey] === 'training';
                      
                      return (
                        <div key={dayIndex} className="text-center">
                          <div className="font-medium">{dayAbbr[dayIndex]}</div>
                          <div className={`p-1 rounded text-xs mt-1 ${
                            isTraining ? 'bg-fitness/20 text-fitness' : 'bg-wellness/20 text-wellness'
                          }`}>
                            {isTraining ? dayNames[dayIndex] === 'Maandag' ? '2400' : '2350' : '1800'} kcal
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    Geschat calorie voorbeeld gebaseerd op je huidige doelen
                  </p>
                </CardContent>
              </Card>
            </>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
              Annuleren
            </Button>
            <Button onClick={handleSave} className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              Opslaan
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TrainingScheduleSettings;