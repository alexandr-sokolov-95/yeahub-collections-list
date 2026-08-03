import clsx from 'clsx';
import style from './UILink.module.scss';

type TVariant = 'primary' | 'outline' | 'secondary' | 'inline' | 'text';
type TSize = 'small' | 'medium' | 'large';

interface UILinkProps {
  children?: React.ReactNode;
  variant?: TVariant;
  size?: TSize;
  isInline?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const UILink: React.FC<UILinkProps> = ({
  children,
  variant = 'inline',
  size = 'medium',
  isInline = false,
  iconLeft,
  iconRight,
}) => {
  const styleClass = clsx(
    style.element,
    style[`size-${size}`],
    style[`variant-${variant}`],
    isInline ? style['is-inline'] : null,
  );
  return (
    <div className={styleClass}>
      {iconLeft && <span className={style.icon}>{iconLeft}</span>}
      {children}
      {iconRight && <span className={style.icon}>{iconRight}</span>}
    </div>
  );
};
