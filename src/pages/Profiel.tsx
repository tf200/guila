import { useState, useEffect } from "react";
import { User, Target, Calculator, CheckCircle, Edit3, Save, X } from "lucide-react";
import PhysicalAvatar from "@/components/PhysicalAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { calculateMacros } from "@/utils/macroCalculator";
import { useAppData } from "@/hooks/useAppData";
import { toast } from "sonner";

const Profiel = () => {
  const { updateCurrentMacros, saveUserProfile, userProfile, currentMacros } = useAppData();
  const [currentStep, setCurrentStep] = useState(1);
  const [isEditingMacros, setIsEditingMacros] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(!userProfile);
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
  const [editFormData, setEditFormData] = useState({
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

  // Initialize edit form data when userProfile changes
  useEffect(() => {
    if (userProfile) {
      setEditFormData({
        naam: userProfile.naam || "",
        achternaam: userProfile.achternaam || "",
        email: userProfile.email || "",
        leeftijd: userProfile.leeftijd?.toString() || "",
        lengte: userProfile.lengte?.toString() || "",
        gewicht: userProfile.gewicht?.toString() || "",
        lichaamType: userProfile.lichaamType || "",
        doel: userProfile.doel || "",
        kgPerWeek: userProfile.kgPerWeek || 0.5
      });
      setShowCreateForm(false);
    }
  }, [userProfile]);

  const totalSteps = 4;

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateEditFormData = (field: string, value: string) => {
    setEditFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    const updatedProfile = {
      ...editFormData,
      leeftijd: parseFloat(editFormData.leeftijd),
      lengte: parseFloat(editFormData.lengte),
      gewicht: parseFloat(editFormData.gewicht)
    };
    
    saveUserProfile(updatedProfile);
    
    // Recalculate macros based on updated profile
    const userData = {
      gewicht: parseFloat(editFormData.gewicht),
      lengte: parseFloat(editFormData.lengte),
      leeftijd: parseFloat(editFormData.leeftijd),
      doel: editFormData.doel,
      kgPerWeek: editFormData.kgPerWeek,
      lichaamType: editFormData.lichaamType
    };
    const macros = calculateMacros(userData);
    updateCurrentMacros(macros);
    
    setIsEditingProfile(false);
    toast.success("Profiel succesvol bijgewerkt!");
  };

  const handleCancelEdit = () => {
    // Reset edit form to original profile data
    if (userProfile) {
      setEditFormData({
        naam: userProfile.naam || "",
        achternaam: userProfile.achternaam || "",
        email: userProfile.email || "",
        leeftijd: userProfile.leeftijd?.toString() || "",
        lengte: userProfile.lengte?.toString() || "",
        gewicht: userProfile.gewicht?.toString() || "",
        lichaamType: userProfile.lichaamType || "",
        doel: userProfile.doel || "",
        kgPerWeek: userProfile.kgPerWeek || 0.5
      });
    }
    setIsEditingProfile(false);
  };

  const handleCompleteProfile = () => {
    const profileData = {
      ...formData,
      leeftijd: parseFloat(formData.leeftijd),
      lengte: parseFloat(formData.lengte),
      gewicht: parseFloat(formData.gewicht)
    };
    saveUserProfile(profileData);
    updateCurrentMacros(calculatedMacros);
    setShowCreateForm(false);
    toast.success("Profiel succesvol opgeslagen!");
  };

  // Profile View Component
  const ProfileView = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="mb-4">
          <PhysicalAvatar 
            weight={parseFloat(userProfile?.gewicht) || 70}
            height={parseFloat(userProfile?.lengte) || 175}
            bodyType={userProfile?.lichaamType}
            size="lg"
          />
        </div>
        <h2 className="text-2xl font-bold mb-2">Mijn Profiel</h2>
        <p className="text-muted-foreground">Persoonlijke gegevens en doelen</p>
      </div>

      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5 text-primary" />
              <span>Persoonlijke Gegevens</span>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setIsEditingProfile(true)}
            >
              <Edit3 className="h-4 w-4 mr-1" />
              Wijzigen
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-muted-foreground">Voornaam</Label>
              <p className="font-medium">{userProfile?.naam || "Niet ingevuld"}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Achternaam</Label>
              <p className="font-medium">{userProfile?.achternaam || "Niet ingevuld"}</p>
            </div>
          </div>
          
          <div>
            <Label className="text-sm text-muted-foreground">Email</Label>
            <p className="font-medium">{userProfile?.email || "Niet ingevuld"}</p>
          </div>
          
          <div>
            <Label className="text-sm text-muted-foreground">Leeftijd</Label>
            <p className="font-medium">{userProfile?.leeftijd || "Niet ingevuld"} jaar</p>
          </div>
        </CardContent>
      </Card>

      {/* Physical Data */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-primary" />
            <span>Lichaamsgegevens</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-muted-foreground">Lengte</Label>
              <p className="font-medium">{userProfile?.lengte || "Niet ingevuld"} cm</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Gewicht</Label>
              <p className="font-medium">{userProfile?.gewicht || "Niet ingevuld"} kg</p>
            </div>
          </div>
          
          <div>
            <Label className="text-sm text-muted-foreground">Lichaamstype</Label>
            <p className="font-medium">
              {userProfile?.lichaamType === "ectomorph" && "Ectomorf (Slank, moeilijk aankomen)"}
              {userProfile?.lichaamType === "mesomorph" && "Mesomorf (Atletisch, gemakkelijk spieren opbouwen)"}
              {userProfile?.lichaamType === "endomorph" && "Endomorf (Robuust, gemakkelijk aankomen)"}
              {!userProfile?.lichaamType && "Niet ingevuld"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Current Macros */}
      <Card className="bg-gradient-to-br from-success/10 to-wellness/10 border-success/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-success" />
            <span>Huidige Macro Doelen</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="text-sm text-muted-foreground">Calorieën</Label>
              <div className="text-2xl font-bold text-primary">{currentMacros.calories}</div>
              <p className="text-xs text-muted-foreground">kcal per dag</p>
            </div>
            <div className="space-y-1">
              <Label className="text-sm text-muted-foreground">Eiwitten</Label>
              <div className="text-2xl font-bold text-fitness">{currentMacros.protein}</div>
              <p className="text-xs text-muted-foreground">gram per dag</p>
            </div>
            <div className="space-y-1">
              <Label className="text-sm text-muted-foreground">Koolhydraten</Label>
              <div className="text-2xl font-bold text-nutrition">{currentMacros.carbs}</div>
              <p className="text-xs text-muted-foreground">gram per dag</p>
            </div>
            <div className="space-y-1">
              <Label className="text-sm text-muted-foreground">Vetten</Label>
              <div className="text-2xl font-bold text-wellness">{currentMacros.fat}</div>
              <p className="text-xs text-muted-foreground">gram per dag</p>
            </div>
          </div>
          <div className="pt-2 border-t border-border/50">
            <Label className="text-sm text-muted-foreground">Vezels</Label>
            <div className="text-lg font-semibold">{currentMacros.fiber} gram per dag</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Profile Edit Component  
  const ProfileEdit = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">Profiel Bewerken</h2>
        <p className="text-muted-foreground">Pas je gegevens aan</p>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-naam">Voornaam</Label>
              <Input
                id="edit-naam"
                value={editFormData.naam}
                onChange={(e) => updateEditFormData("naam", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-achternaam">Achternaam</Label>
              <Input
                id="edit-achternaam"
                value={editFormData.achternaam}
                onChange={(e) => updateEditFormData("achternaam", e.target.value)}
              />
            </div>
          </div>
          <div className="flex space-x-3">
            <Button onClick={handleSaveProfile} className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              Opslaan
            </Button>
            <Button variant="outline" onClick={handleCancelEdit} className="flex-1">
              <X className="h-4 w-4 mr-2" />
              Annuleren
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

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
      {/* Show profile view or edit form */}
      {userProfile && !showCreateForm ? (
        isEditingProfile ? <ProfileEdit /> : <ProfileView />
      ) : (
        <Card className="bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">
          <CardContent className="p-6">
            {/* Progress indicator */}
            <div className="flex items-center justify-between mb-8">
              {[...Array(totalSteps)].map((_, index) => (
                <div key={index} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      index + 1 <= currentStep
                        ? "bg-gradient-to-r from-primary to-accent text-white"
                        : "bg-white/20 text-gray-300"
                    }`}
                  >
                    {index + 1}
                  </div>
                  {index < totalSteps - 1 && (
                    <div
                      className={`w-12 h-0.5 mx-2 ${
                        index + 1 < currentStep ? "bg-gradient-to-r from-primary to-accent" : "bg-white/20"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Form content */}
            {renderStep()}

            {/* Navigation buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-white/20">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={prevStep}
                  className="border-white/20 text-gray-300 hover:bg-white/10"
                >
                  Vorige
                </Button>
              )}
              
              <div className="flex-1" />
              
              {currentStep < totalSteps ? (
                <Button
                  onClick={nextStep}
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                >
                  Volgende
                </Button>
              ) : (
                <Button
                  onClick={handleCompleteProfile}
                  className="bg-gradient-to-r from-success to-success/80 hover:from-success/90 hover:to-success/70"
                >
                  Profiel Voltooien
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Profiel;
