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
    if (bmi < 18.5) return "underweight";
    if (bmi < 25) return "normal";
    if (bmi < 30) return "overweight";
    return "obese";
  };

  const getAvatarDimensions = () => {
    const bodyShape = getBodyShape();
    const sizeMultiplier = size === "sm" ? 0.7 : size === "lg" ? 1.3 : 1;
    
    const baseDims = {
      width: 100 * sizeMultiplier,
      height: 160 * sizeMultiplier,
      headRadius: 18 * sizeMultiplier,
      neckHeight: 8 * sizeMultiplier,
      shoulderWidth: 35 * sizeMultiplier,
      torsoHeight: 50 * sizeMultiplier,
      waistWidth: 28 * sizeMultiplier,
      hipWidth: 32 * sizeMultiplier,
      legHeight: 60 * sizeMultiplier,
      armLength: 45 * sizeMultiplier,
      armWidth: 8 * sizeMultiplier
    };
    
    // Adjust dimensions based on body shape
    switch (bodyShape) {
      case "underweight":
        return {
          ...baseDims,
          shoulderWidth: baseDims.shoulderWidth * 0.8,
          waistWidth: baseDims.waistWidth * 0.7,
          hipWidth: baseDims.hipWidth * 0.8,
          armWidth: baseDims.armWidth * 0.7,
          headRadius: baseDims.headRadius * 0.95
        };
      case "overweight":
        return {
          ...baseDims,
          shoulderWidth: baseDims.shoulderWidth * 1.2,
          waistWidth: baseDims.waistWidth * 1.4,
          hipWidth: baseDims.hipWidth * 1.3,
          armWidth: baseDims.armWidth * 1.3,
          headRadius: baseDims.headRadius * 1.1,
          torsoHeight: baseDims.torsoHeight * 1.1
        };
      case "obese":
        return {
          ...baseDims,
          shoulderWidth: baseDims.shoulderWidth * 1.4,
          waistWidth: baseDims.waistWidth * 1.7,
          hipWidth: baseDims.hipWidth * 1.5,
          armWidth: baseDims.armWidth * 1.5,
          headRadius: baseDims.headRadius * 1.15,
          torsoHeight: baseDims.torsoHeight * 1.2
        };
      default: // normal
        return baseDims;
    }
  };

  const dims = getAvatarDimensions();
  const skinColor = "#FFDBAC"; // Natural skin tone
  const shirtColor = bodyType === "ectomorph" ? "hsl(var(--fitness))" : 
                     bodyType === "mesomorph" ? "hsl(var(--primary))" : 
                     "hsl(var(--wellness))";
  const pantsColor = "#4A5568";

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg
        width={dims.width}
        height={dims.height}
        viewBox={`0 0 ${dims.width} ${dims.height}`}
        className="transition-all duration-500 ease-in-out drop-shadow-lg"
      >
        {/* Hair */}
        <ellipse
          cx={dims.width / 2}
          cy={24}
          rx={dims.headRadius * 0.9}
          ry={dims.headRadius * 0.6}
          fill="#8B4513"
          className="transition-all duration-500"
        />
        
        {/* Head */}
        <circle
          cx={dims.width / 2}
          cy={32}
          r={dims.headRadius}
          fill={skinColor}
          stroke="#E2B887"
          strokeWidth="1"
          className="transition-all duration-500"
        />
        
        {/* Eyes */}
        <ellipse cx={dims.width / 2 - 6} cy={28} rx="3" ry="2" fill="white" />
        <ellipse cx={dims.width / 2 + 6} cy={28} rx="3" ry="2" fill="white" />
        <circle cx={dims.width / 2 - 6} cy={28} r="1.5" fill="#2D3748" />
        <circle cx={dims.width / 2 + 6} cy={28} r="1.5" fill="#2D3748" />
        <circle cx={dims.width / 2 - 5.5} cy={27.5} r="0.5" fill="white" />
        <circle cx={dims.width / 2 + 6.5} cy={27.5} r="0.5" fill="white" />
        
        {/* Eyebrows */}
        <path d={`M ${dims.width / 2 - 8} 24 Q ${dims.width / 2 - 6} 22 ${dims.width / 2 - 4} 24`} 
              stroke="#654321" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d={`M ${dims.width / 2 + 4} 24 Q ${dims.width / 2 + 6} 22 ${dims.width / 2 + 8} 24`} 
              stroke="#654321" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        
        {/* Nose */}
        <ellipse cx={dims.width / 2} cy={32} rx="1.5" ry="3" fill="#E2B887" opacity="0.8" />
        
        {/* Mouth */}
        <path
          d={`M ${dims.width / 2 - 4} 36 Q ${dims.width / 2} 38 ${dims.width / 2 + 4} 36`}
          stroke="#C53030"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Neck */}
        <rect
          x={dims.width / 2 - 5}
          y={32 + dims.headRadius}
          width="10"
          height={dims.neckHeight}
          fill={skinColor}
          className="transition-all duration-500"
        />
        
        {/* Shirt/Torso */}
        <ellipse
          cx={dims.width / 2}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight / 2}
          rx={dims.shoulderWidth / 2}
          ry={dims.torsoHeight / 2}
          fill={shirtColor}
          className="transition-all duration-500"
        />
        
        {/* Waist/Belt area */}
        <ellipse
          cx={dims.width / 2}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight}
          rx={dims.waistWidth / 2}
          ry="5"
          fill="#8B4513"
          className="transition-all duration-500"
        />
        
        {/* Pants/Hips */}
        <ellipse
          cx={dims.width / 2}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 20}
          rx={dims.hipWidth / 2}
          ry="15"
          fill={pantsColor}
          className="transition-all duration-500"
        />
        
        {/* Arms */}
        <ellipse
          cx={dims.width / 2 - dims.shoulderWidth / 2 - 5}
          cy={32 + dims.headRadius + dims.neckHeight + 15}
          rx={dims.armWidth / 2}
          ry={dims.armLength / 2}
          fill={shirtColor}
          className="transition-all duration-500"
        />
        <ellipse
          cx={dims.width / 2 + dims.shoulderWidth / 2 + 5}
          cy={32 + dims.headRadius + dims.neckHeight + 15}
          rx={dims.armWidth / 2}
          ry={dims.armLength / 2}
          fill={shirtColor}
          className="transition-all duration-500"
        />
        
        {/* Hands */}
        <circle
          cx={dims.width / 2 - dims.shoulderWidth / 2 - 5}
          cy={32 + dims.headRadius + dims.neckHeight + 15 + dims.armLength / 2}
          r="4"
          fill={skinColor}
          className="transition-all duration-500"
        />
        <circle
          cx={dims.width / 2 + dims.shoulderWidth / 2 + 5}
          cy={32 + dims.headRadius + dims.neckHeight + 15 + dims.armLength / 2}
          r="4"
          fill={skinColor}
          className="transition-all duration-500"
        />
        
        {/* Legs */}
        <ellipse
          cx={dims.width / 2 - 8}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 40}
          rx="6"
          ry={dims.legHeight / 2}
          fill={pantsColor}
          className="transition-all duration-500"
        />
        <ellipse
          cx={dims.width / 2 + 8}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 40}
          rx="6"
          ry={dims.legHeight / 2}
          fill={pantsColor}
          className="transition-all duration-500"
        />
        
        {/* Shoes */}
        <ellipse
          cx={dims.width / 2 - 8}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 40 + dims.legHeight / 2}
          rx="8"
          ry="4"
          fill="#2D3748"
          className="transition-all duration-500"
        />
        <ellipse
          cx={dims.width / 2 + 8}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 40 + dims.legHeight / 2}
          rx="8"
          ry="4"
          fill="#2D3748"
          className="transition-all duration-500"
        />
      </svg>
    </div>
  );
};

export default PhysicalAvatar;