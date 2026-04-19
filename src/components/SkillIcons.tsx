interface SkillIconProps {
  skill: string;
  size?: number;
}

export const SkillIcon = ({ skill, size = 32 }: SkillIconProps) => {
  const name = skill.toLowerCase().replace(/ /g, '');
  
  // Specific local assets for some technologies
  const localAssets: Record<string, string> = {
    'arcore': `${import.meta.env.BASE_URL}arcore.png`,
    'gemini': `${import.meta.env.BASE_URL}gemini.png`,
  };

  if (localAssets[name]) {
    const isGemini = name === 'gemini';
    return (
      <div 
        className="flex items-center justify-center transition-transform hover:scale-110"
        style={{ width: size, height: size }}
        title={skill}
      >
        <img 
          src={localAssets[name]} 
          alt={skill} 
          className={`w-full h-full object-contain rounded-sm ${isGemini ? 'bg-white p-[1px]' : ''}`}
          loading="lazy"
        />
      </div>
    );
  }

  // skillicons.dev uses lowercase for icon names
  const iconName = name;
  const url = `https://skillicons.dev/icons?i=${iconName}`;

  return (
    <div 
      className="flex items-center justify-center transition-transform hover:scale-110"
      style={{ width: size, height: size }}
      title={skill}
    >
      <img 
        src={url} 
        alt={skill} 
        className="w-full h-full object-contain"
        loading="lazy"
      />
    </div>
  );
};

interface SkillIconsProps {
  skills: string[];
  size?: number;
}

export const SkillIcons = ({ skills, size = 26 }: SkillIconsProps) => {
  return (
    <div className="flex items-center gap-3 mt-3">
      {skills.map((skill) => (
        <SkillIcon key={skill} skill={skill} size={size} />
      ))}
    </div>
  );
};
