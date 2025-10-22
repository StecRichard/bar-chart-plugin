import { type Element } from "@alfons-app/pdk";
import type { Props } from "./editor";
import { CartesianChart, Bar } from "victory-native";
import { ComponentProps } from "react";

type CartesianChartProps = ComponentProps<typeof CartesianChart>;
type BarProps = ComponentProps<typeof Bar>;

export type BarChartElementProps = Props;

const BarChartElement: Element<BarChartElementProps> = ({
  data,
  xKey = "x",
  yKeys = ["y"],
  domainPadding,
  padding,
  xAxis,
  yAxis,
  color,
  barWidth,
  barCount,
  innerPadding,
  animate,
  roundedCorners,
  labels,
}) => {
  const cartesianProps: Partial<CartesianChartProps> = {
    domainPadding,
    padding,
    xAxis,
    yAxis,
    xKey: xKey as any,
    yKeys: yKeys as any,
  };

  const barProps: Partial<BarProps> = {
    color,
    barWidth,
    barCount,
    innerPadding,
    animate,
    roundedCorners,
    labels,
  };

  return (
    <CartesianChart data={data} {...cartesianProps}>
      {({ points, chartBounds }) => (
        <Bar
          points={points[yKeys[0] as keyof typeof points]}
          chartBounds={chartBounds}
          {...barProps}
        />
      )}
    </CartesianChart>
  );
};

export default BarChartElement;
