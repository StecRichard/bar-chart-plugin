import type { TestProps } from "@alfons-app/pdk";
import { render } from "@testing-library/react";
import BarChartElement from "./index";
import definition from "./editor";

jest.mock("victory-native", () => {
  const React = require("react");
  return {
    Bar: () => <div data-testid="Bar" />,
    CartesianChart: ({ children, data }: any) => (
      <div data-testid="CartesianChart">
        {typeof children === "function"
          ? children({
              chartBounds: { bottom: 100, left: 0, right: 100, top: 0 },
              points: { y: data?.map((d: any) => ({ x: d.x, y: d.y })) },
            })
          : children}
      </div>
    ),
  };
});

const getMockTestProps = (testID: string = "test") => ({
  ["data-testid"]: testID,
  testID,
});

describe("elements-barchart", () => {
  it("should parse schema and render chart", () => {
    const props = definition.schema.parse({
      ...getMockTestProps(),
      data: [
        { x: "Jan", y: 10 },
        { x: "Feb", y: 20 },
      ],
    });

    const { getByTestId } = render(<BarChartElement {...props} />);

    expect(getByTestId("CartesianChart")).toBeTruthy();
    expect(getByTestId("Bar")).toBeTruthy();
  });

  it("should handle optional visual props", () => {
    const props = definition.schema.parse({
      ...getMockTestProps("visual"),
      barWidth: 12,
      color: "#ff0000",
      data: [
        { x: "A", y: 5 },
        { x: "B", y: 15 },
      ],
      domainPadding: 30,
    });

    const { getByTestId } = render(<BarChartElement {...props} />);
    expect(getByTestId("CartesianChart")).toBeTruthy();
  });
});
