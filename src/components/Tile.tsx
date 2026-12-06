import type { CSSProperties, ReactNode } from 'react';

type TileProps = {
  bg: string;
  fg: string;
  size?: 'md' | 'sm';
  children: ReactNode;
};

/** Square icon tile: the coloured container behind an Icon. */
export function Tile({ bg, fg, size = 'md', children }: TileProps) {
  const style = { '--tile-bg': bg, '--tile-fg': fg } as CSSProperties;
  return (
    <div className={size === 'sm' ? 'tile tile--sm' : 'tile'} style={style}>
      {children}
    </div>
  );
}
