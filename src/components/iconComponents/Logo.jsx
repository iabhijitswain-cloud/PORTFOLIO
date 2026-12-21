import React from "react";

const Logo = ({
  size = 120,
  textColor = "#0D0D0D",
  iconColor = "#8B5CF6",
  className = "",
  ...props
}) => {
  return (
    <svg
      width={size}
      height={(size * 51) / 192}
      viewBox="0 0 192 51"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Icon */}
      <path
        d="M28.4164 7.2061V51L19.3008 43.7939V0L28.4164 7.2061Z"
        fill={iconColor}
      />
      <path
        d="M19.3009 0V14.7931L3.81738 25.7717L0 21.075L19.3009 0Z"
        fill="url(#paint0_linear_327_331)"
      />
      <path
        d="M8.49604 22.4529L3.81738 25.7717L0 21.075L8.49604 11.7992V22.4529Z"
        fill="url(#paint1_linear_327_331)"
      />
      <path
        d="M16.9921 41.9763L0 28.4771V28.4743V21.075L3.81738 25.7717L16.9921 41.9763Z"
        fill={iconColor}
      />
      <path
        d="M41.3912 38.3354L28.4165 51V39.0636L38.3823 33.888L41.3912 38.3354Z"
        fill="url(#paint2_linear_327_331)"
      />
      <path
        d="M33.6284 36.3582L38.3821 33.888L41.391 38.3354L34.3008 45.2587L33.6284 36.3582Z"
        fill="url(#paint3_linear_327_331)"
      />
      <path
        d="M41.3909 32.3252V38.3354L38.382 33.888L31.2251 23.3127L41.3909 32.3252Z"
        fill={iconColor}
      />

      {/* ABHIJIT text */}
      <text
        x="52"
        y="34"
        fill={textColor}
        style={{
          fontFamily: '"Euclid Circular B", sans-serif',
          fontWeight: 700,
          fontSize: "22px",
          letterSpacing: "0.06em",
        }}
      >
        ABHIJIT
      </text>

      {/* Gradients */}
      <defs>
        <linearGradient
          id="paint0_linear_327_331"
          x1="-3.82016"
          y1="12.8858"
          x2="40.3659"
          y2="12.8858"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#8B5CF6" />
          <stop offset="0.23" stopColor="#8B5CF6" />
          <stop offset="0.27" stopColor="#8B5CF6" />
          <stop offset="0.36" stopColor="#7C3AED" />
          <stop offset="0.41" stopColor="#6D28D9" />
          <stop offset="0.46" stopColor="#5B21B6" />
          <stop offset="0.49" stopColor="#4C1D95" />
          <stop offset="0.53" stopColor="#3B0764" />
          <stop offset="0.56" stopColor="#2E1065" />
          <stop offset="0.58" stopColor="#1E1B4B" />
          <stop offset="0.59" stopColor="#120E2E" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_327_331"
          x1="0.644566"
          y1="24.3489"
          x2="12.986"
          y2="13.1776"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#120E2E" />
          <stop offset="0.02" stopColor="#1E1B4B" />
          <stop offset="0.06" stopColor="#2E1065" />
          <stop offset="0.11" stopColor="#3B0764" />
          <stop offset="0.16" stopColor="#4C1D95" />
          <stop offset="0.21" stopColor="#5B21B6" />
          <stop offset="0.29" stopColor="#6D28D9" />
          <stop offset="0.39" stopColor="#7C3AED" />
          <stop offset="0.67" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient
          id="paint2_linear_327_331"
          x1="25.2826"
          y1="42.444"
          x2="48.7009"
          y2="42.444"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#120E2E" />
          <stop offset="0.03" stopColor="#1E1B4B" />
          <stop offset="0.09" stopColor="#2E1065" />
          <stop offset="0.14" stopColor="#3B0764" />
          <stop offset="0.2" stopColor="#4C1D95" />
          <stop offset="0.26" stopColor="#5B21B6" />
          <stop offset="0.34" stopColor="#6D28D9" />
          <stop offset="0.44" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient
          id="paint3_linear_327_331"
          x1="41.4716"
          y1="35.8764"
          x2="29.2754"
          y2="43.7577"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#120E2E" />
          <stop offset="0.02" stopColor="#1E1B4B" />
          <stop offset="0.05" stopColor="#2E1065" />
          <stop offset="0.08" stopColor="#3B0764" />
          <stop offset="0.12" stopColor="#4C1D95" />
          <stop offset="0.17" stopColor="#5B21B6" />
          <stop offset="0.22" stopColor="#6D28D9" />
          <stop offset="0.3" stopColor="#7C3AED" />
          <stop offset="0.52" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default Logo;
