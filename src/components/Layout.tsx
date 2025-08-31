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
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Tailer-Made
                </h1>
                <p className="text-xs text-muted-foreground">Flexdiet App</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ViewModeToggle />
              <button
                onClick={() => onTabChange('profiel')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === 'profiel'
                    ? "bg-gradient-to-br from-primary/20 to-accent/20 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
              >
                <User size={20} />
                <span className="text-sm font-medium">Profiel</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border/50 z-50">
        <div className="grid grid-cols-6 gap-1 px-2 py-2">
          {navItems.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center py-2 px-1 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-br from-primary/20 to-accent/20 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon 
                  size={18} 
                  className={`mb-1 ${isActive ? "drop-shadow-lg" : ""}`} 
                />
                <span className="text-xs font-medium leading-none">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;