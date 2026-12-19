import React from 'react';
import { useDarkMode } from '../contexts/DarkModeContext';

const LiquidBackground = () => {
  const { isDarkMode } = useDarkMode();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
    >
      {/* Base ambient canvas */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: isDarkMode
            ? 'radial-gradient(120% 90% at 15% 10%, #0a2a42 0%, #051624 45%, #041214 100%)'
            : 'radial-gradient(120% 90% at 15% 10%, #e0f4ff 0%, #f7fcff 48%, #ecfdf5 100%)',
        }}
      />

      {/* Light-blue liquid caustic */}
      <div
        className="caustic-orb-a absolute -top-36 -left-24 w-[38rem] h-[38rem] rounded-full blur-3xl opacity-75 dark:opacity-45"
        style={{
          background: isDarkMode
            ? 'radial-gradient(circle, rgba(56, 189, 248, 0.34) 0%, rgba(14, 165, 233, 0.12) 48%, transparent 72%)'
            : 'radial-gradient(circle, rgba(125, 211, 252, 0.55) 0%, rgba(186, 230, 253, 0.26) 50%, transparent 74%)',
        }}
      />

      {/* Mint / Emerald green liquid caustic */}
      <div
        className="caustic-orb-b absolute top-[28%] -right-32 w-[40rem] h-[40rem] rounded-full blur-3xl opacity-75 dark:opacity-40"
        style={{
          background: isDarkMode
            ? 'radial-gradient(circle, rgba(52, 211, 153, 0.28) 0%, rgba(16, 185, 129, 0.1) 50%, transparent 74%)'
            : 'radial-gradient(circle, rgba(110, 231, 183, 0.45) 0%, rgba(167, 243, 208, 0.24) 50%, transparent 75%)',
        }}
      />

      {/* Soft white / glacial highlight pool near lower center */}
      <div
        className="absolute -bottom-44 left-1/3 w-[44rem] h-[34rem] rounded-full blur-3xl opacity-80 dark:opacity-25"
        style={{
          background: isDarkMode
            ? 'radial-gradient(circle, rgba(14, 165, 233, 0.22) 0%, rgba(16, 185, 129, 0.12) 45%, transparent 74%)'
            : 'radial-gradient(circle, rgba(255, 255, 255, 0.92) 0%, rgba(224, 242, 254, 0.45) 48%, transparent 75%)',
        }}
      />

      {/* Subtle architectural dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.28] dark:opacity-[0.14]"
        style={{
          backgroundImage: isDarkMode
            ? 'radial-gradient(rgba(125, 211, 252, 0.35) 1px, transparent 1px)'
            : 'radial-gradient(rgba(2, 132, 199, 0.2) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
    </div>
  );
};

export default LiquidBackground;
