import Image from 'next/image';
import { appSettings } from '@/app/settings';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  const logoImage = appSettings.logo;

  return (
    <div className={cn('flex items-center gap-3', className)}>
      {logoImage && (
        <Image
          src={logoImage.imageUrl}
          alt={logoImage.description}
          width={40}
          height={40}
          className="rounded-full"
          data-ai-hint={logoImage.imageHint}
        />
      )}
      <span className="text-lg font-bold text-foreground">
        {appSettings.restaurantName}
      </span>
    </div>
  );
}
