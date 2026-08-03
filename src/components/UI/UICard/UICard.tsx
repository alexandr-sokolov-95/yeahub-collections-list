import clsx from 'clsx';
import style from './UICard.module.scss';

interface IUICardProps {
  children?: React.ReactNode;
  className?: string;
}

export const UICard: React.FC<IUICardProps> = ({ children, className }) => {
  const styleClass = clsx(style.card, className);

  return <div className={styleClass}>{children}</div>;
};
