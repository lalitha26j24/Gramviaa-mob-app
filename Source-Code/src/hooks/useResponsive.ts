import { useWindowDimensions } from 'react-native';

export type ScreenSizeClass = 'compact' | 'phone' | 'phablet' | 'tablet' | 'wide';

export interface ResponsiveMetrics {
  width: number;
  height: number;
  sizeClass: ScreenSizeClass;
  isCompact: boolean;
  isPhone: boolean;
  isTablet: boolean;
  isLandscape: boolean;
  horizontalPadding: number;
  cardPadding: number;
  maxContentWidth: number | undefined;
  gridColumns: 1 | 2 | 3;
}

export function computeResponsiveMetrics(width: number, height: number): ResponsiveMetrics {
  const isCompact = width < 360;
  const isTablet = width >= 768;
  const isPhone = !isTablet;
  const isLandscape = width > height;

  let sizeClass: ScreenSizeClass = 'phone';
  if (width < 360) {
    sizeClass = 'compact';
  } else if (width >= 1024) {
    sizeClass = 'wide';
  } else if (width >= 768) {
    sizeClass = 'tablet';
  } else if (width >= 480) {
    sizeClass = 'phablet';
  }

  let horizontalPadding = 16;
  if (isCompact) {
    horizontalPadding = 12;
  } else if (isTablet) {
    horizontalPadding = 24;
  }

  const cardPadding = isCompact ? 12 : isTablet ? 20 : 16;

  let gridColumns: 1 | 2 | 3 = 1;
  if (width >= 1024) {
    gridColumns = 3;
  } else if (width >= 600) {
    gridColumns = 2;
  }

  return {
    width,
    height,
    sizeClass,
    isCompact,
    isPhone,
    isTablet,
    isLandscape,
    horizontalPadding,
    cardPadding,
    maxContentWidth: isTablet ? 760 : undefined,
    gridColumns,
  };
}

export function useResponsive(): ResponsiveMetrics {
  const { width, height } = useWindowDimensions();
  return computeResponsiveMetrics(width, height);
}
