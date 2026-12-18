import Image from 'next/image';

type Props = {
  src?: string;
  alt: string;
  variant?: 'card' | 'full';
};

export function ProjectImage({ src, alt, variant = 'card' }: Props) {
  if (!src) return null; // projects without a screenshot render nothing

  if (variant === 'card') {
    // Fixed-ratio thumbnail; shows the top part of the tall collage
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 10',
          overflow: 'hidden',
          borderRadius: 12,
          border: '1px solid rgba(255,255,255,0.1)',
          marginBottom: 18,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          style={{ objectFit: 'cover', objectPosition: 'top' }}
        />
      </div>
    );
  }

  // Full case-study view; shows the entire collage at natural height
  return (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={2000}
      sizes="(max-width: 1024px) 100vw, 1024px"
      style={{
        width: '100%',
        height: 'auto',
        borderRadius: 12,
        border: '1px solid rgba(255,255,255,0.1)',
        margin: '28px 0',
      }}
    />
  );
}