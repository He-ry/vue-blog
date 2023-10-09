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

//获取首页文章
export function getHomeArticleList(){
  return request({
    url:'/article/list',
    method:'get',
  })
}

//获取热门文章列表
export function getHotArticleList(){
  return request({
    url:'/article/hot',
    method:'get'
  })
}

//获取每天的文章数量
export function getArticleCountDate(year){
  return request({
    url:'/article/countDate',
    method:'get',
    params:{
      year:year
    }
  })
}


//获取编辑文章信息 /admin/article/edit/{articleId}
export function getEditArticleInfo(articleId) {
  return request({
    url: `/admin/article/edit/${articleId}`,
    method: 'get',
  })
}