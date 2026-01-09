import { Twitter, Instagram, Youtube, Facebook, LucideIcon } from "lucide-react";

interface SocialLinksProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

interface SocialLink {
  icon: LucideIcon | null;
  customIcon?: React.ReactNode;
  href: string;
  label: string;
}

const TikTokIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const SocialLinks = ({ size = "md", className = "" }: SocialLinksProps) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  const socialLinks: SocialLink[] = [
    { icon: Twitter, href: "https://twitter.com/", label: "Twitter (X)" },
    { icon: Instagram, href: "https://instagram.com/", label: "Instagram" },
    { icon: null, customIcon: <TikTokIcon size={iconSizes[size]} />, href: "https://tiktok.com/", label: "TikTok" },
    { icon: Youtube, href: "https://youtube.com/", label: "YouTube" },
    { icon: Facebook, href: "https://facebook.com/", label: "Facebook" },
  ];

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      {socialLinks.map((social, index) => (
        <a
          key={index}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className={`${sizeClasses[size]} flex items-center justify-center bg-primary/10 text-primary rounded-full hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110`}
        >
          {social.icon ? (
            <social.icon size={iconSizes[size]} />
          ) : (
            social.customIcon
          )}
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
