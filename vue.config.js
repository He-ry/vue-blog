const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  /////////////////////////////打包配置//////////////////////////////////////
  // publicPath:"./",
  transpileDependencies: true,
  //关闭生产环境的sourcemap
  productionSourceMap:false,
  lintOnSave: false,
  configureWebpack: { externals: 'hls.js' }, // 在这配置webpack的externals这个字段
  devServer:{
    proxy: {
      // 代理所有以/api开头的请求
      '/api': {
        target: 'http://localhost:8989/', // 代理目标的地址，即要请求的真实后端接口地址
        changeOrigin: true, // 开启跨域
        pathRewrite: {
          '^/api': '', // 重写路径，将/api替换为空字符串，实际请求的URL将不包含/api
        },
      },
    },
  },

})
