const path = require('path');

module.exports = {
    entry: './src/core/client.js',
    output: {
        filename: 'client.js',
        path: path.resolve(__dirname, 'dist'),
        iife: true,
    },
    module: {
        rules: [
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
            },
        ],
    },
    resolve: {
        extensions: ['.js'],
    },
};
