module.exports = {
  lintOnSave: false,
  publicPath: '/',
  devServer: {
    port: 8081,
    open: true,
    historyApiFallback: true,
    proxy: {
      '/springbootj9lvk': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        pathRewrite: {
          '^/springbootj9lvk': '/springbootj9lvk'
        }
      }
    }
  }
}
