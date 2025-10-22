const path = require("path");
const exclusionList = require("metro-config/src/defaults/exclusionList");
const { withNativeWind } = require('nativewind/metro');

const projectConfig
  = require("./metro.config.project.js");

/***/

const config = {
  ...projectConfig,

  resolver: {
    ...projectConfig.resolver,

    blockList: exclusionList([
      projectConfig.resolver.blockList,
      /.*\/node_modules/,
    ]),

    extraNodeModules: new Proxy({}, {
      get: (_, name) => {
        if (name === "@SANDBOXED/package.json") {
          return path.resolve('../package.json');
        } else if (name === "@SANDBOXED/.library") {
          return path.resolve('../.library');
        } else if (name === "@SANDBOXED/presets.json") {
          return "/Users/richardstec/projects/alfons-timer-effect-plugin/effects-timer/.sandbox/presets.json";
        } else if (typeof name === "string" && /@SANDBOXED\/(?:assets|render)/.test(name)) {
          return path.resolve("./.library", name.replace("@SANDBOXED/", ''));
        } else if (typeof name === "string" && name.startsWith("@SANDBOXED")) {
          return path.resolve(name.replace("@SANDBOXED", '.'));
        }

        return projectConfig.resolver.extraNodeModules?.[name]
          ?? path.resolve("/Users/richardstec/projects/alfons-timer-effect-plugin/effects-timer/node_modules", 'node_modules', name);
      },
    }),

    resolveRequest: (context, moduleName, platform) => {
      if (context.originModulePath.includes("packages/controls/index.ts") && moduleName.includes("./Slider")) {
        return {
          filePath: path.resolve("/Users/richardstec/projects/alfons-timer-effect-plugin/effects-timer/node_modules", './packages/sandbox/controls/Slider.tsx'),
          type: 'sourceFile',
        };
      }

      return context.resolveRequest(context, moduleName, platform);
    },
  },

  // we don't need to watch plugins and packages but without letting Metro
  // to watch them, they couldn't be resolved by Metro

  watchFolders: [
    ...(projectConfig.watchFolders ?? []),
    path.resolve("/Users/richardstec/projects/alfons-timer-effect-plugin/effects-timer/node_modules", "plugins"),
    path.resolve("/Users/richardstec/projects/alfons-timer-effect-plugin/effects-timer/node_modules", "packages"),
  ],
}

module.exports = withNativeWind(config, { input: '/Users/richardstec/projects/alfons-timer-effect-plugin/effects-timer/node_modules/@alfons-app/sandbox/src/components/App.css' });
