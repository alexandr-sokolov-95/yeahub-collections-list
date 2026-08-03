import { Link } from 'react-router-dom';
import { UICollectionCard } from '../UI';
import type { ICollectionItem } from '../../api/types/collections';

export type ICollectionCardProps = Pick<
  ICollectionItem,
  'id' | 'title' | 'imageSrc' | 'keywords' | 'isFree' | 'specializations' | 'questionsCount'
>;

export const CollectionCard = ({
  id,
  title,
  imageSrc,
  keywords,
  isFree,
  specializations,
  questionsCount,
}: ICollectionCardProps) => {
  return (
    <Link to={`${id}`}>
      <UICollectionCard
        title={title}
        imageSrc={imageSrc}
        keywords={keywords}
        isFree={isFree}
        specializations={specializations}
        questionsCount={questionsCount}
      />
    </Link>
  );
};
