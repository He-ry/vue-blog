<template>
  <div class="container">
    <div
      class="transition-normal hover-up wow fadeInRight animated border-radius-10"
      :style="`background-position: center;background-image: url(${backImgUrl}) `"
    >
      <vue-danmaku
        v-model="danmus"
        loop
        isSuspend
        style="height: 650px; width: 100%"
      ></vue-danmaku>
    </div>
  </div>
</template>

<script>
import vueDanmaku from "vue-danmaku";
export default {
  components: {
    vueDanmaku,
  },
  data() {
    return {
      danmus: [
        "danmu1",
        "danmu2",
        "danmu3",
        "...",
        "danmu1",
        "danmu2",
        "danmu3",
        "...",
      ],
      backImgUrl:
        "http://s05u67537.hn-bkt.clouddn.com/vue-blog/08/30/1693327032742.jpg",
    };
  },
};
</script>