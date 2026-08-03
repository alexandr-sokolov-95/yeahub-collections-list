import style from './UIButton.module.scss';

type TButtonType = 'button' | 'submit' | 'reset';

interface UIButtonProps {
  children?: React.ReactNode;
  type?: TButtonType;
}

export const UIButton: React.FC<UIButtonProps> = ({ children }) => {
  return <button className={style.button}>{children}</button>;
};
