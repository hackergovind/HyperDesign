import React from 'react';

export const LogoMark: React.FC = () => (
  <>
    <img
      src="/logo-mark-dark.png"
      alt="HyperDesign"
      className="w-7 h-7 object-contain block dark:hidden"
    />
    <img
      src="/logo-mark-light.png"
      alt="HyperDesign"
      className="w-7 h-7 object-contain hidden dark:block"
    />
  </>
);
