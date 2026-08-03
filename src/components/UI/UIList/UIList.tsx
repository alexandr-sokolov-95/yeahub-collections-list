import clsx from 'clsx';
import style from './UIList.module.scss';

interface IUIListProps {
  children?: React.ReactNode;
  className?: string;
  vertical?: boolean;
  gap?: 'no-gap' | 'small' | 'default' | 'large';
}

export const UIList: React.FC<IUIListProps> = ({
  children,
  className,
  vertical = false,
  gap = 'default',
}) => {
  const styleClass = clsx(style.list, vertical && style.vertical, style[`gap-${gap}`], className);

  return <ul className={styleClass}>{children}</ul>;
};
