import { useMemo } from "react";

interface PhysicalAvatarProps {
  weight?: number;
  height?: number;
  bodyType?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const PhysicalAvatar = ({ 
  weight = 70, 
  height = 175, 
  bodyType = "mesomorph",
  size = "md",
  className = ""
}: PhysicalAvatarProps) => {
  
  const bmi = useMemo(() => {
    const heightInM = height / 100;
    return weight / (heightInM * heightInM);
  }, [weight, height]);

  const getBodyShape = () => {
    // Determine body shape based on BMI and body type
    if (bmi < 18.5) return "underweight";
    if (bmi < 25) return "normal";
    if (bmi < 30) return "overweight";
    return "obese";
  };

  const getAvatarDimensions = () => {
    const bodyShape = getBodyShape();
    const sizeMap = {
      sm: { base: 60, head: 16, body: 32 },
      md: { base: 80, head: 20, body: 40 },
      lg: { base: 120, head: 30, body: 60 }
    };
    
    const baseDims = sizeMap[size];
    
    switch (bodyShape) {
      case "underweight":
        return {
          width: baseDims.base * 0.8,
          height: baseDims.base * 1.2,
          bodyWidth: baseDims.body * 0.7,
          bodyHeight: baseDims.body * 1.1,
          headSize: baseDims.head * 0.9
        };
      case "normal":
        return {
          width: baseDims.base,
          height: baseDims.base,
          bodyWidth: baseDims.body,
          bodyHeight: baseDims.body,
          headSize: baseDims.head
        };
      case "overweight":
        return {
          width: baseDims.base * 1.2,
          height: baseDims.base * 0.9,
          bodyWidth: baseDims.body * 1.3,
          bodyHeight: baseDims.body * 0.9,
          headSize: baseDims.head * 1.1
        };
      case "obese":
        return {
          width: baseDims.base * 1.4,
          height: baseDims.base * 0.8,
          bodyWidth: baseDims.body * 1.5,
          bodyHeight: baseDims.body * 0.8,
          headSize: baseDims.head * 1.2
        };
      default:
        return {
          width: baseDims.base,
          height: baseDims.base,
          bodyWidth: baseDims.body,
          bodyHeight: baseDims.body,
          headSize: baseDims.head
        };
    }
  };

  const getBodyColor = () => {
    switch (bodyType) {
      case "ectomorph":
        return "hsl(var(--fitness))";
      case "mesomorph":
        return "hsl(var(--primary))";
      case "endomorph":
        return "hsl(var(--wellness))";
      default:
        return "hsl(var(--primary))";
    }
  };

  const dims = getAvatarDimensions();
  const bodyColor = getBodyColor();

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg
        width={dims.width}
        height={dims.height}
        viewBox={`0 0 ${dims.width} ${dims.height}`}
        className="transition-all duration-500 ease-in-out"
      >
        {/* Body */}
        <ellipse
          cx={dims.width / 2}
          cy={dims.height * 0.7}
          rx={dims.bodyWidth / 2}
          ry={dims.bodyHeight / 2}
          fill={bodyColor}
          opacity="0.8"
          className="transition-all duration-500"
        />
        
        {/* Head */}
        <circle
          cx={dims.width / 2}
          cy={dims.headSize}
          r={dims.headSize / 2}
          fill={bodyColor}
          className="transition-all duration-500"
        />
        
        {/* Face */}
        <circle
          cx={dims.width / 2 - dims.headSize / 6}
          cy={dims.headSize * 0.8}
          r="1.5"
          fill="white"
        />
        <circle
          cx={dims.width / 2 + dims.headSize / 6}
          cy={dims.headSize * 0.8}
          r="1.5"
          fill="white"
        />
        <path
          d={`M ${dims.width / 2 - dims.headSize / 8} ${dims.headSize * 1.1} Q ${dims.width / 2} ${dims.headSize * 1.2} ${dims.width / 2 + dims.headSize / 8} ${dims.headSize * 1.1}`}
          stroke="white"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Arms */}
        <ellipse
          cx={dims.width / 2 - dims.bodyWidth * 0.6}
          cy={dims.height * 0.6}
          rx="3"
          ry={dims.bodyHeight * 0.4}
          fill={bodyColor}
          opacity="0.7"
        />
        <ellipse
          cx={dims.width / 2 + dims.bodyWidth * 0.6}
          cy={dims.height * 0.6}
          rx="3"
          ry={dims.bodyHeight * 0.4}
          fill={bodyColor}
          opacity="0.7"
        />
        
        {/* Legs */}
        <ellipse
          cx={dims.width / 2 - dims.bodyWidth * 0.2}
          cy={dims.height * 0.9}
          rx="4"
          ry={dims.bodyHeight * 0.3}
          fill={bodyColor}
          opacity="0.7"
        />
        <ellipse
          cx={dims.width / 2 + dims.bodyWidth * 0.2}
          cy={dims.height * 0.9}
          rx="4"
          ry={dims.bodyHeight * 0.3}
          fill={bodyColor}
          opacity="0.7"
        />
      </svg>
    </div>
  );
};

export default PhysicalAvatar;