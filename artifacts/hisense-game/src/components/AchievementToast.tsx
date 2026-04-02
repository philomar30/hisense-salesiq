import { useEffect, useState } from "react";

interface AchievementToastProps {
  name: string;
  icon: string;
  onDone: () => void;
}

export function AchievementToast({ name, icon, onDone }: AchievementToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      onDone();
    }, 3000);
    return () => clearTimeout(t);
  }, [onDone]);

  if (!visible) return null;

  return (
    <div className="fixed top-6 right-6 z-50 badge-glow">
      <div className="bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/50 rounded-xl p-4 flex items-center gap-3 shadow-xl backdrop-blur-sm">
        <span className="text-3xl">{icon}</span>
        <div>
          <div className="text-xs text-yellow-400 font-semibold uppercase tracking-wider">Achievement Unlocked!</div>
          <div className="text-white font-bold">{name}</div>
        </div>
      </div>
    </div>
  );
}
