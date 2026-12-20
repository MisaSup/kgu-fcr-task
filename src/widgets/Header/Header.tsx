import type { FC } from 'react';

const Header: FC = () => {
    return (
        <header className="site-header">
            <a className="brand" href="./index.html" aria-label="Pit Lane — на главную">
                <img
                    className="brand__logo"
                    src="http://172.30.82.99:8000/assets/logo.svg"
                    alt="Логотип Pit Lane F1 Fan Club"
                />
            </a>
            <span className="header__badge">F1 Fan Club</span>
        </header>
    );
};

export default Header;
