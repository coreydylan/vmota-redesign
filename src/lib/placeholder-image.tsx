import React from 'react';

interface PlaceholderImageProps {
  width: number;
  height: number;
  text?: string;
  className?: string;
}

export const PlaceholderImage: React.FC<PlaceholderImageProps> = ({
  width,
  height,
  text = 'Image',
  className = '',
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0066CC" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#FF6B35" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      <rect width={width} height={height} fill="url(#grad1)" />

      <g>
        <rect
          x={width / 2 - 40}
          y={height / 2 - 40}
          width="80"
          height="80"
          fill="none"
          stroke="#666666"
          strokeWidth="3"
          opacity="0.3"
        />
        <circle
          cx={width / 2 - 15}
          cy={height / 2 - 15}
          r="8"
          fill="#666666"
          opacity="0.3"
        />
        <path
          d={`M ${width / 2 - 35} ${height / 2 + 10} L ${width / 2 - 10} ${height / 2 - 10} L ${width / 2 + 5} ${height / 2 + 5} L ${width / 2 + 35} ${height / 2 - 20} L ${width / 2 + 35} ${height / 2 + 35} L ${width / 2 - 35} ${height / 2 + 35} Z`}
          fill="#666666"
          opacity="0.3"
        />
      </g>

      <text
        x={width / 2}
        y={height / 2 + 70}
        fontFamily="Montserrat, sans-serif"
        fontSize="16"
        fill="#666666"
        textAnchor="middle"
      >
        {text}
      </text>
    </svg>
  );
};

export const createPlaceholderDataUrl = (width: number, height: number, text?: string): string => {
  const svg = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0066CC;stop-opacity:0.2" />
          <stop offset="100%" style="stop-color:#FF6B35;stop-opacity:0.2" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#grad1)" />
      <text x="${width / 2}" y="${height / 2}" font-family="Arial" font-size="20" fill="#666666" text-anchor="middle" dy="0.3em">
        ${text || 'Image'}
      </text>
    </svg>
  `;

  const encoded = encodeURIComponent(svg);
  return `data:image/svg+xml,${encoded}`;
};