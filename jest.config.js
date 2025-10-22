module.exports = {
  testEnvironment: "jsdom",
  transformIgnorePatterns: [
    "node_modules/(?!(victory-native|react-native-svg|react-clone-referenced-element)/)",
  ],
  moduleNameMapper: {
    "^react-native$": "react-native-web",
  },
};
