import { CSSProperties } from 'vue';
import { getObjectEntries } from 'modules/core';

// breakpoint postfixes
type PostFix = '' | '-sm' | '-md' | '-lg' | '-xl' | '-xxl';

const gridDirections = ['vertical', 'horizontal'] as const;
export type GridDirection = (typeof gridDirections)[number];

const gridFlexes = [0, 1, 2, 3, 4, 5] as const;
export type GridFlex = (typeof gridFlexes)[number];

const gridGapStyleValues = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
type GridGapStyleValue = (typeof gridGapStyleValues)[number];

// halved gap values for props usage
export type GridGap = 0 | 0.5 | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5;

type GridClassesId =
  | 'Grid'
  | `Grid--${GridDirection}${PostFix}`
  | `Grid--flex-${GridFlex}${PostFix}`
  | `Grid--gap-${GridGapStyleValue}_2${PostFix}`;

export interface GridProps {
  // base props
  readonly direction?: GridDirection;
  readonly gap?: GridGap;
  readonly flex?: GridFlex;
  readonly alignItems?: CSSProperties['align-items'];

  // responsive props
  readonly smDirection?: GridDirection;
  readonly smGap?: GridGap;
  readonly smFlex?: GridFlex;
  readonly mdDirection?: GridDirection;
  readonly mdGap?: GridGap;
  readonly mdFlex?: GridFlex;
  readonly lgDirection?: GridDirection;
  readonly lgGap?: GridGap;
  readonly lgFlex?: GridFlex;
  readonly xlDirection?: GridDirection;
  readonly xlGap?: GridGap;
  readonly xlFlex?: GridFlex;
  readonly xxlDirection?: GridDirection;
  readonly xxlGap?: GridGap;
  readonly xxlFlex?: GridFlex;
}

interface BreakpointData {
  readonly postfix: PostFix;
  readonly direction: keyof GridProps;
  readonly gap: keyof GridProps;
  readonly flex: keyof GridProps;
}

const breakpointsData = {
  base: {
    postfix: '',
    direction: 'direction',
    gap: 'gap',
    flex: 'flex',
  },
  sm: {
    postfix: '-sm',
    direction: 'smDirection',
    gap: 'smGap',
    flex: 'smFlex',
  },
  md: {
    postfix: '-md',
    direction: 'mdDirection',
    gap: 'mdGap',
    flex: 'mdFlex',
  },
  lg: {
    postfix: '-lg',
    direction: 'lgDirection',
    gap: 'lgGap',
    flex: 'lgFlex',
  },
  xl: {
    postfix: '-xl',
    direction: 'xlDirection',
    gap: 'xlGap',
    flex: 'xlFlex',
  },
  xxl: {
    postfix: '-xxl',
    direction: 'xxlDirection',
    gap: 'xxlGap',
    flex: 'xxlFlex',
  },
} satisfies Record<string, BreakpointData>;

const breakpoints = getObjectEntries(breakpointsData);

type GridClasses = Partial<Record<GridClassesId, boolean>>;

export const getGridClasses = (props: GridProps): GridClasses => {
  const gridClasses: GridClasses = {
    Grid: true,
  };

  for (const [id, data] of breakpoints) {
    let direction = props[data.direction];
    let gap = props[data.gap];
    const flex = props[data.flex];

    if ('base' === id) {
      direction = direction ?? 'horizontal';
      gap = gap ?? 2;
    }

    for (const dir of gridDirections) {
      gridClasses[`Grid--${dir}${data.postfix}`] = dir === direction;
    }
    for (const i of gridGapStyleValues) {
      gridClasses[`Grid--gap-${i}_2${data.postfix}`] = gap
        ? i === 2 * gap
        : false;
    }
    for (const i of gridFlexes) {
      gridClasses[`Grid--flex-${i}${data.postfix}`] = i === flex;
    }
  }

  return gridClasses;
};
