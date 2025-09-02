import { useState } from "react";
import { 
  Plus, 
  Search, 
  Scan,
  Apple,
  Beef,
  Wheat,
  Droplets,
  Trash2,
  Edit3,
  ImageIcon,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

// Import food images
import havermoutImg from "@/assets/havermout.jpg";
import kipfiletImg from "@/assets/kipfilet.jpg";
import banaanImg from "@/assets/banaan.jpg";
import amandelenImg from "@/assets/amandelen.jpg";
import appelImg from "@/assets/food-appel.jpg";
import rijstImg from "@/assets/food-rijst.jpg";
import zalmImg from "@/assets/food-zalm.jpg";

const VoedingsDatabase = () => {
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
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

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
      image: havermoutImg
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
      image: kipfiletImg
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
      image: banaanImg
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
      image: amandelenImg
    }
  ]);

  const filteredFood = foodDatabase.filter(food =>
    food.naam.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Image mapping for generated foods
  const imageMapping: { [key: string]: string } = {
    'appel': appelImg,
    'apple': appelImg,
    'rijst': rijstImg,
    'rice': rijstImg,
    'zalm': zalmImg,
    'salmon': zalmImg,
    'havermout': havermoutImg,
    'oatmeal': havermoutImg,
    'kipfilet': kipfiletImg,
    'chicken': kipfiletImg,
    'banaan': banaanImg,
    'banana': banaanImg,
    'amandelen': amandelenImg,
    'almonds': amandelenImg
  };

  const generateProductImage = async (productName: string) => {
    if (!productName.trim()) return;
    
    setIsGeneratingImage(true);
    console.log('Generating image for:', productName);
    
    try {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Look for matching image first
      const normalizedName = productName.toLowerCase().replace(/\s+/g, '');
      const matchedImage = imageMapping[normalizedName] || imageMapping[productName.toLowerCase()];
      
      console.log('Normalized name:', normalizedName);
      console.log('Matched image:', matchedImage);
      
      if (matchedImage) {
        setGeneratedImage(matchedImage);
        console.log('Using existing image:', matchedImage);
      } else {
        // Generate a new image for unknown products
        console.log('Generating new image for unknown product');
        
        // Create a simple colored placeholder with the product name
        const canvas = document.createElement('canvas');
        canvas.width = 200;
        canvas.height = 200;
        const ctx = canvas.getContext('2d');
        
        if (ctx) {
          // Set background color based on product name hash
          const hash = productName.split('').reduce((a, b) => {
            a = ((a << 5) - a) + b.charCodeAt(0);
            return a & a;
          }, 0);
          
          const colors = [
            'linear-gradient(135deg, #ff6b6b, #feca57)',
            'linear-gradient(135deg, #48dbfb, #0abde3)',
            'linear-gradient(135deg, #ff9ff3, #f368e0)',
            'linear-gradient(135deg, #54a0ff, #2e86de)',
            'linear-gradient(135deg, #5f27cd, #341f97)',
            'linear-gradient(135deg, #00d2d3, #01a3a4)'
          ];
          
          const colorIndex = Math.abs(hash) % colors.length;
          
          // Create gradient
          const gradient = ctx.createLinearGradient(0, 0, 200, 200);
          gradient.addColorStop(0, '#ff6b6b');
          gradient.addColorStop(1, '#feca57');
          
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, 200, 200);
          
          // Add text
          ctx.fillStyle = 'white';
          ctx.font = 'bold 16px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          
          // Add emoji based on product type
          const foodEmojis: { [key: string]: string } = {
            'fruit': '🍎',
            'vlees': '🥩',
            'vis': '🐟',
            'groente': '🥬',
            'zuivel': '🥛',
            'graan': '🌾',
            'noten': '🥜'
          };
          
          let emoji = '🍽️';
          Object.keys(foodEmojis).forEach(key => {
            if (productName.toLowerCase().includes(key)) {
              emoji = foodEmojis[key];
            }
          });
          
          ctx.font = 'bold 48px Arial';
          ctx.fillText(emoji, 100, 80);
          
          ctx.font = 'bold 14px Arial';
          ctx.fillText(productName, 100, 140);
        }
        
        const dataUrl = canvas.toDataURL('image/png');
        setGeneratedImage(dataUrl);
        console.log('Generated placeholder image');
      }
    } catch (error) {
      console.error('Error generating image:', error);
      setGeneratedImage("/placeholder.svg");
    } finally {
      setIsGeneratingImage(false);
    }
  };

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
      image: generatedImage || "/placeholder.svg"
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
    setGeneratedImage(null);
    setIsAddingFood(false);
  };

  const deleteFood = (id: number) => {
    setFoodDatabase(foodDatabase.filter(food => food.id !== id));
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "Granen": "bg-amber-100 text-amber-800",
      "Vlees": "bg-red-100 text-red-800", 
      "Fruit": "bg-green-100 text-green-800",
      "Noten": "bg-orange-100 text-orange-800",
      "Aangepast": "bg-blue-100 text-blue-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="text-center py-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          Voedingsdatabase
        </h1>
        <p className="text-muted-foreground">Beheer je voedingsmiddelen met voedingswaardes</p>
      </div>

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
                    onBlur={() => {
                      if (newFood.naam && !generatedImage && !isGeneratingImage) {
                        generateProductImage(newFood.naam);
                      }
                    }}
                  />
                </div>

                {/* Image Preview */}
                {(isGeneratingImage || generatedImage) && (
                  <div className="space-y-2">
                    <Label>Product Afbeelding</Label>
                    <div className="border border-border rounded-lg p-4 text-center">
                      {isGeneratingImage ? (
                        <div className="flex flex-col items-center gap-2">
                          <Loader2 className="h-8 w-8 animate-spin text-primary" />
                          <p className="text-sm text-muted-foreground">Afbeelding genereren...</p>
                        </div>
                      ) : generatedImage ? (
                        <div className="flex flex-col items-center gap-2">
                          <img 
                            src={generatedImage} 
                            alt={newFood.naam}
                            className="w-24 h-24 object-cover rounded-lg"
                          />
                          <p className="text-sm text-muted-foreground">Afbeelding gegenereerd!</p>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => generateProductImage(newFood.naam)}
                            disabled={isGeneratingImage}
                          >
                            <ImageIcon className="h-3 w-3 mr-1" />
                            Hergenereren
                          </Button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <ImageIcon className="h-8 w-8" />
                          <p className="text-sm">Geen afbeelding</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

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
                <div className="flex gap-4 mb-3">
                  <div className="flex-shrink-0">
                    <img 
                      src={food.image} 
                      alt={food.naam}
                      className="w-16 h-16 object-cover rounded-lg border border-border/50"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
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
    </div>
  );
};

export default VoedingsDatabase;