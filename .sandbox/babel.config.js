const projectConfig
    = require("./babel.config.project.js");

module.exports = function (api) {
    const config = projectConfig(api);
    config.presets ??= [];

    const expoPresetIndex = config.presets.findIndex((preset) => {
        return preset === "babel-preset-expo" || (Array.isArray(preset) && preset[0] === "babel-preset-expo");
    });

    if (expoPresetIndex === -1) {
        config.presets.push(["babel-preset-expo", { jsxImportSource: "nativewind" }]);
    } else if (typeof config.presets[expoPresetIndex] === "object") {
        config.presets[expoPresetIndex].jsxImportSource = "nativewind";
    } else {
        config.presets[expoPresetIndex] = ["babel-preset-expo", { jsxImportSource: "nativewind" }];
    }

    if (config.presets.findIndex((preset) => preset === "nativewind/babel") === -1) {
        config.presets.push("nativewind/babel");
    }

    if (config.presets.findIndex((preset) => preset === "@griffel") === -1) {
        config.presets.push("@griffel");
    }

    return config;
};

