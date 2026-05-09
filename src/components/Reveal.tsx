import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { useRevealOnView } from '../hooks/useRevealOnView';

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'article' | 'section' | 'aside' | 'li';
  className?: string;
  children?: ReactNode;
  style?: CSSProperties;
};

export function Reveal({ as = 'div', className = '', children, ...rest }: RevealProps) {
  const { ref, revealed } = useRevealOnView<HTMLElement>();
  const Tag = as as 'div';
  return (
    <Tag ref={ref as never} className={`${className} ${revealed ? 'visible' : ''}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
