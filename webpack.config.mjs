import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import Dotenv from 'dotenv-webpack';
import CssMinimizerPlugin from 'css-minimizer-webpack-plugin';

export default {
  entry: './src/index.jsx',
  output: {
    filename: 'scripts/[name].[contenthash].js',
    path: path.resolve(process.cwd(), 'dist'),
    clean: true,
  },
  resolve: {
  extensions: ['.js', '.jsx'],
  },
  mode: process.env.NODE_ENV || 'development',
  devtool: process.env.NODE_ENV === 'production' ? false : 'source-map',
  devServer: {
    static: {
      directory: path.resolve(process.cwd(), 'dist'),
    },
    compress: true,
    port: 3100,
    hot: true,
    open: true,
    watchFiles: ['src/**/*'],
    liveReload: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html',
    }),
    new MiniCssExtractPlugin({
      filename: 'styles/[name].[contenthash].css', // Cache busting filenames
    }),
    new Dotenv(),
  ],
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader'
        }
      },
      {
        test: /\.(scss|css)$/i,
        use: [
          MiniCssExtractPlugin.loader, 
          'css-loader', 
          'postcss-loader',
          'sass-loader',
        ]
      },
      // Image assets
      {
        test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
        type: 'asset/resource', // Moves files to output directory and returns their URL
        generator: {
          filename: 'images/[hash][ext][query]', // Organize images and enable cache busting
        },
      },
      // Font assets
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'fonts/[hash][ext][query]', // Organize fonts
        },
      },
    ]
  },
  optimization: {
    minimizer: [
      '...', // Keeps default JS minimization
      new CssMinimizerPlugin(),
    ],
    splitChunks: {
      chunks: 'all', // Extracts shared modules from all chunks
    },
  },
}