/** Points a picture at the copy that scripts/sizes.mjs made for this width. Anything else is served as it is. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return /^\/(photos|photos\/extra|pieces|brand)\/[^/]+\.webp$/.test(src) ? `/img/${width}${src}?v=${process.env.NEXT_PUBLIC_PHOTO_VERSION}` : `${src}?w=${width}`;
}
