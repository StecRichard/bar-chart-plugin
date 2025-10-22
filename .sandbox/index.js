
// This is workaround around Griffel (FluentUI style injector) incompatibility
// with Metro as it doesn't inject the `__style` into file where `makeStyles()`
// is used and properly replaced by its Babel plugin. If added manually by this
// way, it's sufficient.

const { __styles } = require('@griffel/react');
globalThis.__styles = __styles;

/***/

require('./index.project.js');
