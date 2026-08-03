import type { ICollectionItem } from '../../api/types/collections';
import { CollectionCard } from '../CollectionCard';
import { UIList } from '../UI';

export const CollectionsList = ({ items }: { items: ICollectionItem[] | undefined }) => {
  return (
    <UIList vertical={true}>
      {items &&
        items.map((item) => {
          const { id, title, imageSrc, keywords, isFree, specializations, questionsCount } = item;
          return (
            <li key={id}>
              <CollectionCard
                id={id}
                title={title}
                imageSrc={imageSrc}
                keywords={keywords}
                isFree={isFree}
                specializations={specializations}
                questionsCount={questionsCount}
              />
            </li>
          );
        })}
    </UIList>
  );
};
