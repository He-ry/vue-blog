// 引入axios（axios进行了二次封装）
import request from '@/utils/request'

//网站配置 url：/admin/site method：get
export function getPhotoByAlbumId(albumId){
  return request({
    url:'/photo',
    method:'get',
    params: {
      albumId: albumId
    }
  })
}