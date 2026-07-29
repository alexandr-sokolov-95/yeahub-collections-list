import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { CollectionsListPage, CollectionPage, QuesitonPage } from './pages';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: CollectionsListPage,
      },
      { path: ':collectionId', Component: CollectionPage },
      { path: '/questions/:questionId', Component: QuesitonPage },
    ],
  },
]);
