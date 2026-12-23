import type { ComponentProps } from 'react';
import styles from './TintedImage.module.css';

/** A picture tinted with the accent colour. `className` goes on the frame around it. */
export function TintedImage({ className = '', alt, ...img }: ComponentProps<'img'>) {
  return (
    <div className={`${styles.frame} ${className}`}>
      <img alt={alt} {...img} />
    </div>
  );
}
