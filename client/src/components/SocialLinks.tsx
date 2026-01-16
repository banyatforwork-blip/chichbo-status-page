import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

interface SocialLink {
  title: string;
  url: string;
  icon: string;
}

interface SocialLinksProps {
  links: SocialLink[];
}

export function SocialLinks({ links }: SocialLinksProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {links.map((link, i) => {
        // Dynamic icon rendering
        // @ts-expect-error - Icons are dynamically accessed strings
        const IconComponent = Icons[link.icon as keyof typeof Icons] || Icons.Link;

        return (
          <motion.a
            key={i}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "glass-button group flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-white/90 font-medium",
              "hover:text-white hover:bg-white/10"
            )}
          >
            <IconComponent className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="truncate text-sm">{link.title}</span>
          </motion.a>
        );
      })}
    </div>
  );
}
