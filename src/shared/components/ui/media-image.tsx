import Image, { type ImageProps } from "next/image";

export function MediaImage({
  src,
  alt,
  ...props
}: Readonly<ImageProps & { src: string }>) {
  return (
    <Image
      src={src}
      alt={alt}
      unoptimized={src.startsWith("https://")}
      {...props}
    />
  );
}
