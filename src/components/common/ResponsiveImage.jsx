import { getImage } from '../../utils/images'

export function ResponsiveImage({
  imageKey,
  alt,
  className = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}) {
  const { lg, sm } = getImage(imageKey)

  return (
    <img
      src={lg}
      srcSet={`${sm} 720w, ${lg} 1200w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
    />
  )
}
