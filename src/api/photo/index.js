// 引入axios（axios进行了二次封装）
import request from '@/utils/request'

// 通过相册id获取照片
export function getPhotoByAlbumId(albumId){
  return request({
    url:'/photo',
    method:'get',
    params: {
      albumId: albumId
    }
  })
}

//获取留言壁纸 /message/wallpaper
export function getWallpaper(){
  return request({
    url:'/message/wallpaper',
    method:'get'
  })
}