import clsx from 'clsx';
import style from './UIPaginationButton.module.scss';

interface IUIPaginationButton {
  children?: React.ReactNode;
  type: 'number' | 'prev' | 'next';
  onClick: () => void;
  isActive?: boolean;
  currentPage?: number;
  totalPages?: number;
}

export const UIPaginationButton: React.FC<IUIPaginationButton> = ({
  children,
  type = 'number',
  onClick,
  isActive,
  currentPage,
  totalPages,
}) => {
  if (type !== 'number') {
    const styleClass = clsx(style['switch-button'], type === 'next' ? style['flipped'] : null);
    const isDisabled = currentPage === (type === 'prev' ? 1 : totalPages);
    return <button className={styleClass} type="button" onClick={onClick} disabled={isDisabled} />;
  }

  const styleClass = clsx(style['number-button'], isActive && style['active']);

  return (
    <li>
      <button className={styleClass} type="button" onClick={onClick}>
        {children}
      </button>
    </li>
  );
};
