import { UICard, UIList } from '..';
import style from './UICollectionCard.module.scss';
import imageFallback from '../../../assets/collection-image-fallback.jpg';
import type { ICollectionCardProps } from '../../CollectionCard/CollectionCard';

type IUICollectionCardProps = Omit<ICollectionCardProps, 'id'>;

export const UICollectionCard = ({
  title,
  imageSrc,
  keywords,
  isFree,
  specializations,
  questionsCount,
}: IUICollectionCardProps) => {
  return (
    <UICard className={style.card}>
      <img
        src={imageSrc ? imageSrc : imageFallback}
        alt={`${title} logo`}
        className={style.thumbnail}
      />
      <div className={style.data}>
        {keywords.length > 0 && (
          <UIList>
            {keywords.map((item, i) => (
              <li key={i} className={style.tag}>
                {item}
              </li>
            ))}
          </UIList>
        )}
        <h3 className={style.name}>{title}</h3>
        <UIList gap="large">
          {!isFree && <li className={style.feature}>Для участников</li>}
          {questionsCount > 0 && <li className={style.feature}>Вопросов: {questionsCount}</li>}
        </UIList>
        {specializations.length > 0 && (
          <UIList>
            {specializations.map((item) => {
              const { id, title } = item;
              return (
                <li key={id} className={style.skill}>
                  {title}
                </li>
              );
            })}
          </UIList>
        )}
      </div>
    </UICard>
  );
};
