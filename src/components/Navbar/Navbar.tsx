import { useState } from 'react';
import { useBreakpoints } from '../../hooks/useBreakpoints';
import { UILink, UIContainer } from '../UI';
import style from './Navbar.module.scss';
import clsx from 'clsx';
import navLogo from '../../assets/nav-logo.svg';

export const Navbar = () => {
  const { isDesktop } = useBreakpoints();
  const [menuOpen, setMenuOpen] = useState(false);

  const isMenuVisible = isDesktop || menuOpen;

  const burgerStyle = clsx(style.burger, isMenuVisible && style.open);

  const handleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <nav className={style.navbar}>
      <UIContainer className={style.container}>
        <img src={navLogo} alt="Logo" className={style.logo} />
        {isMenuVisible && (
          <ul className={style.menu}>
            <li>
              <UILink variant="text" size="large">
                База вопросов
              </UILink>
            </li>
            <li>
              <UILink variant="text" size="large">
                Тренажёр
              </UILink>
            </li>
            <li>
              <UILink variant="text" size="large">
                Материалы
              </UILink>
            </li>
            <li>
              <UILink variant="text" size="large">
                Навыки (hh)
              </UILink>
            </li>
            <li className={style.authorization}>
              <UILink>Войти</UILink>
              <UILink variant="primary">Регистрация</UILink>
            </li>
          </ul>
        )}
        {!isDesktop && (
          <button type="button" className={burgerStyle} onClick={handleMenu}>
            <span className={style.line}></span>
            <span className={style.line}></span>
            <span className={style.line}></span>
          </button>
        )}
      </UIContainer>
    </nav>
  );
};
