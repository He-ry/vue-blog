<template>
  <div>
    <!-- Footer Start-->
    <footer class="pt-50 pb-20 border-bottom-color  wow fadeInUp animated"  data-wow-delay="0.3s">
        <div class="container">
            <div class="row">
                <div class="col-lg-3 col-md-6">
                    <div class="sidebar-widget mb-30">
                        <div class="widget-header-2 position-relative mb-30">
                            <h5 class="mt-5 mb-30">关于</h5>
                        </div>
                        <div class="textwidget">
                            <p>
                                {{site.aboutMe}}
                            </p>
                            <p><strong class="color-black">地址</strong>
                            <br>
                                河南省平顶山市<br>
                                中国</p>
                            <p><strong class="color-black">联系我</strong><br>
                                <ul class="header-social-network d-inline-block list-inline color-white mb-20">
                                    <li class="list-inline-item" @click="weixinCode"><svg t="1693621639397" class="icon" viewBox="0 0 1049 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3472" width="20" height="20"><path d="M524.979332 0C234.676191 0 0 234.676191 0 524.979332c0 232.068678 150.366597 428.501342 358.967656 498.035028 26.075132 5.215026 35.636014-11.299224 35.636014-25.205961 0-12.168395-0.869171-53.888607-0.869171-97.347161-146.020741 31.290159-176.441729-62.580318-176.441729-62.580318-23.467619-60.841976-58.234462-76.487055-58.234463-76.487055-47.804409-32.15933 3.476684-32.15933 3.476685-32.15933 53.019436 3.476684 80.83291 53.888607 80.83291 53.888607 46.935238 79.963739 122.553122 57.365291 152.97411 43.458554 4.345855-33.897672 18.252593-57.365291 33.028501-70.402857-116.468925-12.168395-239.022047-57.365291-239.022047-259.012982 0-57.365291 20.860106-104.300529 53.888607-140.805715-5.215026-13.037566-23.467619-66.926173 5.215027-139.067372 0 0 44.327725-13.906737 144.282399 53.888607 41.720212-11.299224 86.917108-17.383422 131.244833-17.383422s89.524621 6.084198 131.244833 17.383422C756.178839 203.386032 800.506564 217.29277 800.506564 217.29277c28.682646 72.1412 10.430053 126.029806 5.215026 139.067372 33.897672 36.505185 53.888607 83.440424 53.888607 140.805715 0 201.64769-122.553122 245.975415-239.891218 259.012982 19.121764 16.514251 35.636014 47.804409 35.636015 97.347161 0 70.402857-0.869171 126.898978-0.869172 144.282399 0 13.906737 9.560882 30.420988 35.636015 25.205961 208.601059-69.533686 358.967656-265.96635 358.967655-498.035028C1049.958663 234.676191 814.413301 0 524.979332 0z" fill="#191717" p-id="3473"></path><path d="M199.040177 753.571326c-0.869171 2.607513-5.215026 3.476684-8.691711 1.738342s-6.084198-5.215026-4.345855-7.82254c0.869171-2.607513 5.215026-3.476684 8.691711-1.738342s5.215026 5.215026 4.345855 7.82254z m-6.953369-4.345856M219.900283 777.038945c-2.607513 2.607513-7.82254 0.869171-10.430053-2.607514-3.476684-3.476684-4.345855-8.691711-1.738342-11.299224 2.607513-2.607513 6.953369-0.869171 10.430053 2.607514 3.476684 4.345855 4.345855 9.560882 1.738342 11.299224z m-5.215026-5.215027M240.760389 807.459932c-3.476684 2.607513-8.691711 0-11.299224-4.345855-3.476684-4.345855-3.476684-10.430053 0-12.168395 3.476684-2.607513 8.691711 0 11.299224 4.345855 3.476684 4.345855 3.476684 9.560882 0 12.168395z m0 0M269.443034 837.011749c-2.607513 3.476684-8.691711 2.607513-13.906737-1.738342-4.345855-4.345855-6.084198-10.430053-2.607513-13.037566 2.607513-3.476684 8.691711-2.607513 13.906737 1.738342 4.345855 3.476684 5.215026 9.560882 2.607513 13.037566z m0 0M308.555733 853.526c-0.869171 4.345855-6.953369 6.084198-13.037566 4.345855-6.084198-1.738342-9.560882-6.953369-8.691711-10.430053 0.869171-4.345855 6.953369-6.084198 13.037566-4.345855 6.084198 1.738342 9.560882 6.084198 8.691711 10.430053z m0 0M351.145116 857.002684c0 4.345855-5.215026 7.82254-11.299224 7.82254-6.084198 0-11.299224-3.476684-11.299224-7.82254s5.215026-7.82254 11.299224-7.82254c6.084198 0 11.299224 3.476684 11.299224 7.82254z m0 0M391.126986 850.049315c0.869171 4.345855-3.476684 8.691711-9.560882 9.560882-6.084198 0.869171-11.299224-1.738342-12.168395-6.084197-0.869171-4.345855 3.476684-8.691711 9.560881-9.560882 6.084198-0.869171 11.299224 1.738342 12.168396 6.084197z m0 0" fill="#191717" p-id="3474"></path></svg></li>
                                    <li class="list-inline-item"><svg t="1693621678738" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4490" width="20" height="20"><path d="M512 1024C229.222 1024 0 794.778 0 512S229.222 0 512 0s512 229.222 512 512-229.222 512-512 512z m259.149-568.883h-290.74a25.293 25.293 0 0 0-25.292 25.293l-0.026 63.206c0 13.952 11.315 25.293 25.267 25.293h177.024c13.978 0 25.293 11.315 25.293 25.267v12.646a75.853 75.853 0 0 1-75.853 75.853h-240.23a25.293 25.293 0 0 1-25.267-25.293V417.203a75.853 75.853 0 0 1 75.827-75.853h353.946a25.293 25.293 0 0 0 25.267-25.292l0.077-63.207a25.293 25.293 0 0 0-25.268-25.293H417.152a189.62 189.62 0 0 0-189.62 189.645V771.15c0 13.977 11.316 25.293 25.294 25.293h372.94a170.65 170.65 0 0 0 170.65-170.65V480.384a25.293 25.293 0 0 0-25.293-25.267z" fill="#C71D23" p-id="4491"></path></svg></li>
                                    <li class="list-inline-item"><svg t="1693621769871" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5838" width="20" height="20"><path d="M0 512c0 282.77 229.23 512 512 512s512-229.23 512-512S794.77 0 512 0 0 229.23 0 512z" fill="#2BA246" p-id="5839"></path><path d="M636.826 400.742c7.889 0.06 15.768 0.556 23.603 1.485C639.283 303.616 533.914 230.4 413.594 230.4c-134.452 0-244.634 91.648-244.634 208.077 0 67.174 36.66 122.368 97.894 165.222l-24.473 73.575 85.299-42.855c30.72 5.99 55.142 12.237 85.658 12.237 7.68 0 15.36-0.358 22.784-0.922a183.45 183.45 0 0 1-7.527-51.2c0.307-107.008 92.058-193.792 208.23-193.792z m-131.482-66.56a30.72 30.72 0 1 1 0 61.133c-18.278 0-36.71-12.288-36.71-30.72s18.33-30.157 36.71-30.157v-0.256z m-171.213 61.39c-18.38 0-36.864-12.289-36.864-30.72 0-18.433 18.483-30.72 36.864-30.72 16.966 0 30.72 13.753 30.72 30.72 0 16.965-13.754 30.72-30.72 30.72z" fill="#FFFFFF" p-id="5840"></path><path d="M652.34 413.952c-116.43 0-208.078 79.77-208.078 177.51 0 97.741 91.648 177.51 208.077 177.51 24.371 0 48.947-6.092 73.37-12.236l67.123 36.864-18.38-61.44c49.1-36.864 85.708-85.76 85.708-140.902 0-97.588-97.894-177.306-207.82-177.306z m-67.482 146.893c-13.517 0-24.474-10.957-24.474-24.474 0-13.516 10.957-24.473 24.474-24.473 18.585 0 30.72 12.288 30.72 24.473 0 12.186-12.135 24.474-30.72 24.474z m134.553 0c-13.516 0-24.473-10.957-24.473-24.474 0-13.516 10.957-24.473 24.473-24.473 18.381 0 30.72 12.288 30.72 24.473 0 12.186-12.339 24.474-30.72 24.474z" fill="#FFFFFF" p-id="5841"></path></svg></li>
                                </ul>
                            </p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-2 col-md-6">
                    <div class="sidebar-widget widget_categories wow fadeInUp animated mb-30" data-wow-delay="0.2s">
                        <div class="widget-header-2 position-relative mb-30">
                            <h5 class="mt-5 mb-30">快链</h5>
                        </div>
                        <ul class="font-small">
                            <li class="cat-item cat-item-2"><a href="#">Github</a></li>
                            <li class="cat-item cat-item-4"><a href="#">Gitee</a></li>
                            <li class="cat-item cat-item-5"><a href="#">CSDN</a></li>
                            <li class="cat-item cat-item-6"><a href="#">Element-ui</a></li>
                            <li class="cat-item cat-item-7"><a href="#">ChatGPT</a></li>
                            <li class="cat-item cat-item-7"><a href="#">阿里云</a></li>
                        </ul>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6">
                    <div class="sidebar-widget widget_tagcloud wow fadeInUp animated mb-30" data-wow-delay="0.2s">
                        <div class="widget-header-2 position-relative mb-30">
                            <h5 class="mt-5 mb-30">技术栈</h5>
                        </div>
                        <div class="tagcloud mt-50">
                            <a class="tag-cloud-link" href="category.html">Springboot</a>
                            <a class="tag-cloud-link" href="category.html">Vue</a>
                            <a class="tag-cloud-link" href="category.html">MySql</a>
                            <a class="tag-cloud-link" href="category.html">Echarts</a>
                            <a class="tag-cloud-link" href="category.html">Redis</a>
                            <a class="tag-cloud-link" href="category.html">elasticsearch</a>
                            <a class="tag-cloud-link" href="category.html">Docker</a>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6">
                    <div class="sidebar-widget widget_newsletter wow fadeInUp animated mb-30" data-wow-delay="0.3s">
                        <div class="widget-header-2 position-relative mb-30">
                            <h5 class="mt-5 mb-30">订阅 </h5>
                        </div>
                        <div class="newsletter">
                            <p class="font-medium">订阅我们的时事通讯，并在收件箱中获取我们的最新更新.</p>
                            <form class="input-group form-subcriber mt-30 d-flex">
                                <input type="email" class="form-control bg-white font-small" placeholder="Enter your email">
                                <el-button class="btn bg-primary text-white" @click="dingyue"  disabled>Subscribe1</el-button>
                                <!-- <el-button class="btn bg-primary text-white" type="submit">Subscribe</button> -->
                                <!-- <label class="mt-20"> <input class="mr-5" name="name" type="checkbox" value="1" required=""> I agree to the <a href="#" target="_blank">terms &amp; conditions</a> </label> -->
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div class="footer-copy-right pt-30 mt-20 wow fadeInUp animated">
                <p class="float-md-left font-small text-muted">© 2020, BLOG </p>
                <p class="float-md-right font-small text-muted">
                    Copyright &copy; {{site.recordNumber}}
                </p>
            </div>
        </div>
    </footer>
    <!-- End Footer -->
    <el-dialog
    title="加我微信"
    :visible.sync="centerDialogVisible"
    width="100%"
    center>
    <div class="d-flex flex-column align-items-center justify-content-center">
        <el-image style="width:200px" :src="site.weiXinCode" :fit="fit"></el-image>
        <div class="pt-20">
        <el-button @click="centerDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="centerDialogVisible = false">确 定</el-button>
        </div>
    </div>
    </el-dialog>
  </div>
</template>


<script>
import { mapState } from 'vuex';

export default {
  components: {  },
  data() {
    return {
        centerDialogVisible:false
    };
  },
  methods: {
    dingyue(){
      this.$message({
        message: '订阅成功！',
        type: 'warning'
      });
    },
  },
  //计算属性
  computed:{
    ...mapState({
        "site":state => state.site.site
    })
  },
  methods:{
    weixinCode(){
        this.centerDialogVisible = true;
    }
  }
};
</script>

<style>
</style>