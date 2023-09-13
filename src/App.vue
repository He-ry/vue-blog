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
import {startSakura} from '@/utils/fullPageSakura'
export default {
  name: 'App',
  mounted() {
    //樱花特效
    startSakura();
  },
  components: {
    Header,
    Footer,
  },
}
</script>

<style>

</style>
