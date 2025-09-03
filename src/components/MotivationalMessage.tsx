import React from 'react';
import { Card, CardContent } from './ui/card';
import { 
  Trophy, 
  Target, 
  Zap, 
  Heart, 
  TrendingUp, 
  TrendingDown, 
  Star,
  Flame,
  Award,
  Crown
} from 'lucide-react';

interface MotivationalMessageProps {
  weightChange: number;
  bodyFatChange: number;
  reflection: {
    stressLevel: number;
    sleepQuality: number;
    energyLevel: number;
    hungerLevel: number;
    compliance: number;
  };
  targetWeightChange: number;
}

interface Message {
  title: string;
  content: string;
  icon: React.ComponentType<{ className?: string }>;
  color: 'success' | 'primary' | 'wellness' | 'accent' | 'nutrition';
}

const MotivationalMessage: React.FC<MotivationalMessageProps> = ({
  weightChange,
  bodyFatChange,
  reflection,
  targetWeightChange
}) => {
  const generateMessage = (): Message => {
    const avgReflection = (reflection.stressLevel + reflection.sleepQuality + 
                          reflection.energyLevel + (10 - reflection.hungerLevel) + 
                          reflection.compliance) / 5;
    
    // Excellent progress (on or better than target)
    if (weightChange <= targetWeightChange && bodyFatChange <= 0 && avgReflection >= 7) {
      return {
        title: "🏆 Fantastische Prestatie!",
        content: "Je bent een absolute kampioen! Je doelen worden overtroffen én je voelt je geweldig. Deze discipline en toewijding brengen je naar nieuwe hoogtes. Blijf zo doorgaan, je bent onmiddellijk op weg naar succes!",
        icon: Crown,
        color: 'success'
      };
    }
    
    // Good progress with room for improvement
    if (weightChange <= targetWeightChange + 0.2 && avgReflection >= 6) {
      return {
        title: "🎯 Top Prestatie!",
        content: "Geweldige vooruitgang! Je bent precies op koers en je lichaam reageert perfect op je inspanningen. Met deze consistentie bereik je al je doelen. Jouw discipline inspireert anderen!",
        icon: Trophy,
        color: 'primary'
      };
    }
    
    // Progress but some challenges
    if (weightChange <= targetWeightChange + 0.5) {
      if (reflection.sleepQuality < 6) {
        return {
          title: "😴 Focus op Herstel",
          content: "Je maakt goede vooruitgang, maar betere slaap kan je resultaten versnellen! Probeer 7-8 uur slaap per nacht. Je lichaam heeft rust nodig om te groeien en vet te verbranden.",
          icon: Heart,
          color: 'wellness'
        };
      }
      if (reflection.stressLevel > 7) {
        return {
          title: "🧘 Stressmanagement",
          content: "Prima vooruitgang ondanks stress! Ontspanning is net zo belangrijk als training. Probeer meditatie, wandelen of ademhalingsoefeningen. Je bent sterker dan je denkt!",
          icon: Heart,
          color: 'accent'
        };
      }
      if (reflection.compliance < 7) {
        return {
          title: "💪 Bijna Perfect!",
          content: "Je bent op de goede weg! Kleine aanpassingen in je routine kunnen grote resultaten opleveren. Iedere gezonde keuze telt. Morgen is een nieuwe kans om te excelleren!",
          icon: Target,
          color: 'nutrition'
        };
      }
      return {
        title: "🔥 Steady Progress!",
        content: "Vooruitgang is vooruitgang! Je lichaam past zich aan en elke week kom je dichter bij je doel. Blijf volharden, grote veranderingen beginnen met kleine stappen!",
        icon: Flame,
        color: 'primary'
      };
    }
    
    // Slower progress or challenges
    if (weightChange > 0) {
      return {
        title: "🌱 Geduld & Groei",
        content: "Gewichtsschommelingen zijn normaal! Je lichaam bouwt mogelijk spiermassa op of houdt water vast. Kijk naar de lange termijn trend en blijf gefocust op gezonde gewoontes.",
        icon: Star,
        color: 'wellness'
      };
    }
    
    // Default encouraging message
    return {
      title: "⚡ Volgende Week Sterker!",
      content: "Elke uitdaging maakt je sterker! Analyseer wat je hebt geleerd deze week en pas kleine aanpassingen toe. Jouw doorzettingsvermogen is bewonderenswaardig!",
      icon: Zap,
      color: 'accent'
    };
  };

  const message = generateMessage();
  
  const colorClasses = {
    success: 'from-success/10 to-green-400/10 border-success/20 text-success',
    primary: 'from-primary/10 to-blue-400/10 border-primary/20 text-primary', 
    wellness: 'from-wellness/10 to-green-400/10 border-wellness/20 text-wellness',
    accent: 'from-accent/10 to-purple-400/10 border-accent/20 text-accent',
    nutrition: 'from-nutrition/10 to-orange-400/10 border-nutrition/20 text-nutrition'
  };

  const IconComponent = message.icon;

  return (
    <Card className={`neumorph bg-gradient-to-br ${colorClasses[message.color]} animate-fade-in tech-scan`}>
      <CardContent className="p-6 text-center space-y-4">
        <div className="flex items-center justify-center">
          <div className={`neumorph-subtle p-4 ${colorClasses[message.color]} animate-pulse-glow`}>
            <IconComponent className="h-8 w-8" />
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold gradient-text neon-text">
            {message.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {message.content}
          </p>
        </div>
        <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground/70">
          <Award className="h-3 w-3" />
          <span>Gepersonaliseerd voor jouw vooruitgang</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default MotivationalMessage;