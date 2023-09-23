// 引入axios（axios进行了二次封装）
import request from '@/utils/request'

//发送留言
export function sendMessage(data){
  return request({
    url:'/message/add',
    method:'post',
    data
  })
}