import React from "react";
import * as LucideIcons from "lucide-react";
import { LucideProps } from "lucide-react";

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export function Icon({ name, className, size }: IconProps) {
  // Map string names to Lucide icons
  const LucideIcon = (LucideIcons as unknown as Record<string, React.ComponentType<LucideProps>>)[name];

  if (!LucideIcon) {
    return <LucideIcons.HelpCircle className={className} size={size} />;
  }

  return <LucideIcon className={className} size={size} />;
}
