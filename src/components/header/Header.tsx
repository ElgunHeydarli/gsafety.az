import React from 'react';
import Left from './uitils/Left';
import Language from './uitils/Language';

type Props = {
  classHeader?: boolean;
};

const Header: React.FC<Props> = ({ classHeader = false }) => {
  return (
    <header className={classHeader ? 'header-wrapper-positioning' : 'header-wrapper'}>
      <div className="header">
        <Left />
        <Language />
      </div>
    </header>
  );
};

export default Header;
