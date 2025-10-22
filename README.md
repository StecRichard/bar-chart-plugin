# Alfons Bar Chart Element Plugin

A plugin for the Alfons framework that renders bar charts using the [`victory-native`](https://nearform.com/open-source/victory-native/docs/cartesian/bar/) library.

---

## Installation

Using bun:

```bash
bun install @richard.stec/bar-chart-plugin
```
---
## Usage

```typescript jsx
import BarChartPlugin from "@richard.stec/bar-chart-plugin";
```
---

## Overview

This element provides an integration layer between Alfons and Victory Native, allowing developers to include fully featured, animated bar charts inside Alfons projects.

The plugin serves as a thin wrapper around Victory’s `CartesianChart` and `Bar` components. All supported properties are passed directly through to those components.

---

## Properties

This element supports all properties available in Victory Native’s chart and bar components.

For a complete list of options and examples, refer to the official documentation:

[Victory Native – Bar Chart Documentation](https://nearform.com/open-source/victory-native/docs/cartesian/bar/)
