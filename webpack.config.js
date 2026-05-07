const path = require("path")

module.exports = {
  entry: "./app/Main.js",
  output: {
    publicPath: '/', // <--- Ensure this is a forward slash
    path: path.resolve(__dirname, 'app'),
    filename: 'bundled.js'
},
  mode: "development",
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /(node_modules)/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-react", ["@babel/preset-env", { targets: { node: "12" } }]]
          }
        }
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"]
      }
    ]
  },
  devtool: "source-map",
  devServer: {
   static: {
    directory: path.join(__dirname, 'public'),
  },
  historyApiFallback: true, // This helps with routing/refreshing issues
  port: 1002,
  },
   

}
