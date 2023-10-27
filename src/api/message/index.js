// 引入axios（axios进行了二次封装）
import request from '@/utils/request'


//获取留言列表
export function getMessgelist(){
  return request({
    url:'/message/list',
    method:'get',
  })
}


//发送留言
export function sendMessage(data){
  return request({
    url:'/message/add',
    method:'post',
    data
  })
}

