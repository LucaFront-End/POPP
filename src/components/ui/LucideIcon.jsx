import {
  ShieldCheck,
  TrendingDown,
  Gauge,
  Timer,
  Microscope,
  BarChart3,
  TrendingUp,
  Settings,
  FlaskConical,
  Target,
  Ruler,
  TestTubes,
  AlertTriangle,
  Layers,
  Zap,
  Activity,
  Package,
} from 'lucide-react';

const iconMap = {
  ShieldCheck,
  TrendingDown,
  Gauge,
  Timer,
  Microscope,
  BarChart3,
  TrendingUp,
  Settings,
  FlaskConical,
  Target,
  Ruler,
  TestTubes,
  AlertTriangle,
  Layers,
  Zap,
  Activity,
  Package,
};

/**
 * Renders a Lucide icon by its string name.
 * Falls back to a diamond if the name is not found.
 */
export default function LucideIcon({ name, size = 20, strokeWidth = 1.8, className = '', ...props }) {
  const IconComponent = iconMap[name];
  if (!IconComponent) return <span className={className}>◈</span>;
  return <IconComponent size={size} strokeWidth={strokeWidth} className={className} {...props} />;
}
