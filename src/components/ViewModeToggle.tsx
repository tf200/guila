import React from 'react';
import { Button } from '@/components/ui/button';
import { Smartphone, Monitor } from 'lucide-react';
import { useViewMode } from '@/contexts/ViewModeContext';

const ViewModeToggle: React.FC = () => {
  const { viewMode, toggleViewMode } = useViewMode();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleViewMode}
      className="flex items-center gap-2"
    >
      {viewMode === 'web' ? (
        <>
          <Smartphone className="w-4 h-4" />
          App
        </>
      ) : (
        <>
          <Monitor className="w-4 h-4" />
          Web
        </>
      )}
    </Button>
  );
};

export default ViewModeToggle;