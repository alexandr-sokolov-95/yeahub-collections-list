import { UIDivider } from '../UIDivider';
import style from './UIListHeader.module.scss';

export const UIListHeader = ({ title }: { title: string }) => {
  return (
    <div className={style.wrapper}>
      <h1 className={style.title}>{title}</h1>
      <UIDivider />
    </div>
  );
};
