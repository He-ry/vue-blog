// 引入axios（axios进行了二次封装）
import request from '@/utils/request'

// 获取文章标签列表
export function getTagList(){
  return request({
    url:'/tag/list',
    method:'get',
  })
}