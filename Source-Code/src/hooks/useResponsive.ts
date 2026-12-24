import { useWindowDimensions } from 'react-native';

export interface ResponsiveMetrics {
  width: number;
  height: number;
  isCompact: boolean;
  isPhone: boolean;
  isTablet: boolean;
  isLandscape: boolean;
  horizontalPadding: number;
  maxContentWidth: number | undefined;
  gridColumns: 1 | 2 | 3;
}

export function computeResponsiveMetrics(width: number, height: number): ResponsiveMetrics {
  const isCompact = width < 360;
  const isTablet = width >= 768;
  const isPhone = !isTablet;
  const isLandscape = width > height;

  let horizontalPadding = 16;
  if (isCompact) {
    horizontalPadding = 12;
  } else if (isTablet) {
    horizontalPadding = 24;
  }

  let gridColumns: 1 | 2 | 3 = 1;
  if (width >= 1024) {
    gridColumns = 3;
  } else if (width >= 600) {
    gridColumns = 2;
  }

  return {
    width,
    height,
    isCompact,
    isPhone,
    isTablet,
    isLandscape,
    horizontalPadding,
    maxContentWidth: isTablet ? 760 : undefined,
    gridColumns,
  };
}

export function useResponsive(): ResponsiveMetrics {
  const { width, height } = useWindowDimensions();
  return computeResponsiveMetrics(width, height);
}
