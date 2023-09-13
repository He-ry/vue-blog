<template>
<div class="bg-grey pb-40 ">
      <!--面包屑开始-->
    <div class="archive-header pt-10 wow fadeInUp animated">
      <div class="container">
          <h2 class="font-weight-900">归档</h2>
          <div class="breadcrumb">
              <a href="index.html" rel="nofollow">文章</a>
              <span rel="nofollow"></span> 归档
          </div>
          <div class="bt-1 border-color-1 mt-10 mb-20"></div>
      </div>
    </div>
    <!--面包屑结束-->
    <div class="container wow fadeInUp animated">
    <el-card class="col-md-12  hover-up transition-normal d-flex justify-content-center">
      <el-timeline>
      <el-timeline-item icon="el-icon-more"  type='primary' size="large">
      <h4>文章总览-100</h4>
    </el-timeline-item>
        <el-timeline-item color="#0bbd87" v-for="(item,index) in data" :key="index" timestamp="2018/4/12" placement="top" >
        <el-card class="hover-up-2 transition-normal" style="width:100%">
           <div class="d-flex  " @click="detail">
            <div
              class="post-thumb  d-flex mr-10 border-radius-5 img-hover-scale overflow-hidden"
            >
               <el-image
                style="width: 100px; height: 100px"
                fit="cover"
                :src="item.imgUrl"
               ></el-image>
            </div>
            <div class="post-content media-body pt-30" style="width: 100%">
              <h6
                class="post-title mb-15 text-limit-2-row font-medium"
                style="width: 100%"
              >
                <a style="width: 100%" href="single.html"
                  >测试集测测测测测试测测测测测测测测</a
                >
              </h6>
              <div
                class="entry-meta meta-1 float-left font-x-small text-uppercase"
              >
                <span class="post-on">27 Jan</span>
                <span class="post-by has-dot">13k views</span>
              </div>
            </div>
          </div>
        </el-card>
        </el-timeline-item>
      </el-timeline>
      <el-pagination
  background
  layout="prev, pager, next"
  :pager-count="buttomNum"
  :total="90" style="width:100%">
</el-pagination>
    </el-card>
    
  </div>
</div>
  
</template>

<script>
export default {
  data() {
    return {
      buttomNum: 5,
      data:[
        {imgUrl:'http://s05u67537.hn-bkt.clouddn.com/vue-blog/08/30/_20230830223646.jpg',},
        {imgUrl:'http://s05u67537.hn-bkt.clouddn.com/vue-blog/08/30/_20230830223649.jpg',},
        {imgUrl:'http://s05u67537.hn-bkt.clouddn.com/vue-blog/08/30/ikun1.jpg',},
      ]
    }
  },
  methods:{
    detail(){
      this.$message({
        message: '开发中.',
        type: 'warning'
      });
    },
  }
};
</script>

<style>
</style>