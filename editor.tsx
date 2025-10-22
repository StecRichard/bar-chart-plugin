import { type PluginDefinition, createSchemaBuilder } from "@alfons-app/pdk";
import { name } from "./package.json";
import type Zod from "zod";
import { DataBarVerticalAddRegular } from "@fluentui/react-icons";

const $ = createSchemaBuilder(name);

const Definition = {
  Icon: () => <DataBarVerticalAddRegular />,
  shouldAllowChild: () => () => false,
  schema: $.object({
    data: $.array(
      $.object({
        x: $.string().or($.number()).setupInspector({
          control: "Text",
          category: "data",
          label: "x",
          sourcing: "static",
        }),
        y: $.number().setupInspector({
          control: "Numeric",
          category: "data",
          label: "y",
          sourcing: "static",
        }),
      }),
    )
      .min(1)
      .setupInspector({
        control: "Data",
        category: "data",
        label: "data",
        sourcing: "static",
      }),
    xKey: $.string().default("x").setupInspector({
      control: "Text",
      category: "mapping",
      label: "xKey",
      sourcing: "static",
    }),
    yKeys: $.array($.string()).default(["y"]).setupInspector({
      control: "Text[]",
      category: "mapping",
      label: "yKeys",
      sourcing: "static",
    }),
    color: $.string().setupInspector({
      control: "ColorPicker",
      category: "color",
      tab: "PaintBrushFilled",
      label: "barColor",
      sourcing: "static",
    }),
    domainPadding: $.number().optional().setupInspector({
      control: "Slider",
      min: 0,
      max: 80,
      category: "visual",
      tab: "PaintBrushFilled",
      label: "domainPadding",
      sourcing: "static",
    }),
    padding: $.number()
      .or(
        $.object({
          left: $.number().optional(),
          right: $.number().optional(),
          top: $.number().optional(),
          bottom: $.number().optional(),
        }),
      )
      .optional()
      .setupInspector({
        control: "Data",
        category: "visual",
        tab: "PaintBrushFilled",
        label: "chartPadding",
        sourcing: "static",
      }),
    barWidth: $.number().optional().setupInspector({
      control: "Slider",
      min: 1,
      max: 40,
      category: "visual",
      tab: "PaintBrushFilled",
      label: "barWidth",
      sourcing: "static",
    }),
    barCount: $.number().optional().setupInspector({
      control: "Numeric",
      category: "visual",
      tab: "PaintBrushFilled",
      label: "barCount",
      sourcing: "static",
    }),
    innerPadding: $.number().optional().setupInspector({
      control: "Slider",
      min: 0,
      max: 40,
      category: "visual",
      tab: "PaintBrushFilled",
      label: "innerPadding",
      sourcing: "static",
    }),
    animate: $.unknown().optional().setupInspector({
      control: "Data",
      category: "visual",
      tab: "PaintBrushFilled",
      label: "animate",
      sourcing: "static",
    }),
    roundedCorners: $.object({
      topLeft: $.number().optional(),
      topRight: $.number().optional(),
      bottomRight: $.number().optional(),
      bottomLeft: $.number().optional(),
    })
      .optional()
      .setupInspector({
        control: "Data",
        category: "visual",
        tab: "PaintBrushFilled",
        label: "roundedCorners",
        sourcing: "static",
      }),
    labels: $.unknown().optional().setupInspector({
      control: "Data",
      category: "visual",
      tab: "PaintBrushFilled",
      label: "labels",
      sourcing: "static",
    }),
    xAxis: $.unknown().optional().setupInspector({
      control: "Data",
      category: "axes",
      label: "xAxis",
      sourcing: "static",
    }),
    yAxis: $.unknown().optional().setupInspector({
      control: "Data",
      category: "axes",
      label: "yAxis",
      sourcing: "static",
    }),
  }),
} satisfies PluginDefinition;

export default Definition;

export type Props = Zod.infer<typeof Definition.schema>;
