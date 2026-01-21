import React from "react";

type LogoProps = {
  size?: number; // container size
};

const Logo = ({ size = 40 }: LogoProps) => {
  return (
    <div
      className="rounded-lg bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        className="text-white"
        width={size * 0.6}
        height={size * 0.6}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0 0v24h24V0H0zm19.2 19.2H4.8V4.8h14.4v14.4z" />
        <path d="M8.4 8.4h3v7.2h-3zM12.6 8.4h3v7.2h-1.5v-5.7h-1.5z" />
      </svg>
    </div>
  );
};

export default Logo;
