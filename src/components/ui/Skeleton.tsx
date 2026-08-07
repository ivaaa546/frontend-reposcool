import React from 'react';

interface SkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  style?: React.CSSProperties;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '20px',
  borderRadius = 'var(--radius-sm)',
  style,
}) => {
  return (
    <div
      className="animate-pulse-glow"
      style={{
        width,
        height,
        borderRadius,
        background: 'rgba(255, 255, 255, 0.08)',
        ...style,
      }}
    />
  );
};
