import request from '@/utils/request'

//获取友链列表
export function getFriendLinkList(){
  return request({
    url:'/link/friend',
    method:'get',
  })
}