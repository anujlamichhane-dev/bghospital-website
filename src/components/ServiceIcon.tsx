import {
  Activity,
  Ambulance,
  Baby,
  Brain,
  ClipboardCheck,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  Microscope,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Sun,
} from 'lucide-react';

interface ServiceIconProps {
  name: string;
  className?: string;
}

export function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (name) {
    case 'Brain':
      return <Brain className={className} aria-hidden="true" />;
    case 'ShieldAlert':
      return <ShieldAlert className={className} aria-hidden="true" />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'Activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'Sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'Baby':
      return <Baby className={className} aria-hidden="true" />;
    case 'HeartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'ClipboardCheck':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'Sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'Ambulance':
      return <Ambulance className={className} aria-hidden="true" />;
    case 'Microscope':
      return <Microscope className={className} aria-hidden="true" />;
    case 'HandHeart':
      return <HandHeart className={className} aria-hidden="true" />;
    default:
      return <Stethoscope className={className} aria-hidden="true" />;
  }
}
