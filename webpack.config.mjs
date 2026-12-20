import path from "node:path";
import { fileURLToPath } from "node:url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import esbuildLoader from "esbuild-loader";

const { EsbuildPlugin } = esbuildLoader;
const root = path.dirname(fileURLToPath(import.meta.url));

export default (_env, argv) => {
  const isProd = argv.mode === "production";

  return {
    mode: isProd ? "production" : "development",
    entry: "./src/index.tsx",
    output: {
      path: path.resolve(root, "dist"),
      filename: isProd ? "[name].[contenthash].js" : "[name].js",
      assetModuleFilename: "assets/[name].[contenthash][ext]",
      clean: true,
    },
    devtool: isProd ? "source-map" : "eval-cheap-module-source-map",
    resolve: {
      extensions: [".tsx", ".ts", ".jsx", ".js"],
    },
    devServer: {
      static: false,
      port: 3000,
      open: true,
      hot: true,
      historyApiFallback: true,
    },
    optimization: {
      minimize: isProd,
      minimizer: [new EsbuildPlugin({ target: "es2015", minify: true, css: true })],
      splitChunks: isProd ? {
        chunks: "all",
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: "vendors",
            priority: 10,
            reuseExistingChunk: true,
          },
        },
      } : false,
    },
    plugins: [
      new HtmlWebpackPlugin({ template: "./index.html" }),
      ...(isProd ? [new MiniCssExtractPlugin({ filename: "[name].[contenthash].css" })] : []),
    ],
    module: {
      rules: [
        {
          test: /\.module\.css$/i,
          use: [
            isProd ? MiniCssExtractPlugin.loader : "style-loader",
            {
              loader: "css-loader",
              options: {
                modules: { namedExport: false, localIdentName: "[name]__[local]__[hash:base64:5]" },
              },
            },
          ],
        },
        {
          test: /\.[jt]sx?$/,
          exclude: /node_modules/,
          loader: "esbuild-loader",
          options: { target: "es2015", jsx: "automatic" },
        },
        {
          test: /\.(png|jpe?g|gif|webp|avif|svg|woff2?|eot|ttf|otf|mp3|wav|mp4|webm)$/i,
          type: "asset/resource",
        },
      ],
    },
  };
};
