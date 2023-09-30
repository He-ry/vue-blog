<template>
  <div id="app">
    <!-- <meting-js server="tencent" type="playlist" id="9008043545" fixed="true" autoplay="true" loop="all" order="list"
      preload="auto" list-folded="true" list-max-height="500px" lrc-type="1">
    </meting-js> -->
    <Header></Header>
   <router-view></router-view>
    <Footer></Footer>
  </div>
</template>
<script>``
import Header from './components/Header'
import Footer from './components/Footer'
// import {startSakura} from '@/utils/fullPageSakura'
export default {
  name: 'App',
  mounted() {
    //获取网站配置信息
    // this.getSiteConfig();
    //樱花特效
    // startSakura();
  },
  components: {
    Header,
    Footer,
  },
  methods:{
    async getSiteConfig(){
      try {
        //获取网站配置信息，
        await this.$store.dispatch('site/getSite');
        const configString = JSON.stringify(this.$store.state.site.site.carouselList);
        // 将 JSON 字符串存储在 sessionStorage 中
        sessionStorage.setItem('carouselList', configString);
      } catch (error) {
        this.$message({
          type:'error',
          message:'获取网站配置信息失败'
        })
      }
    }
  }
}
</script>

<style>

</style>
