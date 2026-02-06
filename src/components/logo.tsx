import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'logo');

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
        مطعم الرحمة تيانت
      </span>
    </div>
  );
}
