import { useState } from "react";
import { User, Target, Calculator, CheckCircle, Edit3, Save } from "lucide-react";
import PhysicalAvatar from "@/components/PhysicalAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { calculateMacros } from "@/utils/macroCalculator";
import { useAppData } from "@/hooks/useAppData";
import { toast } from "sonner";

const Profiel = () => {
  const { updateCurrentMacros, saveUserProfile } = useAppData();
  const [currentStep, setCurrentStep] = useState(1);
  const [isEditingMacros, setIsEditingMacros] = useState(false);
  const [formData, setFormData] = useState({
    naam: "",
    achternaam: "",
    email: "",
    leeftijd: "",
    lengte: "",
    gewicht: "",
    lichaamType: "",
    doel: "",
    kgPerWeek: 0.5
  });
  const [calculatedMacros, setCalculatedMacros] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0
  });

  const totalSteps = 4;

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      if (currentStep === 3) {
        // Calculate macros when moving to step 4
        const userData = {
          gewicht: parseFloat(formData.gewicht),
          lengte: parseFloat(formData.lengte),
          leeftijd: parseFloat(formData.leeftijd),
          doel: formData.doel,
          kgPerWeek: formData.kgPerWeek,
          lichaamType: formData.lichaamType
        };
        const macros = calculateMacros(userData);
        setCalculatedMacros(macros);
      }
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                <User className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Persoonlijke Gegevens</h2>
              <p className="text-muted-foreground">Laten we beginnen met jouw basisinformatie</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="naam">Voornaam</Label>
                  <Input
                    id="naam"
                    placeholder="Je voornaam"
                    value={formData.naam}
                    onChange={(e) => updateFormData("naam", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="achternaam">Achternaam</Label>
                  <Input
                    id="achternaam"
                    placeholder="Je achternaam"
                    value={formData.achternaam}
                    onChange={(e) => updateFormData("achternaam", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email adres</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="je@email.com"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="leeftijd">Leeftijd</Label>
                <Input
                  id="leeftijd"
                  type="number"
                  placeholder="25"
                  value={formData.leeftijd}
                  onChange={(e) => updateFormData("leeftijd", e.target.value)}
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="mb-4">
                <PhysicalAvatar 
                  weight={parseFloat(formData.gewicht) || 70}
                  height={parseFloat(formData.lengte) || 175}
                  bodyType={formData.lichaamType}
                  size="lg"
                />
              </div>
              <h2 className="text-2xl font-bold mb-2">Lichaamsgegevens</h2>
              <p className="text-muted-foreground">Deze gegevens helpen ons je macro's te berekenen</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="lengte">Lengte (cm)</Label>
                  <Input
                    id="lengte"
                    type="number"
                    placeholder="175"
                    value={formData.lengte}
                    onChange={(e) => updateFormData("lengte", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gewicht">Gewicht (kg)</Label>
                  <Input
                    id="gewicht"
                    type="number"
                    placeholder="70"
                    value={formData.gewicht}
                    onChange={(e) => updateFormData("gewicht", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Lichaamstype</Label>
                <RadioGroup 
                  value={formData.lichaamType} 
                  onValueChange={(value) => updateFormData("lichaamType", value)}
                  className="space-y-3"
                >
                  {[
                    { value: "ectomorph", label: "Ectomorf", desc: "Slank, moeilijk aankomen" },
                    { value: "mesomorph", label: "Mesomorf", desc: "Atletisch, gemakkelijk spieren opbouwen" },
                    { value: "endomorph", label: "Endomorf", desc: "Robuust, gemakkelijk aankomen" }
                  ].map((type) => (
                    <div key={type.value} className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50">
                      <RadioGroupItem value={type.value} id={type.value} />
                      <div className="flex-1">
                        <Label htmlFor={type.value} className="font-medium cursor-pointer">
                          {type.label}
                        </Label>
                        <p className="text-sm text-muted-foreground">{type.desc}</p>
                      </div>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-wellness to-green-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Jouw Doel</h2>
              <p className="text-muted-foreground">Wat wil je bereiken met Tailer-Made?</p>
            </div>

            <div className="space-y-3">
              <Label>Selecteer je hoofddoel</Label>
              <RadioGroup 
                value={formData.doel} 
                onValueChange={(value) => updateFormData("doel", value)}
                className="space-y-3"
              >
                {[
                  { 
                    value: "afvallen", 
                    label: "Afvallen", 
                    desc: "Vet verliezen en gewicht verminderen",
                    emoji: "⚡"
                  },
                  { 
                    value: "spiermassa", 
                    label: "Spiermassa opbouwen", 
                    desc: "Spieren krijgen en sterker worden",
                    emoji: "💪"
                  },
                  { 
                    value: "aankomen", 
                    label: "Aankomen", 
                    desc: "Gezond gewicht toenemen",
                    emoji: "📈"
                  },
                  { 
                    value: "onderhouden", 
                    label: "Op gewicht blijven", 
                    desc: "Huidige gewicht en vorm behouden",
                    emoji: "⚖️"
                  },
                  { 
                    value: "reverse-diet", 
                    label: "Reverse Diet", 
                    desc: "Geleidelijk calorieën verhogen na een dieet",
                    emoji: "🔄"
                  }
                ].map((goal) => (
                  <div key={goal.value} className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted/50">
                    <RadioGroupItem value={goal.value} id={goal.value} />
                    <div className="flex-1 flex items-center space-x-3">
                      <span className="text-2xl">{goal.emoji}</span>
                      <div>
                        <Label htmlFor={goal.value} className="font-medium cursor-pointer">
                          {goal.label}
                        </Label>
                        <p className="text-sm text-muted-foreground">{goal.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {formData.doel && (
              <div className="space-y-4">
                <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span className="font-medium">Gebaseerd op jouw gegevens berekenen we je perfecte macro's!</span>
                    </div>
                  </CardContent>
                </Card>

                {(formData.doel === "afvallen" || formData.doel === "aankomen" || formData.doel === "reverse-diet") && (
                  <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
                    <CardContent className="p-4 space-y-3">
                      <Label className="text-sm font-medium">
                        Hoeveel kg wil je {formData.doel === "afvallen" ? "afvallen" : formData.doel === "aankomen" ? "aankomen" : "geleidelijk toevoegen"} per week?
                      </Label>
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>0.5 kg</span>
                          <span>1.0 kg</span>
                          <span>1.5 kg</span>
                        </div>
                        <input
                          type="range"
                          min="0.5"
                          max="1.5"
                          step="0.5"
                          value={formData.kgPerWeek}
                          onChange={(e) => updateFormData("kgPerWeek", e.target.value)}
                          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                        />
                        <div className="text-center">
                          <span className="text-lg font-bold text-primary">
                            {formData.kgPerWeek} kg per week
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-success to-success/70 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Jouw Aanbevolen Macro's</h2>
              <p className="text-muted-foreground">Gebaseerd op jouw gegevens en doelen</p>
            </div>

            <Card className="bg-gradient-to-br from-success/10 to-wellness/10 border-success/20">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">Dagelijkse Doelen</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsEditingMacros(!isEditingMacros)}
                  >
                    {isEditingMacros ? <Save className="h-4 w-4" /> : <Edit3 className="h-4 w-4" />}
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Calorieën</Label>
                    {isEditingMacros ? (
                      <Input
                        type="number"
                        value={calculatedMacros.calories}
                        onChange={(e) => setCalculatedMacros({...calculatedMacros, calories: parseInt(e.target.value)})}
                      />
                    ) : (
                      <div className="text-2xl font-bold text-primary">{calculatedMacros.calories}</div>
                    )}
                    <p className="text-xs text-muted-foreground">kcal per dag</p>
                  </div>

                  <div className="space-y-2">
                    <Label>Eiwitten</Label>
                    {isEditingMacros ? (
                      <Input
                        type="number"
                        value={calculatedMacros.protein}
                        onChange={(e) => setCalculatedMacros({...calculatedMacros, protein: parseInt(e.target.value)})}
                      />
                    ) : (
                      <div className="text-2xl font-bold text-fitness">{calculatedMacros.protein}</div>
                    )}
                    <p className="text-xs text-muted-foreground">gram per dag</p>
                  </div>

                  <div className="space-y-2">
                    <Label>Koolhydraten</Label>
                    {isEditingMacros ? (
                      <Input
                        type="number"
                        value={calculatedMacros.carbs}
                        onChange={(e) => setCalculatedMacros({...calculatedMacros, carbs: parseInt(e.target.value)})}
                      />
                    ) : (
                      <div className="text-2xl font-bold text-nutrition">{calculatedMacros.carbs}</div>
                    )}
                    <p className="text-xs text-muted-foreground">gram per dag</p>
                  </div>

                  <div className="space-y-2">
                    <Label>Vetten</Label>
                    {isEditingMacros ? (
                      <Input
                        type="number"
                        value={calculatedMacros.fat}
                        onChange={(e) => setCalculatedMacros({...calculatedMacros, fat: parseInt(e.target.value)})}
                      />
                    ) : (
                      <div className="text-2xl font-bold text-wellness">{calculatedMacros.fat}</div>
                    )}
                    <p className="text-xs text-muted-foreground">gram per dag</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <div className="space-y-2">
                    <Label>Vezels</Label>
                    {isEditingMacros ? (
                      <Input
                        type="number"
                        value={calculatedMacros.fiber}
                        onChange={(e) => setCalculatedMacros({...calculatedMacros, fiber: parseInt(e.target.value)})}
                      />
                    ) : (
                      <div className="text-xl font-semibold">{calculatedMacros.fiber} gram</div>
                    )}
                    <p className="text-xs text-muted-foreground">per dag</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <CardContent className="p-4">
                <div className="text-center space-y-2">
                  <h4 className="font-medium">💡 Tip</h4>
                  <p className="text-sm text-muted-foreground">
                    Je kunt deze macro's later altijd aanpassen als je voortgang ziet. 
                    Beginnen is belangrijker dan perfect zijn!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-md mx-auto pb-20">
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center space-x-2 mb-4">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i + 1 <= currentStep
                    ? "bg-gradient-to-r from-primary to-accent"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>
          <CardTitle className="text-sm text-muted-foreground">
            Stap {currentStep} van {totalSteps}
          </CardTitle>
        </CardHeader>

        <CardContent className="px-6 pb-6">
          {renderStep()}

          <div className="flex justify-between mt-8 space-x-4">
            {currentStep > 1 && (
              <Button variant="outline" onClick={prevStep} className="flex-1">
                Vorige
              </Button>
            )}
            
            {currentStep < totalSteps ? (
              <Button 
                variant="gradient" 
                onClick={nextStep} 
                className={currentStep === 1 ? "flex-1" : "flex-1"}
              >
                Volgende
              </Button>
            ) : (
              <Button 
                variant="gradient" 
                className="flex-1"
                onClick={() => {
                  // Save profile data and macros
                  const profileData = {
                    ...formData,
                    macros: calculatedMacros
                  };
                  saveUserProfile(profileData);
                  updateCurrentMacros(calculatedMacros);
                  toast.success("Profiel succesvol opgeslagen!");
                  console.log("Profile completed:", profileData);
                }}
              >
                Profiel Voltooien
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profiel;