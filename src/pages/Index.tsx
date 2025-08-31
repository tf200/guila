import { useState } from "react";
import Layout from "@/components/Layout";
import Dashboard from "@/pages/Dashboard";
import Profiel from "@/pages/Profiel";
import CheckIn from "@/pages/CheckIn";
import Tracker from "@/pages/Tracker";
import VoedingsDatabase from "@/pages/VoedingsDatabase";
import Store from "@/pages/Store";
import Coaching from "@/pages/Coaching";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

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

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default Index;
