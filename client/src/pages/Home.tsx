import { useProfile } from "@/hooks/use-profile";
import { GlassCard } from "@/components/GlassCard";
import { DiscordStatus } from "@/components/DiscordStatus";
import { SocialLinks } from "@/components/SocialLinks";
import { ProjectCard } from "@/components/ProjectCard";
import { motion } from "framer-motion";

export default function Home() {
  const { data: profile, isLoading } = useProfile();

  // Default values if loading or no data
  const discordId = profile?.discordId || "94490510688792576"; // Defaulting to Phineas for demo
  const displayName = profile?.displayName || "chichbo";
  const bio = profile?.bio || "hi?";
  const socialLinks = profile?.socialLinks || [
    { title: "GitHub", url: "https://github.com", icon: "Github" },
    { title: "Twitter", url: "https://twitter.com", icon: "Twitter" },
    { title: "Discord", url: "https://discord.com", icon: "MessageCircle" },
  ];
  const projects = profile?.projects || [];

  const bgImage =
    profile?.backgroundImage ||
    "linear-gradient(135deg, #1a1b26 0%, #24283b 100%)";

  return (
    <div className="min-h-screen w-full relative overflow-hidden font-body text-white selection:bg-purple-500/30">
      {/* Dynamic Animated Background */}
      <div className="fixed inset-0 z-0 bg-[#0f0f15]">
        {/* Mesh Gradient Base */}
        <div
          className="absolute inset-0 opacity-50 blur-[100px]"
          style={{
            background:
              "radial-gradient(circle at 20% 30%, #4c1d95 0%, transparent 50%), radial-gradient(circle at 80% 70%, #1e3a8a 0%, transparent 50%), radial-gradient(circle at 50% 50%, #701a75 0%, transparent 50%)",
          }}
        />

        {/* Floating Glass Spheres */}
        <motion.div
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -100, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{
            x: [0, -120, 60, 0],
            y: [0, 120, -60, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]"
        />
      </div>

      {/* Noise Overlay Texture */}
      <div
        className="fixed inset-0 z-[1] opacity-20 pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 container max-w-4xl mx-auto px-4 py-8 md:py-20 flex flex-col items-center justify-center min-h-screen">
        <GlassCard className="w-full backdrop-blur-2xl" intensity="high">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] divide-y md:divide-y-0 md:divide-x divide-white/10">
            {/* Left Column: Discord Status & Identity */}
            <div className="relative">
              {/* Optional: Add a top banner image here if provided by Lanyard or Profile */}
              <div className="h-32 w-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 absolute top-0 left-0 z-0" />
              <div className="relative z-10 mt-16 md:mt-12">
                <DiscordStatus discordId={discordId} />
              </div>
            </div>

            {/* Right Column: Bio, Links, Projects */}
            <div className="p-6 md:p-10 space-y-8 bg-white/[0.02]">
              {/* Bio Section */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <div className="prose prose-invert max-w-none">
                  <h2 className="text-xl font-display font-semibold text-white/90 flex items-center gap-2">
                    About Me
                  </h2>
                  <p className="text-white/70 leading-relaxed text-base md:text-lg font-light">
                    hi, uhh im a software engineer and i like to build things.
                    idunno what else to put here.
                  </p>
                </div>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-3"
              >
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">
                  Connect
                </h3>
                <SocialLinks links={socialLinks} />
              </motion.div>

              {/* Projects Grid */}
              {projects.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">
                    Projects & Work
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {projects.map((project, idx) => (
                      <ProjectCard key={idx} project={project} index={idx} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </GlassCard>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center text-white/30 text-sm font-light tracking-wide"
        >
          <p>@chichbo</p>
          <p className="text-xs mt-1"></p>
        </motion.footer>
      </div>
    </div>
  );
}
