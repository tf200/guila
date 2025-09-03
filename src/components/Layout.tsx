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
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">
                  Tailer-Made
                </h1>
                <p className="text-xs text-muted-foreground">Flexdiet App</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ViewModeToggle />
              <button
                onClick={() => onTabChange('profiel')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === 'profiel' 
                    ? 'bg-primary text-white' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <User size={18} />
                <span className="font-medium">Profiel</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-lg z-50">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-center">
            <div className="flex space-x-1 w-full max-w-2xl">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex flex-col items-center justify-center px-3 py-2 rounded-lg transition-all duration-200 flex-1 ${
                    activeTab === item.id
                      ? 'text-primary bg-blue-50'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <item.icon size={20} />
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