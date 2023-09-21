<template>
 <div class="bg-grey pb-60 ">
    <!--面包屑开始-->
    <div class="archive-header pt-20 wow fadeInUp animated">
      <div class="container">
          <h2 class="font-weight-900">标签</h2>
          <div class="breadcrumb">
              <a href="index.html" rel="nofollow">标签</a>
              <span rel="nofollow">{{tagName}}</span> 
          </div>
          <div class="bt-1 border-color-1 mt-30 mb-50"></div>
      </div>
    </div>
    <div class="container">
      <div class="loop-list loop-list-style-1">
                <div class="row">
                    <article class="col-md-4 mb-30 wow fadeInUp  animated" v-for="(item,index) in tagArticles" :key="item.id">
                        <div class="post-card-1 border-radius-10 hover-up">
                        <div class="post-thumb thumb-overlay img-hover-slide position-relative bg-image" :style="`background-image: url(${item.articleCover})`">
                            <a class="img-link" href="single.html"></a>
                            <ul class="social-share">
                                <!-- <li><a href="#"><i class="elegant-icon social_share"></i></a></li>
                                <li><a class="fb" href="#" title="Share on Facebook" target="_blank"><i class="elegant-icon social_facebook"></i></a></li>
                                <li><a class="tw" href="#" target="_blank" title="Tweet now"><i class="elegant-icon social_twitter"></i></a></li>
                                <li><a class="pt" href="#" target="_blank" title="Pin it"><i class="elegant-icon social_pinterest"></i></a></li> -->
                            </ul>
                        </div>
                            <div class="post-content p-30">
                                <div class="entry-meta meta-0 font-small mb-10">
                                    <router-link :to="{ name: 'tagDetails', params: { tagId: tag.id, tagName: tag.tagName } }" v-for="(tag,index) in item.tagVOList" :key="tag.id"><span class="post-cat text-info">{{tag.tagName}}</span></router-link>
                                </div>
                                <div class="d-flex post-card-content">
                                    <h5 class="post-title mb-20 font-weight-900">
                                        <a href="/" >{{item.articleTitle}}</a>
                                    </h5>
                                    <div class="entry-meta meta-1 float-left font-x-small text-uppercase">
                                        <span class="post-on">{{item.createTime}}</span>
                                        <span class="time-reading has-dot"><router-link :to="{name: 'categoryDetails', params:{categoryId:item.category.id, categoryName:item.category.categoryName} }">{{item.category.categoryName}}</router-link></span>
                                        <span class="post-by has-dot">{{item.articleViews}}次浏览</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>
                </div>
      </div>
      <div class="">
        <el-pagination
          align="center" 
          background
          layout="prev, pager, next"
          :total="total" 
          :current-page="current"
          :page-size="size"
          @current-change="getTagArticleList"
          :hide-on-single-page="true"
          style="width:100%">
        </el-pagination>
      </div>
    </div>
    <div class="container">
      <el-card class="col-md-8">
      <h2 id="博客介绍"><a href="#博客介绍">博客介绍</a></h2><p style="text-align: center"> <a href="https://www.ttkwsd.top"> <img src="https://foruda.gitee.com/avatar/1662735858745624876/7774198_wu_shengdong_1662735858.png" alt="阿冬的个人博客" style="border-radius: 50%;"> </a> </p> <p style="text-align: center"> 基于Springboot + Vue3 开发的前后端分离博客 </p> <p style="text-align: center"> <a target="_blank" href="https://github.com/ICAN1999/blog"> <img src="https://img.shields.io/badge/JDK-11-green"/> <img src="https://img.shields.io/badge/springboot-2.6.14-green"/> <img src="https://img.shields.io/badge/saToken-1.34.0-green"/> <img src="https://img.shields.io/badge/vue-3.x-green"/> <img src="https://img.shields.io/badge/mysql-8.0.27-green"/> <img src="https://img.shields.io/badge/mybatis--plus-3.5.2-green"/> <img src="https://img.shields.io/badge/redis-6.2.6-green"/> <img src="https://img.shields.io/badge/elasticsearch-7.17.3-green"/> <img src="https://img.shields.io/badge/rabbitmq-3.9.11-green"/> </a> </p> <h2 id="在线地址"><a href="#在线地址">在线地址</a></h2><p><strong>项目链接：</strong> <a href="https://www.ttkwsd.top">www.ttkwsd.top</a></p> <p><strong>后台链接：</strong> <a href="https://admin.ttkwsd.top">admin.ttkwsd.top</a></p> <p><strong>测试账号：</strong> <a href="mailto:&#116;&#101;&#115;&#x74;&#x40;&#113;&#x71;&#x2e;&#x63;&#x6f;&#109;">&#116;&#101;&#115;&#x74;&#x40;&#113;&#x71;&#x2e;&#x63;&#x6f;&#109;</a>，<strong>密码</strong>：123456</p> <p><strong>Github 地址：</strong> <a href="https://github.com/ttkican/Blog">https://github.com/ttkican/Blog</a></p> <p><strong>Gitee 地址：</strong> <a href="https://gitee.com/wu_shengdong/blog">https://gitee.com/wu_shengdong/blog</a></p> <p><strong>接口文档：</strong> <a href="https://www.ttkwsd.top/api/doc.html">https://www.ttkwsd.top/api/doc.html</a></p> <h2 id="本地运行"><a href="#本地运行">本地运行</a></h2><ol> <li>SQL 文件位于根目录下的<code>blog.sql</code>，将其中的数据导入到自己本地数据库中</li><li>ES 映射文件位于<code>deploy</code>文件夹下</li><li>修改后端配置文件中的数据库等连接信息，项目中使用到的关于阿里云、腾讯云功能和第三方授权登录等需要自行开通</li><li>一定要将前端<code>shoka-admin</code>和<code>shoka-blog</code>的 utils 下的 token.ts 中的<code>{ domain: domain }</code>给删除，然后再<code>npm install</code>、<code>npm run dev</code></li><li>项目启动后，使用<code>admin@qq.com</code>管理员账号登录后台，密码为<code>123456</code></li></ol> <h2 id="项目特点"><a href="#项目特点">项目特点</a></h2><ul> <li>前台界面参考 Hexo 的 Shoka 和 Butterfly 设计，页面美观，响应式布局</li><li>后台管理基于若依二次开发，含有侧边栏，历史标签，面包屑等</li><li>前后端分离，Docker Compose 一键部署</li><li>采用 RABC 权限模型，使用 Sa-Token 进行权限管理</li><li>支持动态权限修改、动态菜单和路由</li><li>说说、友链、相册、留言弹幕墙、音乐播放器</li><li>支持代码高亮、图片预览、黑夜模式、点赞、取消点赞等功能</li><li>发布评论、回复评论、表情包</li><li>发送 HTML 邮件评论回复提醒，内容详细</li><li>接入第三方登录，减少注册成本</li><li>文章搜索支持关键字高亮分词</li><li>文章编辑使用 Markdown 编辑器</li><li>含有最新评论、文章目录、文章推荐和文章置顶功能</li><li>实现日志管理、定时任务管理、在线用户和下线用户</li><li>代码支持多种搜索模式（Elasticsearch 或 MYSQL），支持多种文件上传模式（OSS、COS、本地）</li><li>采用 Restful 风格的 API，注释完善，代码遵循阿里巴巴开发规范，有利于开发者学习</li></ul> <h2 id="技术介绍"><a href="#技术介绍">技术介绍</a></h2><p><strong>前端：</strong> Vue3 + Pinia + Vue Router + TypeScript + Axios + Element Plus + Naive UI + Echarts + Swiper</p> <p><strong>后端：</strong> SpringBoot + Mysql + Redis + Quartz + Thymeleaf + Nginx + Docker + Sa-Token + Swagger2 + MyBatisPlus + ElasticSearch + RabbitMQ + Canal</p> <p><strong>其他：</strong> 接入 QQ、Gitee、Github 第三方登录</p> <h2 id="运行环境"><a href="#运行环境">运行环境</a></h2><p><strong>服务器：</strong> 腾讯云 2 核 4G CentOS7.6</p> <p><strong>对象存储：</strong> 阿里云 OSS、腾讯云 COS</p> <p><strong>最低配置：</strong> 2 核 2G 服务器（关闭 ElasticSearch）</p> <h2 id="开发环境"><a href="#开发环境">开发环境</a></h2><table> <thead> <tr> <th>开发工具</th> <th>说明</th> </tr> </thead> <tbody><tr> <td>IDEA</td> <td>Java 开发工具 IDE</td> </tr> <tr> <td>VSCode</td> <td>Vue 开发工具 IDE</td> </tr> <tr> <td>Navicat</td> <td>MySQL 远程连接工具</td> </tr> <tr> <td>Redis Desktop Manager</td> <td>Redis 远程连接工具</td> </tr> <tr> <td>Xshell</td> <td>Linux 远程连接工具</td> </tr> <tr> <td>Xftp</td> <td>Linux 文件上传工具</td> </tr> </tbody></table> <table> <thead> <tr> <th>开发环境</th> <th>版本</th> </tr> </thead> <tbody><tr> <td>OpenJDK</td> <td>11</td> </tr> <tr> <td>MySQL</td> <td>8.0.27</td> </tr> <tr> <td>Redis</td> <td>6.2.6</td> </tr> <tr> <td>Elasticsearch</td> <td>7.17.3</td> </tr> <tr> <td>RabbitMQ</td> <td>3.9.11</td> </tr> </tbody></table> <h2 id="项目截图"><a href="#项目截图">项目截图</a></h2><p><span class="figure"><img src="https://static.ttkwsd.top/article/29ebbffccbe4367b8c113f9dee9184fc.png" title="" alt="" zoom><span class="figcaption"></span></span><br><span class="figure"><img src="https://static.ttkwsd.top/article/14f21792d32ceac730dad62798ac353c.png" title="" alt="" zoom><span class="figcaption"></span></span><br><span class="figure"><img src="https://static.ttkwsd.top/article/d4efdf65ea8a393693e317cdebdb6b43.png" title="" alt="" zoom><span class="figcaption"></span></span></p> <h2 id="后续计划"><a href="#后续计划">后续计划</a></h2><ul> <li class="li-task"><input disabled="" type="checkbox"> 文章多级分类</li><li class="li-task"><input disabled="" type="checkbox"> 整合 EasyExcel 导出 Excel</li><li class="li-task"><input disabled="" type="checkbox"> 第三方登录使用 JustAuth</li><li class="li-task"><input disabled="" type="checkbox"> 博客文章导入导出</li><li class="li-task"><input disabled="" type="checkbox"> 移动端文章目录</li><li class="li-task"><input checked="" disabled="" type="checkbox"> 图片瀑布流布局</li><li class="li-task"><input disabled="" type="checkbox"> B 站追番页</li><li class="li-task"><input checked="" disabled="" type="checkbox"> B 站图床</li><li class="li-task"><input checked="" disabled="" type="checkbox"> 聊天室</li></ul> <h2 id="项目总结"><a href="#项目总结">项目总结</a></h2><p>整个项目花费了大量的心血，开发过程中参考了很多优秀的开源项目，在这里感谢大家的开源项目，收获了很多，希望我的项目能给你带来收获。</p> <p>鸣谢项目：</p> <ul> <li><a href="https://github.com/X1192176811/blog"> 风丶宇 </a></li><li><strong><a href="https://github.com/amehime/hexo-theme-shoka">hexo-theme-shoka</a></strong></li><li><a href="https://github.com/jerryc127/hexo-theme-butterfly">A Hexo Theme: Butterfly</a></li><li><a href="https://gitee.com/y_project/RuoYi-Vue">RuoYi-Vue</a></li><li><a href="https://github.com/youlaitech/vue3-element-admin">vue3-element-admin</a></li><li><a href="https://github.com/hellodigua/vue-danmaku">基于 Vue.js 的弹幕交互组件</a></li><li>...</li></ul> 
      </el-card>
    </div>
 </div>

</template>

<script>
export default {
  name:'tagDetail',
  mounted() {
    const tagId = this.$route.params.tagId;
    const tagName = this.$route.params.tagName;
    this.tagId = tagId;
    this.tagName = tagName;
    this.getTagArticleList(tagId);
  },
  data() {
    return {
        tagId:1,
        tagName:"",
        tagArticles:[],
        current: 1,
        size:6,
        total:0
    }
  },
  methods:{
    async getTagArticleList(tagId){
        console.log('tagID',tagId)
        const res = await this.$API.tag.getTagArticleList(this.current, this.size, tagId);
        if(res.code == 200)
        {
            this.tagArticles = res.data.articleConditionVOList;
        }
        else
        {
            this.$message({
                type:'error',
                message:'获取标签文章失败！'
            })
        }
    }
  }


}
</script>

<style>
 .post-thumb {
    overflow: hidden;
    position: relative;
  }

  .post-thumb img {
    transition: transform 0.3s ease;
  }

  .post-thumb:hover img {
    transform: scale(1.1); /* Adjust the scale factor as needed */
  }
</style>