import type { FC } from 'react';

const Navigation: FC = () => {
    return (
        <nav className="site-nav" aria-label="Основная навигация">
            <a className="site-nav__link" href="./index.html" aria-current="page">
                Главная
            </a>
            <a className="site-nav__link" href="./public/profile.html">
                Профиль
            </a>
        </nav>
    );
};

export default Navigation;
