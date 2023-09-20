// 引入axios（axios进行了二次封装）
import request from '@/utils/request'

//通过tag_id获取文章列表
export function getTagArticleList(current, size, tagId){
  return request({
    url:'/tag/article/list',
    method:'get',
    params:{
      current,
      size,
      tagId
    }
  })
}
// 获取标签列表
export function getTagList(){
  return request({
    url:'/tag/list',
    method:'get',
  })
}