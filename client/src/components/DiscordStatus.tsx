import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { Music, Gamepad2, Hash, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface DiscordStatusProps {
  discordId: string;
}

export function DiscordStatus({ discordId }: DiscordStatusProps) {
  const { data: lanyard, isLoading, error } = useQuery({
    queryKey: ['/api/lanyard', discordId],
    queryFn: async () => {
      const res = await fetch(`https://api.lanyard.rest/v1/users/${discordId}`);
      if (!res.ok) throw new Error('Failed to fetch status');
      return res.json();
    },
    refetchInterval: 10000, // Refresh every 10s
  });

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4 p-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-white/10" />
          <div className="space-y-2">
            <div className="h-6 w-32 bg-white/10 rounded" />
            <div className="h-4 w-24 bg-white/10 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !lanyard || lanyard.success === false) {
    return (
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center border-2 border-red-500/50">
            <MessageCircle className="text-red-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold">Status Error</h3>
            <p className="text-white/40 text-xs">Join Lanyard Discord server</p>
          </div>
        </div>
        <a 
          href="https://discord.com/invite/lanyard" 
          target="_blank" 
          rel="noreferrer"
          className="block w-full text-center py-2 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white/70 transition-colors"
        >
          Join Lanyard Server
        </a>
      </div>
    );
  }

  const { discord_user, discord_status, activities, spotify } = lanyard.data;
  const statusColor = {
    online: "bg-green-500",
    idle: "bg-yellow-500",
    dnd: "bg-red-500",
    offline: "bg-gray-500",
  }[discord_status as string] || "bg-gray-500";

  // Find a game activity (not Spotify or custom status)
  const gameActivity = Array.isArray(activities) ? activities.find(
    (act: any) => act.type === 0 && act.name !== "Spotify"
  ) : null;

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        <div className="relative group">
          <div className={cn(
            "absolute -inset-1 rounded-full blur opacity-75 transition duration-500 group-hover:opacity-100",
            statusColor
          )} />
          <img
            src={discord_user?.avatar ? `https://cdn.discordapp.com/avatars/${discord_user.id}/${discord_user.avatar}.png?size=256` : `https://cdn.discordapp.com/embed/avatars/${Number(discord_user?.id || 0) % 5}.png`}
            alt={discord_user?.username || "User"}
            className="relative w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-white/10 shadow-xl"
          />
          <div className={cn(
            "absolute bottom-1 right-1 w-6 h-6 rounded-full border-4 border-[#1a1b26] z-20",
            statusColor
          )} />
        </div>

        <div className="space-y-1 mt-2">
          <h1 className="text-3xl md:text-4xl font-bold font-display text-white text-shadow-md">
            {discord_user?.global_name || discord_user?.username || "chichbo"}
          </h1>
          <div className="flex items-center justify-center sm:justify-start gap-2 text-white/70 bg-black/20 px-3 py-1 rounded-full w-fit mx-auto sm:mx-0 backdrop-blur-sm border border-white/5">
            <Hash className="w-3 h-3" />
            <span className="text-sm font-medium font-mono">{discord_user?.username || "chichbo"}</span>
          </div>
          
          {/* Custom Status */}
          {Array.isArray(activities) && activities.find((a: any) => a.type === 4) && (
             <p className="text-white/80 text-sm mt-2 max-w-xs italic">
               "{activities.find((a: any) => a.type === 4)?.state}"
             </p>
          )}
        </div>
      </div>

      {/* Live Activities */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {/* Spotify Card */}
          {spotify && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex items-center gap-4 relative overflow-hidden group hover:bg-green-500/20 transition-colors"
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-500/20 blur-2xl rounded-full" />
              
              {spotify.album_art_url && (
                <div className="relative">
                  <img 
                    src={spotify.album_art_url} 
                    alt={spotify.album} 
                    className="w-16 h-16 rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-[#1DB954] text-black p-1 rounded-full shadow-lg">
                    <Music className="w-3 h-3" />
                  </div>
                </div>
              )}
              
              <div className="flex-1 min-w-0 z-10">
                <p className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-0.5">Listening to Spotify</p>
                <a 
                  href={`https://open.spotify.com/track/${spotify.track_id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-white font-medium truncate hover:underline decoration-green-400"
                >
                  {spotify.song}
                </a>
                <p className="text-white/60 text-sm truncate">by {spotify.artist}</p>
              </div>
            </motion.div>
          )}

          {/* Game Activity Card */}
          {gameActivity && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-center gap-4 relative overflow-hidden group hover:bg-blue-500/20 transition-colors"
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/20 blur-2xl rounded-full" />
              
              <div className="relative">
                {gameActivity.assets?.large_image ? (
                   <img 
                    src={gameActivity.assets.large_image.startsWith('mp:external') 
                      ? gameActivity.assets.large_image.replace(/mp:external\/[^\/]*\/https\//, 'https://')
                      : `https://cdn.discordapp.com/app-assets/${gameActivity.application_id}/${gameActivity.assets.large_image}.png`}
                    alt={gameActivity.name}
                    className="w-16 h-16 rounded-lg shadow-lg"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Gamepad2 className="w-8 h-8 text-blue-400" />
                  </div>
                )}
                 <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-1 rounded-full shadow-lg">
                    <Gamepad2 className="w-3 h-3" />
                  </div>
              </div>

              <div className="flex-1 min-w-0 z-10">
                <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-0.5">Playing</p>
                <p className="text-white font-medium truncate">{gameActivity.name}</p>
                {(gameActivity.details || gameActivity.state) && (
                  <p className="text-white/60 text-sm truncate">
                    {gameActivity.details} {gameActivity.state ? `- ${gameActivity.state}` : ''}
                  </p>
                )}
                {gameActivity.timestamps?.start && (
                  <p className="text-white/40 text-xs mt-1 font-mono">
                    {formatDuration(Date.now() - gameActivity.timestamps.start)} elapsed
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!spotify && !gameActivity && (
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center text-white/40 text-sm italic">
                <MessageCircle className="w-4 h-4 mx-auto mb-2 opacity-50" />
                No active status or game detected
            </div>
        )}
      </div>
    </div>
  );
}

function formatDuration(ms: number) {
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);

  const parts = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  parts.push(`${seconds}s`);
  return parts.join(' ');
}
