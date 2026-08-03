import clsx from 'clsx';
import style from './UIContainer.module.scss';

interface UIContainerProps {
  children?: React.ReactNode;
  className?: string;
}

export const UIContainer: React.FC<UIContainerProps> = ({ children, className }) => {
  const styleClass = clsx(style.container, className);
  return <div className={styleClass}>{children}</div>;
};
