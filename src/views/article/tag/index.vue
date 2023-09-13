<template>
  <div class="bg-grey pb-60 ">
    <!--面包屑开始-->
    <div class="archive-header pt-20 wow fadeInUp animated">
      <div class="container">
          <h2 class="font-weight-900">文章</h2>
          <div class="breadcrumb">
              <a href="index.html" rel="nofollow">文章</a>
              <span rel="nofollow"></span> 标签
          </div>
          <div class="bt-1 border-color-1 mt-30 mb-50"></div>
      </div>
    </div>
    <!--面包屑结束-->
    <div class="container ">
      <div class="col-md-12  wow fadeInUp animated">
        <el-card class="col-md-12 hover-up transition-normal">
          <div class="text-center mb-20" ><h5 class="font-weight-bold">分类标签🎖️</h5></div>
          <div class="row justify-content-center"  >
            <div class="col-md-2">  
              <el-card
              class="hover-up transition-normal d-flex align-items-center justify-content-center mt-10 mb-10"
            >
              <el-tag class="text-center" type="success">Springboot</el-tag>
            </el-card>
            </div>
              <div class="col-md-2 ">  
              <el-card
              class="hover-up transition-normal d-flex align-items-center justify-content-center mt-10 mb-10"
            >
              <el-tag class="text-center" >redis</el-tag>
            </el-card>
            </div>
              <div class="col-md-2">  
              <el-card
              class="hover-up transition-normal d-flex align-items-center justify-content-center mt-10 mb-10"
            >
              <el-tag class="text-center" type="warning">vue</el-tag>
            </el-card>
            </div>   <div class="col-md-2">  
              <el-card
              class="hover-up transition-normal d-flex align-items-center justify-content-center mt-10 mb-10"
            >
              <el-tag class="text-center"  type="danger">Mysql</el-tag>
            </el-card>
            </div>
          
          </div>
        </el-card>
      </div>
    </div>
  </div>

</template>

<script>
export default {};
</script>

<style>
</style>