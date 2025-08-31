import { ShoppingBag, Star, Heart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Store = () => {
  const products = [
    {
      id: 1,
      name: "Whey Protein Isolaat",
      price: "€39.99",
      originalPrice: "€49.99",
      rating: 4.8,
      reviews: 124,
      category: "Proteïne",
      description: "Premium whey proteïne isolaat voor spieropbouw",
      benefits: ["25g proteïne per serving", "Snel opneembaar", "Laag in vet"],
      image: "🥤",
      badge: "Bestseller"
    },
    {
      id: 2,
      name: "Creatine Monohydraat", 
      price: "€24.99",
      rating: 4.9,
      reviews: 89,
      category: "Prestatie",
      description: "Puur creatine monohydraat voor kracht en power",
      benefits: ["Verhoogt kracht", "Ondersteunt spiermassa", "Wetenschappelijk bewezen"],
      image: "💪",
      badge: "Nieuw"
    },
    {
      id: 3,
      name: "Multivitamine Premium",
      price: "€19.99", 
      rating: 4.7,
      reviews: 156,
      category: "Gezondheid",
      description: "Complete multivitamine voor dagelijkse ondersteuning",
      benefits: ["23 essentiële vitaminen", "Mineralen complex", "Antioxidanten"],
      image: "🌿",
      badge: "Populair"
    },
    {
      id: 4,
      name: "BCAA Aminozuren",
      price: "€29.99",
      rating: 4.6, 
      reviews: 78,
      category: "Recovery",
      description: "Essentiële aminozuren voor herstel en spieropbouw",
      benefits: ["2:1:1 BCAA ratio", "Anti-katabool", "Sneller herstel"],
      image: "🔋",
    },
    {
      id: 5,
      name: "Pre-Workout Booster",
      price: "€34.99",
      rating: 4.8,
      reviews: 92,
      category: "Energie",
      description: "Krachtige pre-workout voor maximale prestaties", 
      benefits: ["Meer energie", "Betere focus", "Uithoudingsvermogen"],
      image: "⚡",
    },
    {
      id: 6,
      name: "Omega-3 Visolie",
      price: "€22.99",
      rating: 4.7,
      reviews: 67,
      category: "Gezondheid",
      description: "Premium omega-3 vetzuren voor hart en hersenen",
      benefits: ["EPA & DHA", "Hart gezondheid", "Ontstekingsremmend"],
      image: "🐟",
    }
  ];

  const categories = ["Alle", "Proteïne", "Prestatie", "Gezondheid", "Recovery", "Energie"];

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="text-center py-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          Tailer-Made Store
        </h1>
        <p className="text-muted-foreground">Premium supplementen voor jouw doelen</p>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto gap-2 pb-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={category === "Alle" ? "default" : "outline"}
            size="sm"
            className="whitespace-nowrap"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Featured Banner */}
      <Card className="bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30">
        <CardContent className="p-6">
          <div className="text-center">
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-lg font-bold mb-1">Gratis verzending!</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Bij bestellingen vanaf €50
            </p>
            <Button variant="gradient" size="sm">
              Shop Nu
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map((product) => (
          <Card key={product.id} className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
            <CardContent className="p-4">
              {/* Product Header */}
              <div className="flex justify-between items-start mb-3">
                <div className="text-3xl">{product.image}</div>
                <div className="flex flex-col items-end space-y-1">
                  {product.badge && (
                    <Badge 
                      variant="secondary"
                      className={`text-xs ${
                        product.badge === "Bestseller" ? "bg-primary/20 text-primary" :
                        product.badge === "Nieuw" ? "bg-success/20 text-success" :
                        "bg-accent/20 text-accent"
                      }`}
                    >
                      {product.badge}
                    </Badge>
                  )}
                  <Button size="icon" variant="ghost" className="h-8 w-8">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-2 mb-4">
                <div className="text-xs text-muted-foreground uppercase tracking-wide">
                  {product.category}
                </div>
                <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product.description}
                </p>

                {/* Benefits */}
                <div className="space-y-1">
                  {product.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center text-xs text-muted-foreground">
                      <div className="w-1 h-1 bg-success rounded-full mr-2"></div>
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating & Reviews */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium ml-1">{product.rating}</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  ({product.reviews} reviews)
                </span>
              </div>

              {/* Price & Action */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-primary">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      {product.originalPrice}
                    </span>
                  )}
                </div>
                <Button variant="gradient" size="sm" className="group-hover:shadow-lg">
                  <Plus className="h-4 w-4 mr-1" />
                  Toevoegen
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Shopping Cart FAB */}
      <div className="fixed bottom-24 right-4 z-40">
        <Button
          size="icon"
          variant="gradient"
          className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl"
        >
          <ShoppingBag className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
};

export default Store;