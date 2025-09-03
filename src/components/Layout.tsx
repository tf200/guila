import { 
  Home, 
  User, 
  Scale, 
  Target, 
  Database,
  ShoppingBag, 
  MessageSquare,
  Menu
} from "lucide-react";
import ViewModeToggle from "@/components/ViewModeToggle";

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Layout = ({ children, activeTab, onTabChange }: LayoutProps) => {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "checkin", label: "Check-in", icon: Scale },
    { id: "tracker", label: "Tracker", icon: Target },
    { id: "database", label: "Database", icon: Database },
    { id: "store", label: "Store", icon: ShoppingBag },
    { id: "coaching", label: "Coaching", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* High-tech header */}
      <header className="glass-card border-b border-white/10 sticky top-0 z-50 shadow-tech">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-3xl bg-gradient-to-br from-primary via-tech to-neon flex items-center justify-center shadow-neon animate-float animate-pulse-glow tech-scan">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text neon-text">
                  Tailer-Made
                </h1>
                <p className="text-xs text-muted-foreground">Smart Flexdiet Coach</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ViewModeToggle />
              <button
                onClick={() => onTabChange('profiel')}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all duration-300 font-medium tech-scan ${
                  activeTab === 'profiel' 
                    ? 'bg-gradient-to-r from-primary to-tech text-white shadow-glow transform scale-105 animate-pulse-glow' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/10 backdrop-blur-sm'
                }`}
              >
                <User size={18} />
                <span>Profiel</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20">
        {children}
      </main>

      {/* High-tech bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-card border-t border-white/10 shadow-tech z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-center">
            <div className="flex space-x-2 w-full max-w-2xl">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex flex-col items-center justify-center px-3 py-3 rounded-3xl transition-all duration-300 flex-1 group tech-scan ${
                    activeTab === item.id
                      ? 'text-primary bg-gradient-to-r from-primary/10 to-neon/10 shadow-neon transform scale-105 animate-pulse-glow'
                      : 'text-muted-foreground hover:text-foreground hover:bg-white/5 backdrop-blur-sm'
                  }`}
                >
                  <item.icon size={20} className="transition-transform duration-200 group-hover:scale-110" />
                  <span className="text-xs mt-1 font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Layout;