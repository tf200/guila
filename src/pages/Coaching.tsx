import { useState } from "react";
import { MessageCircle, Send, Clock, CheckCircle, User, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Coaching = () => {
  const [formData, setFormData] = useState({
    titel: "",
    onderwerp: "",
    naam: "",
    email: "",
    bericht: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (formData.titel && formData.onderwerp && formData.naam && formData.email && formData.bericht) {
      setIsSubmitted(true);
      console.log("Coaching request submitted:", formData);
    }
  };

  const faqItems = [
    {
      question: "Hoe bereken ik mijn macro's?",
      answer: "Je macro's worden automatisch berekend op basis van je profiel gegevens, doel en activiteitenniveau."
    },
    {
      question: "Hoe vaak moet ik inchecken?",
      answer: "Wij raden aan om wekelijks in te checken voor de meest nauwkeurige aanpassingen van je macro's."
    },
    {
      question: "Kan ik mijn doel wijzigen?",
      answer: "Ja, je kunt je doel op elk moment aanpassen in je profiel. Je macro's worden dan automatisch herberekend."
    },
    {
      question: "Wat als ik mijn macro's niet haal?",
      answer: "Geen zorgen! Onze flexibele aanpak helpt je om de volgende dagen weer op koers te komen."
    }
  ];

  const onderwerpen = [
    "Macro berekening",
    "Gewichtsverlies",
    "Spiermassa opbouw", 
    "Voeding planning",
    "Supplementen advies",
    "Training schema",
    "Technische ondersteuning",
    "Account problemen",
    "Overig"
  ];

  if (isSubmitted) {
    return (
      <div className="max-w-md mx-auto pb-20 space-y-6">
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-gradient-to-br from-success to-green-400 rounded-full mx-auto mb-4 flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Bericht Verzonden! 📧</h1>
          <p className="text-muted-foreground mb-4">
            Bedankt voor je vraag. Onze coaches nemen binnen 24 uur contact met je op.
          </p>
        </div>

        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="font-medium">Verwachte responstijd</span>
            </div>
            <p className="text-2xl font-bold text-primary">&lt; 24 uur</p>
            <p className="text-sm text-muted-foreground mt-1">
              Tijdens werkdagen meestal binnen 4 uur
            </p>
          </CardContent>
        </Card>

        <Button 
          variant="gradient" 
          className="w-full"
          onClick={() => setIsSubmitted(false)}
        >
          Nieuwe Vraag Stellen
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="text-center py-4">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
          <MessageCircle className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Persoonlijke Coaching</h1>
        <p className="text-muted-foreground">
          Onze experts helpen je met al je vragen
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="text-center p-4 bg-gradient-to-br from-success/10 to-green-400/10 border-success/20">
          <div className="text-2xl font-bold text-success">&lt; 24u</div>
          <div className="text-xs text-muted-foreground">Responstijd</div>
        </Card>
        <Card className="text-center p-4 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <div className="text-2xl font-bold text-primary">98%</div>
          <div className="text-xs text-muted-foreground">Tevredenheid</div>
        </Card>
        <Card className="text-center p-4 bg-gradient-to-br from-fitness/10 to-blue-400/10 border-fitness/20">
          <div className="text-2xl font-bold text-fitness">24/7</div>
          <div className="text-xs text-muted-foreground">Bereikbaar</div>
        </Card>
      </div>

      {/* Contact Form */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Send className="h-5 w-5 text-primary" />
            Stel Je Vraag
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="naam">Naam</Label>
              <Input
                id="naam"
                placeholder="Je voornaam"
                value={formData.naam}
                onChange={(e) => handleInputChange("naam", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="je@email.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="titel">Titel</Label>
            <Input
              id="titel"
              placeholder="Korte samenvatting van je vraag"
              value={formData.titel}
              onChange={(e) => handleInputChange("titel", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="onderwerp">Onderwerp</Label>
            <Select value={formData.onderwerp} onValueChange={(value) => handleInputChange("onderwerp", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecteer een onderwerp" />
              </SelectTrigger>
              <SelectContent>
                {onderwerpen.map((onderwerp) => (
                  <SelectItem key={onderwerp} value={onderwerp}>
                    {onderwerp}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bericht">Bericht</Label>
            <Textarea
              id="bericht"
              placeholder="Beschrijf je vraag zo gedetailleerd mogelijk..."
              rows={4}
              value={formData.bericht}
              onChange={(e) => handleInputChange("bericht", e.target.value)}
            />
          </div>

          <Button 
            variant="gradient" 
            className="w-full mt-6"
            onClick={handleSubmit}
            disabled={!formData.titel || !formData.onderwerp || !formData.naam || !formData.email || !formData.bericht}
          >
            <Send className="h-4 w-4 mr-2" />
            Verstuur Vraag
          </Button>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Veelgestelde Vragen</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {faqItems.map((item, index) => (
            <div key={index} className="border-b border-border/30 last:border-0 pb-4 last:pb-0">
              <h4 className="font-medium mb-2 text-sm">{item.question}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <CardContent className="p-4 text-center">
          <h3 className="font-medium mb-2">Directe Hulp Nodig?</h3>
          <p className="text-sm text-muted-foreground mb-3">
            Voor urgente vragen kun je ook direct contact opnemen
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-center space-x-2">
              <Mail className="h-4 w-4 text-primary" />
              <span>support@tailer-made.nl</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Coaching;