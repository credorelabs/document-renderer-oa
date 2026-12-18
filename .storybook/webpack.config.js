module.exports = ({ config }) => {
  // looks like storybook having trouble with emotion as for now => manually configuration webpack

  // re-apply babel configuration as available in package.json (storybook doesn't pick it)
  config.module.rules[0].use[0].loader = require.resolve("babel-loader");
  config.module.rules[0].use[0].options.presets = [
    require.resolve("@babel/preset-env", {
      targets: {
        node: "current"
      }
    }),
    require.resolve("@babel/preset-typescript"),
    require.resolve("@babel/preset-react"),
    require.resolve("@emotion/babel-preset-css-prop")
  ];

  // adding react-docgen-typescript-loader in loader to allow for props parsing and integration in storybook
  config.module.rules.push({
    test: /\.(ts|tsx)$/,
    use: [
      require.resolve("babel-loader"),
      require.resolve("react-docgen-typescript-loader")
    ]
  });

  config.resolve.extensions.push(".ts", ".tsx");

  // Configure CSS processing for Tailwind
  const cssRule = config.module.rules.find(
    rule => rule.test && rule.test.toString() === "/\\.css$/"
  );
  
  const tailwindCssRule = {
  test: /\.css$/,
  use: [
    require.resolve("style-loader"),
    {
      loader: require.resolve("css-loader"),
      options: {
        importLoaders: 1
      }
    },
    {
      loader: require.resolve("postcss-loader"),
      options: {
        implementation: require("postcss")
      }
    }
  ]
};

  if (cssRule) {
    Object.assign(cssRule, tailwindCssRule);
  } else {
    config.module.rules.push(tailwindCssRule);
  }

  return config;
};
