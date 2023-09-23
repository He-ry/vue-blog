<template>
  <div class="bg-grey pb-60">
    <!--面包屑开始-->
    <div class="archive-header pt-20 wow fadeInUp animated">
      <div class="container">
          <h2 class="font-weight-900">關于</h2>
          <div class="breadcrumb">
              <a href="index.html" rel="nofollow">关于</a>
              <span rel="nofollow"></span> 作者
          </div>
          <div class="bt-1 border-color-1 mt-10 mb-40"></div>
      </div>
    </div>
    <!--面包屑结束-->
    <div class="container">
      <div class="row">
        <div class="col-md-12 wow fadeInUp animated text-center">
          <el-card class="hover-up transition-normal" style="height: 200px">
            <div class="block pt-30">
              <el-avatar :size="100" :src="site.userAvatar"></el-avatar>
            </div>
          </el-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      circleUrl: '',
    }
  },
  computed: {
    site() {
        return this.$store.state.site.site.siteConfig || {};
    }
  },
};
</script>

<style>
</style>