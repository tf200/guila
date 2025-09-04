import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import MobileLayout from "@/components/MobileLayout";
import { useViewMode } from "@/contexts/ViewModeContext";
import Dashboard from "@/pages/Dashboard";
import Profiel from "@/pages/Profiel";
import CheckIn from "@/pages/CheckIn";
import Tracker from "@/pages/Tracker";
import VoedingsDatabase from "@/pages/VoedingsDatabase";
import Store from "@/pages/Store";
import Coaching from "@/pages/Coaching";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { viewMode } = useViewMode();

  // Listen for navigation events from dashboard buttons
  useEffect(() => {
    const handleNavigateToTab = (event: CustomEvent<string>) => {
      setActiveTab(event.detail);
    };

    window.addEventListener('navigateToTab', handleNavigateToTab as EventListener);

    return () => {
      window.removeEventListener('navigateToTab', handleNavigateToTab as EventListener);
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "profiel":
        return <Profiel />;
      case "checkin":
        return <CheckIn />;
      case "tracker":
        return <Tracker />;
      case "database":
        return <VoedingsDatabase />;
      case "store":
        return <Store />;
      case "coaching":
        return <Coaching />;
      default:
        return <Dashboard />;
    }
  };

  const LayoutComponent = viewMode === 'mobile' ? MobileLayout : Layout;
  
  return (
    <LayoutComponent activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </LayoutComponent>
  );
};

export default Index;
