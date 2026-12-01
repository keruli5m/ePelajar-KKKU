import {
  Accessibility, FileBadge, GraduationCap, HandCoins, HeartHandshake, House, IdCard,
  Megaphone, Palette, Scale, Trophy, Users, type LucideIcon,
} from 'lucide-react';

const PETA: Record<string, LucideIcon> = {
  Accessibility, FileBadge, GraduationCap, HandCoins, HeartHandshake, House, IdCard,
  Megaphone, Palette, Scale, Trophy, Users,
};

export default function Ikon({ nama, className, size = 20 }: { nama: string; className?: string; size?: number }) {
  const C = PETA[nama] ?? Users;
  return <C className={className} size={size} />;
}
