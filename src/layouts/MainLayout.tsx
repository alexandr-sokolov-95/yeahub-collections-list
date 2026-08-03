import style from './MainLayout.module.scss';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components';
import { UIContainer } from '../components/UI';

export const MainLayout: React.FC = () => {
  return (
    <>
      <Navbar />
      <UIContainer className={style.main}>
        <Outlet />
      </UIContainer>
    </>
  );
};
