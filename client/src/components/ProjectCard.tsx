import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Project {
  title: string;
  description: string;
  url?: string;
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Wrapper = project.url ? 'a' : 'div';
  const props = project.url ? { href: project.url, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 + (index * 0.1) }}
    >
      {/* @ts-expect-error - framer-motion polymorphic types issue */}
      <Wrapper 
        className="block group h-full p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm relative overflow-hidden"
        {...props}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-start justify-between mb-2">
                <h3 className="font-display font-semibold text-lg text-white group-hover:text-purple-200 transition-colors">
                {project.title}
                </h3>
                {project.url && (
                    <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                )}
            </div>
            <p className="text-white/60 text-sm leading-relaxed flex-grow">
            {project.description}
            </p>
        </div>
      </Wrapper>
    </motion.div>
  );
}
