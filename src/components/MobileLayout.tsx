import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  User, 
  CheckSquare, 
  Activity, 
  Database, 
  ShoppingBag, 
  MessageCircle,
  Smartphone,
  Monitor
} from "lucide-react";
import { useViewMode } from "@/contexts/ViewModeContext";

interface MobileLayoutProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  children: React.ReactNode;
}

const MobileLayout: React.FC<MobileLayoutProps> = ({ activeTab, onTabChange, children }) => {
  const { toggleViewMode } = useViewMode();

  const tabs = [
    { id: "dashboard", label: "Home", icon: Home },
    { id: "profiel", label: "Profiel", icon: User },
    { id: "checkin", label: "Check-in", icon: CheckSquare },
    { id: "tracker", label: "Tracker", icon: Activity },
    { id: "database", label: "Database", icon: Database },
    { id: "store", label: "Store", icon: ShoppingBag },
    { id: "coaching", label: "Coaching", icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Mobile Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-bold">T</span>
          </div>
          <div>
            <h1 className="font-semibold text-sm">Tailer-Made</h1>
            <p className="text-xs text-muted-foreground">Flexdiet App</p>
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleViewMode}
          className="flex items-center gap-2"
        >
          <Monitor className="w-4 h-4" />
          Web
        </Button>
      </header>

      {/* Content Area */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-card border-t border-border px-2 py-2">
        <div className="flex justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <Button
                key={tab.id}
                variant="ghost"
                size="sm"
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center gap-1 h-auto py-2 px-3 ${
                  isActive ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs">{tab.label}</span>
              </Button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default MobileLayout;