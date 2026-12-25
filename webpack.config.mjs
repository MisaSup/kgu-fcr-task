import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";

export default (_env, argv) => {
  const production = argv.mode === "production";
  return {
    mode: argv.mode ?? "development",
    entry: "./src/index.tsx",
    output: {
      path: path.resolve(import.meta.dirname, "dist"),
      filename: production ? "[name].[contenthash].js" : "[name].js",
      clean: true,
    },
    devtool: production ? "source-map" : "eval-cheap-module-source-map",
    resolve: { extensions: [".tsx", ".ts", ".js"] },
    devServer: { host: "127.0.0.1", port: 3000, hot: true, static: false },
    optimization: {
      splitChunks: production ? { chunks: "all" } : false,
    },
    plugins: [
      new HtmlWebpackPlugin({ template: "./index.html" }),
      ...(production ? [new MiniCssExtractPlugin({ filename: "[name].[contenthash].css" })] : []),
    ],
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          exclude: /node_modules/,
          loader: "swc-loader",
          options: {
            jsc: {
              target: "es2022",
              parser: { syntax: "typescript", tsx: true },
              transform: { react: { runtime: "automatic" } },
            },
          },
        },
        {
          test: /\.module\.css$/,
          use: [
            production ? MiniCssExtractPlugin.loader : "style-loader",
            {
              loader: "css-loader",
              options: { modules: { namedExport: false } },
            },
          ],
        },
      ],
    },
  };
};
