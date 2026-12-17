
import path from "node:path";
import { fileURLToPath } from "node:url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import esbuildLoader from "esbuild-loader";

const { EsbuildPlugin } = esbuildLoader;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default (env, argv) => {
  const isProd = argv.mode === "production";

  return {
    entry: "./src/index.tsx",
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: isProd ? "[name].[contenthash].js" : "[name].js",
      clean: true,
    },
    resolve: {
      extensions: [".tsx", ".ts", ".jsx", ".js"],
    },
    devtool: isProd ? "source-map" : "eval-cheap-module-source-map",
    optimization: {
      minimize: isProd,
      minimizer: [
        new EsbuildPlugin({
          target: "es2015",
          minify: true,
          css: true,
        }),
      ],
      splitChunks: isProd ? { chunks: "all" } : false,
    },
    devServer: {
      static: "./public",
      port: 3000,
      open: true,
      hot: true,
      historyApiFallback: true,
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: "./index.html",
      }),
      ...(isProd
        ? [
            new MiniCssExtractPlugin({
              filename: "[name].[contenthash].css",
            }),
          ]
        : []),
    ],
    module: {
      rules: [
        {
          test: /\.css$/i,
          use: [
            isProd ? MiniCssExtractPlugin.loader : "style-loader",
            {
              loader: "css-loader",
              options: {
                esModule: true,
                modules: {
                  auto: /\.module\.css$/i,
                  namedExport: false,
                  exportLocalsConvention: "as-is",
                },
              },
            },
          ],
        },
        {
          test: /\.[jt]sx?$/i,
          loader: "esbuild-loader",
          options: {
            target: "es2015",
            loader: "tsx",
          },
        },
      ],
    },
  };
};
