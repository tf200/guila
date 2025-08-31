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
  const skinTone = "#F7C6A0";
  const skinShadow = "#E6B08A";
  const hairColor = "#8B4513";
  const shirtColor = "#4A90E2";
  const pantsColor = "#2C3E50";

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg
        width={dims.width}
        height={dims.height}
        viewBox={`0 0 ${dims.width} ${dims.height}`}
        className="transition-all duration-500 ease-in-out drop-shadow-xl"
      >
        <defs>
          {/* Gradients for realistic shading */}
          <radialGradient id="faceGradient" cx="0.3" cy="0.3">
            <stop offset="0%" stopColor={skinTone} />
            <stop offset="100%" stopColor={skinShadow} />
          </radialGradient>
          <linearGradient id="hairGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A0522D" />
            <stop offset="100%" stopColor={hairColor} />
          </linearGradient>
          <linearGradient id="shirtGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5DADE2" />
            <stop offset="100%" stopColor={shirtColor} />
          </linearGradient>
          <linearGradient id="pantsGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34495E" />
            <stop offset="100%" stopColor={pantsColor} />
          </linearGradient>
        </defs>
        
        {/* Hair - more natural shape */}
        <path
          d={`M ${dims.width / 2 - dims.headRadius * 0.85} ${28 - dims.headRadius * 0.7} 
              Q ${dims.width / 2} ${20 - dims.headRadius * 0.3} 
              ${dims.width / 2 + dims.headRadius * 0.85} ${28 - dims.headRadius * 0.7}
              Q ${dims.width / 2 + dims.headRadius * 0.9} ${32} 
              ${dims.width / 2 + dims.headRadius * 0.7} ${35}
              Q ${dims.width / 2} ${25}
              ${dims.width / 2 - dims.headRadius * 0.7} ${35}
              Q ${dims.width / 2 - dims.headRadius * 0.9} ${32}
              ${dims.width / 2 - dims.headRadius * 0.85} ${28 - dims.headRadius * 0.7}`}
          fill="url(#hairGradient)"
          className="transition-all duration-500"
        />
        
        {/* Head with realistic shading */}
        <circle
          cx={dims.width / 2}
          cy={32}
          r={dims.headRadius}
          fill="url(#faceGradient)"
          className="transition-all duration-500"
        />
        
        {/* Facial shadow for depth */}
        <ellipse
          cx={dims.width / 2 + 2}
          cy={34}
          rx={dims.headRadius * 0.8}
          ry={dims.headRadius * 0.9}
          fill={skinShadow}
          opacity="0.2"
        />
        
        {/* Eyebrows - more realistic */}
        <ellipse cx={dims.width / 2 - 6} cy={26} rx="4" ry="1.5" fill={hairColor} opacity="0.8" />
        <ellipse cx={dims.width / 2 + 6} cy={26} rx="4" ry="1.5" fill={hairColor} opacity="0.8" />
        
        {/* Eyes - more human-like */}
        <ellipse cx={dims.width / 2 - 6} cy={30} rx="4" ry="2.5" fill="white" />
        <ellipse cx={dims.width / 2 + 6} cy={30} rx="4" ry="2.5" fill="white" />
        
        {/* Iris and pupils */}
        <circle cx={dims.width / 2 - 6} cy={30} r="2.2" fill="#4A5568" />
        <circle cx={dims.width / 2 + 6} cy={30} r="2.2" fill="#4A5568" />
        <circle cx={dims.width / 2 - 6} cy={30} r="1.2" fill="#1A202C" />
        <circle cx={dims.width / 2 + 6} cy={30} r="1.2" fill="#1A202C" />
        
        {/* Eye reflections */}
        <circle cx={dims.width / 2 - 5.2} cy={29.2} r="0.6" fill="white" opacity="0.9" />
        <circle cx={dims.width / 2 + 6.8} cy={29.2} r="0.6" fill="white" opacity="0.9" />
        
        {/* Eyelashes */}
        <path d={`M ${dims.width / 2 - 9} 28.5 Q ${dims.width / 2 - 6} 27 ${dims.width / 2 - 3} 28.5`} 
              stroke="#2D3748" strokeWidth="0.8" fill="none" />
        <path d={`M ${dims.width / 2 + 3} 28.5 Q ${dims.width / 2 + 6} 27 ${dims.width / 2 + 9} 28.5`} 
              stroke="#2D3748" strokeWidth="0.8" fill="none" />
        
        {/* Nose - more realistic */}
        <path d={`M ${dims.width / 2 - 1} 32 Q ${dims.width / 2} 35 ${dims.width / 2 + 1} 32`} 
              stroke={skinShadow} strokeWidth="1" fill="none" opacity="0.6" />
        <ellipse cx={dims.width / 2 - 1.5} cy={36} rx="0.8" ry="1.2" fill={skinShadow} opacity="0.4" />
        <ellipse cx={dims.width / 2 + 1.5} cy={36} rx="0.8" ry="1.2" fill={skinShadow} opacity="0.4" />
        
        {/* Mouth - more natural */}
        <ellipse cx={dims.width / 2} cy={39} rx="5" ry="1.5" fill="#CD5C5C" opacity="0.8" />
        <path d={`M ${dims.width / 2 - 4} 39 Q ${dims.width / 2} 40.5 ${dims.width / 2 + 4} 39`} 
              stroke="#A0522D" strokeWidth="1" fill="none" opacity="0.6" />
        
        {/* Facial contours */}
        <path d={`M ${dims.width / 2 - dims.headRadius * 0.6} 42 Q ${dims.width / 2} 44 ${dims.width / 2 + dims.headRadius * 0.6} 42`} 
              stroke={skinShadow} strokeWidth="1" fill="none" opacity="0.3" />
        
        {/* Neck with realistic transition */}
        <ellipse
          cx={dims.width / 2}
          y={32 + dims.headRadius + 2}
          rx="6"
          ry={dims.neckHeight}
          fill={skinTone}
          className="transition-all duration-500"
        />
        
        {/* Neck shadow */}
        <ellipse
          cx={dims.width / 2 + 1}
          y={32 + dims.headRadius + 4}
          rx="5"
          ry={dims.neckHeight * 0.8}
          fill={skinShadow}
          opacity="0.3"
        />
        
        {/* Shirt/Torso with realistic fit */}
        <ellipse
          cx={dims.width / 2}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight / 2}
          rx={dims.shoulderWidth / 2}
          ry={dims.torsoHeight / 2}
          fill="url(#shirtGradient)"
          className="transition-all duration-500"
        />
        
        {/* Shirt collar */}
        <path d={`M ${dims.width / 2 - 8} ${32 + dims.headRadius + dims.neckHeight + 5} 
                 L ${dims.width / 2 - 3} ${32 + dims.headRadius + dims.neckHeight + 12}
                 L ${dims.width / 2 + 3} ${32 + dims.headRadius + dims.neckHeight + 12}
                 L ${dims.width / 2 + 8} ${32 + dims.headRadius + dims.neckHeight + 5}`}
              stroke="#2980B9" strokeWidth="2" fill="none" />
        
        {/* Arms with muscle definition */}
        <ellipse
          cx={dims.width / 2 - dims.shoulderWidth / 2 - 5}
          cy={32 + dims.headRadius + dims.neckHeight + 15}
          rx={dims.armWidth / 2}
          ry={dims.armLength / 2}
          fill="url(#shirtGradient)"
          className="transition-all duration-500"
        />
        <ellipse
          cx={dims.width / 2 + dims.shoulderWidth / 2 + 5}
          cy={32 + dims.headRadius + dims.neckHeight + 15}
          rx={dims.armWidth / 2}
          ry={dims.armLength / 2}
          fill="url(#shirtGradient)"
          className="transition-all duration-500"
        />
        
        {/* Hands with fingers */}
        <ellipse
          cx={dims.width / 2 - dims.shoulderWidth / 2 - 5}
          cy={32 + dims.headRadius + dims.neckHeight + 15 + dims.armLength / 2}
          rx="5"
          ry="3"
          fill={skinTone}
          className="transition-all duration-500"
        />
        <ellipse
          cx={dims.width / 2 + dims.shoulderWidth / 2 + 5}
          cy={32 + dims.headRadius + dims.neckHeight + 15 + dims.armLength / 2}
          rx="5"
          ry="3"
          fill={skinTone}
          className="transition-all duration-500"
        />
        
        {/* Waist/Belt */}
        <rect
          x={dims.width / 2 - dims.waistWidth / 2}
          y={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight - 2}
          width={dims.waistWidth}
          height="4"
          fill="#8B4513"
          rx="2"
          className="transition-all duration-500"
        />
        
        {/* Belt buckle */}
        <rect
          x={dims.width / 2 - 3}
          y={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight - 1}
          width="6"
          height="2"
          fill="#DAA520"
          rx="1"
        />
        
        {/* Pants with realistic fit */}
        <ellipse
          cx={dims.width / 2}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 20}
          rx={dims.hipWidth / 2}
          ry="18"
          fill="url(#pantsGradient)"
          className="transition-all duration-500"
        />
        
        {/* Legs with realistic shape */}
        <ellipse
          cx={dims.width / 2 - 8}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 45}
          rx="7"
          ry={dims.legHeight / 2}
          fill="url(#pantsGradient)"
          className="transition-all duration-500"
        />
        <ellipse
          cx={dims.width / 2 + 8}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 45}
          rx="7"
          ry={dims.legHeight / 2}
          fill="url(#pantsGradient)"
          className="transition-all duration-500"
        />
        
        {/* Shoes with realistic details */}
        <ellipse
          cx={dims.width / 2 - 8}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 45 + dims.legHeight / 2}
          rx="10"
          ry="5"
          fill="#1A202C"
          className="transition-all duration-500"
        />
        <ellipse
          cx={dims.width / 2 + 8}
          cy={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 45 + dims.legHeight / 2}
          rx="10"
          ry="5"
          fill="#1A202C"
          className="transition-all duration-500"
        />
        
        {/* Shoe laces */}
        <line x1={dims.width / 2 - 10} y1={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 45 + dims.legHeight / 2 - 2}
              x2={dims.width / 2 - 6} y2={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 45 + dims.legHeight / 2 - 2}
              stroke="white" strokeWidth="1" />
        <line x1={dims.width / 2 + 6} y1={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 45 + dims.legHeight / 2 - 2}
              x2={dims.width / 2 + 10} y2={32 + dims.headRadius + dims.neckHeight + dims.torsoHeight + 45 + dims.legHeight / 2 - 2}
              stroke="white" strokeWidth="1" />
      </svg>
    </div>
  );
};

export default PhysicalAvatar;