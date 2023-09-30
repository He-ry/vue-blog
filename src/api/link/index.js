import request from '@/utils/request'

//获取友链列表
export function getFriendLinkList(){
  return request({
    url:'/link/friend',
    method:'get',
  })
}

//获取评论列表
export function getCommentList(commentType,current,size){
  return request({
    url:'/comment/list',
    method:'get',
    params:{
      commentType,
      current,
      size
    }
  })
}

// {
//   "commentContent": "",
//   "commentType": 0,
//   "parentId": 0,
//   "replyId": 0,
//   "toUid": 0,
//   "typeId": 0
// }
//添加一条友链评论
export function addComment(data) {
  return request({
    url: '/comment/add',
    method: 'post',
    data: data, // 直接传递 commentDTO 对象
  });
}



// /comment/{commentId}/like
// 添加点赞评论的函数
export function likeComment(commentId) {
  return request({
    url: `/comment/${commentId}/like`, // 使用占位符来传递 commentId
    method: 'post', // 根据后端的要求选择请求方法
  });
}
