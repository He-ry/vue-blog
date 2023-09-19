// 引入axios（axios进行了二次封装）
import request from '@/utils/request'

//获取文章归档列表
export function getArchiveList(current, size){
  return request({
    url:'/archives/list',
    method:'get',
    params: {
      current:current,
      size:size,
    }
  })
}