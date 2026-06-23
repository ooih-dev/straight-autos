import Image from 'next/image'

interface LogoProps {
  size?: number
  className?: string
}

export default function Logo({ size = 80, className = '' }: LogoProps) {
  return (
    <Image
      src="/logo-transparent.png"
      alt="Straight Autos Premium Autoflower Genetics by Gypsynando"
      width={size}
      height={size}
      className={className}
      style={{ objectFit: 'contain', display: 'inline-block' }}
    />
  )
}
