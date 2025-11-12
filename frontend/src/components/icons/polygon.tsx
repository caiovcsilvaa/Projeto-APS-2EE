import { SVGProps } from 'react';

export const PolygonIcon = ({ color = '#99C6FF', ...rest }: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="18"
      height="15"
      viewBox="0 0 18 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path d="M8.95389 14.438L0.727901 0.190209L17.1799 0.19021L8.95389 14.438Z" fill={color} />
    </svg>
  );
};
