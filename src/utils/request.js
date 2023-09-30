//对于axios进行二次封装
import axios from "axios"
//引入进度条
import nprogress from 'nprogress';

//引入进度条样式
import "nprogress/nprogress.css"

//当前模块中引入store
import store from '@/store'

console.log(nprogress);

//1、利用axios对象的方法create创建一个axios实例
//2、request就是axios，只不过稍微配置一下
const requests = axios.create({
  //配置对象
  //基础路径，发送请求的时候路径当中会出现api
  baseURL:"/api",
  // baseURL:"http://8.130.16.165:8989/",
  //代表请求的超时时间
  timeout:5000
});
//请求拦截器：在发请求之前请求拦截器是可以检测的到的，可以在请求发送之前做一些事情
requests.interceptors.request.use((config)=>{
  //需要携带token带给服务器
  if(store.state.user.token)
  {
    config.headers.token = store.state.user.token;
  }
  //进入条开始动
   nprogress.start()
  //config:配置对象，对象中有一个属性很重要headers请求头
  return config;
})

//响应拦截器
requests.interceptors.response.use((res)=>{
   //进入条结束
   nprogress.done();
  //服务器成功的回调函数，服务器响应数据回来之后，响应拦截器可以检测的到 
  return res.data;
},(error)=>{
  console.log(error)
  //服务器响应失败的信息
  return Promise.reject(new Error('failure'))
});

//对外暴露
export default requests;