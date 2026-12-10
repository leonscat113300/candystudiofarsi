import React from 'react';

export interface StoreIconProps {
  size?: number;
  className?: string;
}

export const CafeBazaarIcon: React.FC<StoreIconProps> = ({
  size = 18,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#18B85A" />
      <path
        d="M8.5 8.5V7.5C8.5 5.84315 9.84315 4.5 11.5 4.5H12.5C14.1569 4.5 15.5 5.84315 15.5 7.5V8.5"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6.5 9.2C6.5 8.64772 6.94772 8.2 7.5 8.2H16.5C17.0523 8.2 17.5 8.64772 17.5 9.2V16.2C17.5 17.8569 16.1569 19.2 14.5 19.2H9.5C7.84315 19.2 6.5 17.8569 6.5 16.2V9.2Z"
        fill="white"
        fillOpacity="0.2"
        stroke="white"
        strokeWidth="1.6"
      />
      <path
        d="M9.5 13.7L11.3 15.5L14.8 11.8"
        stroke="white"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const MyketIcon: React.FC<StoreIconProps> = ({
  size = 18,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#0095F6" />
      <path
        d="M6.8 16.5V8.3C6.8 7.65 7.55 7.3 8.05 7.72L12 11.05L15.95 7.72C16.45 7.3 17.2 7.65 17.2 8.3V16.5"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="15.8" r="1.4" fill="#9AE6FF" />
    </svg>
  );
};
