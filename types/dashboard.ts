export type TooltipPayload = ReadonlyArray<any>;

export type Coordinate = {
  x: number;
  y: number;
};

export type PieSectorData = {
  percent?: number;
  name?: string | number;
  midAngle?: number;
  middleRadius?: number;
  tooltipPosition?: Coordinate;
  value?: number;
  paddingAngle?: number;
  dataKey?: string;
  payload?: any;
  tooltipPayload?: ReadonlyArray<TooltipPayload>;
};

export type GeometrySector = {
  cx: number;
  cy: number;
  innerRadius: number;
  outerRadius: number;
  startAngle: number;
  endAngle: number;
};

export type PieLabelProps = PieSectorData &
  GeometrySector & {
    tooltipPayload?: any;
  };
