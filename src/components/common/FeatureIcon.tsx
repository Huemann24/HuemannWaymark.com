import { MessageSquare, Phone, Shield, Users } from 'lucide-react';
import type { FeatureItem } from '../../types';

interface FeatureIconProps {
  icon: FeatureItem['icon'];
  size?: number;
}

export function FeatureIcon({ icon, size = 20 }: FeatureIconProps) {
  switch (icon) {
    case 'message':
      return <MessageSquare size={size} aria-hidden="true" />;
    case 'phone':
      return <Phone size={size} aria-hidden="true" />;
    case 'users':
      return <Users size={size} aria-hidden="true" />;
    case 'shield':
      return <Shield size={size} aria-hidden="true" />;
    default:
      return null;
  }
}