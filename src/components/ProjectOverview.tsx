import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Server, Database, Cloud, Cpu, LucideIcon, ChevronDown, ChevronUp } from 'lucide-react';

interface TechIconProps {
  skill?: string;
  icon?: LucideIcon;
  size?: number;
}

const TechIcon = ({ skill, icon: Icon, size = 32 }: TechIconProps) => {
  if (skill) {
    const name = skill.toLowerCase().replace(/ /g, '');
    const skillIcons = ['kotlin', 'fastapi', 'py', 'postgres', 'gcp', 'android', 'pytorch', 'tensorflow', 'python'];
    const simpleIcons: Record<string, string> = {
      'ktor': 'ktor',
      'onnx': 'onnx',
    };
    
    // Specific local assets for some technologies
    const localAssets: Record<string, string> = {
      'arcore': `${import.meta.env.BASE_URL}arcore.png`,
      'gemini': `${import.meta.env.BASE_URL}gemini.png`,
    };

    const skillName = name === 'python' ? 'py' : name;

    if (localAssets[name]) {
      const isGemini = name === 'gemini';
      return (
        <img 
          src={localAssets[name]} 
          alt={skill} 
          style={{ width: size, height: size }}
          className={`rounded-lg shadow-sm transition-transform hover:scale-110 object-contain ${isGemini ? 'bg-white p-[2px]' : ''}`}
        />
      );
    }

    if (skillIcons.includes(skillName)) {
      return (
        <img 
          src={`https://skillicons.dev/icons?i=${skillName}`} 
          alt={skill} 
          style={{ width: size, height: size }}
          className="rounded-lg shadow-sm transition-transform hover:scale-110"
        />
      );
    }

    if (simpleIcons[name]) {
      return (
        <div 
          className="flex items-center justify-center bg-[#1a1b26] rounded-lg border border-white/10 transition-transform hover:scale-110"
          style={{ width: size, height: size, padding: size * 0.2 }}
        >
          <img 
            src={`https://cdn.simpleicons.org/${simpleIcons[name]}/white`} 
            alt={skill} 
            className="w-full h-full object-contain"
          />
        </div>
      );
    }
  }

  if (Icon) {
    return (
      <div 
        className="flex items-center justify-center bg-white/5 rounded-lg border border-white/10 transition-transform hover:scale-110"
        style={{ width: size, height: size }}
      >
        <Icon size={size * 0.6} className="text-accent-blue" />
      </div>
    );
  }

  return null;
};

export const ProjectOverview = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const techStack = [
    { 
      label: 'Frontend', 
      value: 'Kotlin Ktor + ARCore', 
      icons: [{ skill: 'kotlin' }, { skill: 'ktor' }, { skill: 'arcore' }] 
    },
    { 
      label: 'Backend', 
      value: 'FastAPI Python', 
      icons: [{ skill: 'fastapi' }, { skill: 'python' }] 
    },
    { 
      label: 'Database', 
      value: 'PostgreSQL', 
      icons: [{ skill: 'postgres' }] 
    },
    { 
      label: 'Cloud AI Model', 
      value: 'Google Gemini', 
      icons: [{ skill: 'gemini' }, { skill: 'gcp' }] 
    },
    { 
      label: 'Edge AI Model', 
      value: 'ONNX Runtime, Depth Anything V3', 
      icons: [{ skill: 'onnx' }, { icon: Cpu }] 
    },
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mt-32 glass-card p-8 md:p-12 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent-blue/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      
      <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="relative group lg:order-2">
          <div className="absolute -inset-1 bg-gradient-to-r from-accent-blue to-accent-purple rounded-[32px] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative glass-card overflow-hidden rounded-[24px] border border-white/10">
            <img 
              src={`${import.meta.env.BASE_URL}ProjectOverview.png`} 
              alt="Augi Project Overview" 
              className="w-full h-auto object-cover transform transition duration-700 group-hover:scale-[1.02]"
            />
          </div>
        </div>

        <div className="space-y-8 lg:order-1">
          <div>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6 tracking-tight">
              Overview of <span className="font-medium text-accent-blue">Project Augi</span>
            </h2>
            <div className="space-y-4 text-white/70 text-[16px] leading-relaxed font-light">
              <p>
                Augi is an android mobile augmented reality (AR) application designed to bridge the gap between complex physical devices and their manual documentation. In an era where user manuals are often lost or difficult to navigate, Augi provides an intuitive, context-aware solution by allowing users to point their mobile camera at a device/object they need help with and receive step-by-step repair instructions overlaid directly onto the physical object in 3D space.
              </p>
              <p>
                The system utilizes a hybrid Edge-Cloud AI architecture. A depth pipeline combines ARCore's native depth data with DepthFromEverythingV3 to reconstruct missing depth data, resulting in a more complete 3D understanding of the environment, while reasoning and response are offloaded to a Gemini 3 flash backend, which analyzes user snapshots and user queries to generate spatially grounded instructions. These instructions are then back projected onto the user's AR view as persistent 3D markers (arrows, circles, and warnings), enabling even novice users to perform technical repairs with precision.
              </p>
            </div>
          </div>

          <div className="lg:hidden pt-2">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-accent-blue font-medium text-[14px] uppercase tracking-[1px] group transition-all"
            >
              {isExpanded ? (
                <>Hide Technical Architecture <ChevronUp size={18} className="group-hover:-translate-y-1 transition-transform" /></>
              ) : (
                <>View Technical Architecture & AI Models <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform" /></>
              )}
            </button>
          </div>

          <AnimatePresence>
            {(isExpanded || (typeof window !== 'undefined' && window.innerWidth >= 1024)) && (
              <motion.div 
                initial={typeof window !== 'undefined' && window.innerWidth < 1024 ? { height: 0, opacity: 0 } : false}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden lg:!h-auto lg:!opacity-100"
              >
                <div className="grid sm:grid-cols-2 gap-4 pt-4 lg:pt-0">
                  {techStack.map((tech) => (
                    <div key={tech.label} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-white/40 text-[11px] uppercase tracking-wider font-medium">{tech.label}</span>
                        <div className="flex gap-1.5">
                          {tech.icons.map((iconData, idx) => (
                            <TechIcon key={idx} {...iconData} size={24} />
                          ))}
                        </div>
                      </div>
                      <span className="text-white font-medium text-[15px]">{tech.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
};
