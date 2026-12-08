const mobileConfig = require('./apps/mobile/app.json').expo;

function resolveMobileAsset(assetPath) {
  return assetPath && assetPath.startsWith('./')
    ? `./apps/mobile/${assetPath.slice(2)}`
    : assetPath;
}

function resolvePlugins(plugins) {
  return plugins.map((plugin) => {
    const [name, options] = Array.isArray(plugin) ? plugin : [plugin, {}];

    return name === 'expo-router'
      ? ['expo-router', { ...options, root: 'apps/mobile/app' }]
      : plugin;
  });
}

module.exports = ({ config }) => ({
  ...config,
  ...mobileConfig,
  plugins: resolvePlugins(mobileConfig.plugins),
  icon: resolveMobileAsset(mobileConfig.icon),
  android: {
    ...mobileConfig.android,
    adaptiveIcon: {
      ...mobileConfig.android.adaptiveIcon,
      foregroundImage: resolveMobileAsset(
        mobileConfig.android.adaptiveIcon.foregroundImage,
      ),
    },
  },
  web: {
    ...mobileConfig.web,
    favicon: resolveMobileAsset(mobileConfig.web.favicon),
  },
});
