// Portraits were shot at different distances. In a card, zoom the wider shots
// towards the face so all faces read at the same size. Files stay untouched.
export const PHOTO_FRAMING: Record<string, { scale: number; origin: string }> = {
  '/images/zhanna-akpayeva.jpg': { scale: 1.3, origin: '50% 30%' },
  '/images/batyr-adaybaev.jpg': { scale: 1.2, origin: '50% 28%' },
  '/images/gulzhamal-askarova.jpg': { scale: 1.3, origin: '48% 22%' },
};

export const framingStyle = (photo?: string) => {
  const f = photo ? PHOTO_FRAMING[photo] : undefined;
  return f ? { transform: `scale(${f.scale})`, transformOrigin: f.origin } : {};
};
