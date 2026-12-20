import HtmlWebpackPlugin from 'html-webpack-plugin'
export default {entry:'./src/index.tsx',output:{clean:true},resolve:{extensions:['.tsx','.ts','.js']},module:{rules:[{test:/\.tsx?$/,exclude:/node_modules/,use:'ts-loader'},{test:/\.css$/,use:['style-loader',{loader:'css-loader',options:{modules:{namedExport:false}}}]}]},plugins:[new HtmlWebpackPlugin({template:'./index.html'})]}
