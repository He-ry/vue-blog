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
          <el-card class="hover-up transition-normal" style="height: 400px">
            <div class="block pt-30">
              <el-avatar class="author-avatar"  :size="100" :src="site.authorAvatar"></el-avatar>
            </div>
            <el-scrollbar ref="scrollbar" style="height: 210px; width: 100%">
              <!--文章统计开始 -->
              <div
                class="charts pt-20 chart-container"
                ref="charts"
                @click.prevent="triggerConfetti"
                style="height: 200px"
              ></div>
            </el-scrollbar>
          </el-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// 引入 lodash 深拷贝
const _ = require("lodash");
export default {
  data() {
    return {
      circleUrl: "",
      myChart: null,
      articleData: [],
      haveCountArticleArr: [],
    };
  },
  async mounted() {
    //获取数据
    await this.getDateCountData();
    console.log(this.getData(new Date().getFullYear(), this.articleData));
    //echarts初始化
    this.myChart = this.$echarts.init(this.$refs.charts);

    this.initCharts(this.articleData);
    // 监听窗口大小变化事件
    window.addEventListener("resize", () => {
      // 重新设置图表大小
      this.myChart.resize();
    });
    //适配移动端
    this.mobileAdapter();
  },
  computed: {
    site() {
      return this.$store.state.site.site.siteConfig || {};
    },
  },
  methods: {
    initCharts(articleData) {
      this.myChart.setOption({
        title: {
          top: 0,
          left: "center",
          text: "今天写文章了吗？",
        },
        tooltip: {
          formatter: function (params) {
            const date = params.value[0]; // 日期
            const data = params.value[1]; // 数据量
            return `${data}篇文章:&nbsp;${date}`;
          },
        },
        visualMap: {
          show: false,
          min: 0,
          max: 4, // 设置最大值为4，超过4的值都使用最后一个颜色
          categories: [0, 1, 2, 3, 4], // 设置颜色的分界
          inRange: {
            color: ["#ebedf0", "#c6e48b", "#7bc96f", "#239a3b", "#1e6823"], //指定颜色为
          },
        },
        calendar: [
          {
            left: "center", // 将日历图放置在画布中央
            range: "2023", // 显示的时间范围为整个2023年
            cellSize: [16, 16], // 每个方块的宽度和高度都为13像素
            splitLine: {
              show: false, // 不显示分割线
            },
            itemStyle: {
              width: "1.88679%", // 每个方块的宽度占据日历图容器的百分比
              color: "transparent", // 设置为透明背景颜色
              height: "15px", // 每个方块的高度为15像素
              // color: '#EEEEEE', // 方块的颜色
              borderColor: "#FFF", // 边界颜色
              borderWidth: 4, // 边界宽度
            },
            yearLabel: {
              show: false, // 不显示年份标签
            },
            monthLabel: {
              nameMap: "cn", // 月份名称使用中文
              fontWeight: "lighter", // 月份标签字体样式
              fontSize: 12, // 月份标签字体大小
            },
            dayLabel: {
              show: true, // 显示日期标签
              formatter: "{start}  1st", // 日期标签的格式化字符串
              fontWeight: "lighter", // 日期标签字体样式
              nameMap: ["日", " 一", "二", "三", "四", "五", "六"], // 星期名称映射，第一列是星期日
              fontSize: 12, // 日期标签字体大小
            },
          },
        ],
        series: {
          type: "heatmap",
          center: ["50%", "50%"],
          coordinateSystem: "calendar",
          data: articleData,
          itemStyle: {
            borderRadius: 4, // 设置方块的圆角，可以根据需要调整圆角大小
          },
        },
      });
    },
    //移动端适配
    mobileAdapter() {
      // 获取el-scrollbar组件的实例
      const scrollbar = this.$refs.scrollbar;
      // 设置滚动条的水平方向初始位置为25%（居中）
      const horizontalPercentage = 50; // 水平方向百分比位置
      const horizontalScrollWidth =
        (scrollbar.wrap.scrollWidth - scrollbar.wrap.clientWidth) / 100;
      scrollbar.wrap.scrollLeft = horizontalScrollWidth * horizontalPercentage;
    },
    //将有数据的日期和没有数据的日期合并
    getData(year, frameData) {
      const data = [];
      // 生成一个包含所有可能日期的数组
      for (let month = 1; month <= 12; month++) {
        const lastDay = new Date(year, month, 0).getDate(); // 获取每个月的最后一天
        for (let day = 1; day <= lastDay; day++) {
          const date = `${year}-${String(month).padStart(2, "0")}-${String(
            day
          ).padStart(2, "0")}`;
          data.push([date, 0]); // 默认值为零
        }
      }
      // 合并实际的帧数数据到包含所有日期的数组中
      for (const frame of frameData) {
        const date = frame[0];
        const value = frame[1];

        // 查找并更新对应日期的值
        const dataIndex = data.findIndex((item) => item[0] === date);
        if (dataIndex !== -1) {
          data[dataIndex][1] = value;
        }
      }
      return data;
    },
    //获取数据
    async getDateCountData() {
      const year = new Date().getFullYear();
      const res = await this.$API.article.getArticleCountDate(year);
      if (res.code == 200) {
        this.articleData = res.data.map((item) => {
          // 使用split方法拆分日期字符串，并获取年月日部分
          const datePart = item.createDate.split("T")[0];
          // 将处理后的日期字符串赋回到对象的createDate属性上
          item.createDate = datePart;
          return item;
        });
        const articleArr = this.articleData.map((item) => [
          item.createDate,
          item.articleCount,
        ]);
        //lodash深拷贝
        this.haveCountArticleArr = _.cloneDeep(articleArr);
        this.articleData = this.getData(year, this.haveCountArticleArr);
      } else {
        this.$message({
          message: "获取每日文章数据失败！",
          type: "error",
        });
      }
    },
  },
};
</script>

<style>
.el-scrollbar__wrap {
  overflow-x: hidden;
}
/* 默认样式，适用于PC端 */
.chart-container {
  width: 100%;
}

/* 在移动端时，修改宽度为270% */
@media (max-width: 768px) {
  .chart-container {
    width: 270%;
    /* transform: translateX(-32%) */
  }
  .el-scrollbar__wrap {
    overflow-x: scroll;
  }
}
.author-avatar {
  width: 100px;
  height: 100px;
  transform-origin: center;
  filter: blur(0); /* 初始状态为清晰效果 */
  transition: transform 0.5s ease, filter 0.5s ease; /* 添加 transform 和 filter 属性的过渡效果 */
}

.author-avatar:hover {
  transform: scale(1.2) rotate(360deg); /* 鼠标移入时放大并旋转一圈 */
  filter: blur(0); /* 悬停时立即清晰 */
}

.author-avatar:not(:hover) {
  filter: blur(10px); /* 鼠标移出时立即模糊 */
  animation: clearBlur 0.5s 0.5s forwards; /* 模糊立即生效，然后0.5秒后逐渐清晰 */
}

@keyframes clearBlur {
  to {
    filter: blur(0); /* 0.5秒后逐渐清晰 */
  }
}



</style>