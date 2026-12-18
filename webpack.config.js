const HTMLWebpackPlugin = require('html-webpack-plugin');
const path = require('path');

module.exports = {
    mode: 'production',
    plugins: [
        new HTMLWebpackPlugin({
            template: 'src/index.html'
        })
    ],
    externals: {
        lodash: '_',
    }
}