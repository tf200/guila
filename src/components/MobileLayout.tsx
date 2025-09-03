import React from "react";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  User, 
  CheckSquare, 
  Activity, 
  Database, 
  ShoppingBag, 
  MessageCircle,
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
      <header className="bg-white border-b border-border px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">T</span>
          </div>
          <div>
            <h1 className="font-semibold text-sm text-foreground">Tailer-Made</h1>
            <p className="text-xs text-muted-foreground">Flexdiet App</p>
          </div>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={toggleViewMode}
          className="gap-2 border-border hover:bg-muted"
        >
          <Monitor size={16} />
          Desktop
        </Button>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-border px-4 py-2">
        <div className="flex justify-between">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center px-2 py-2 rounded-lg transition-all duration-200 ${
                activeTab === tab.id
                  ? 'text-primary bg-blue-50'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <tab.icon size={20} />
              <span className="text-xs mt-1 font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default MobileLayout;