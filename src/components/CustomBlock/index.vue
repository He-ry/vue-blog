<template>
<!-- 自定义组件（块） -->
  <div class="custom-block">
    <div class="block-line"></div>
    <div class="block-content">
      <slot></slot> <!-- 添加一个默认插槽 -->
    </div>
  </div>
</template>

<script>
export default {
  name: 'CustomBlock',
};
</script>

<style scoped>
.custom-block {
  background-color: rgb(236, 248, 255);
  padding: 10px;
  border: 1px solid #fff;
  border-radius: 5px;
  margin-bottom: 10px;
  position: relative;
  display: flex;
}

.block-content {
    margin-top: 20px;
  padding-left: 20px; /* 增加左边距以留出竖线的空间 */
  flex: 1;
}

.block-title {
  font-size: 20px;
  margin-bottom: 10px;
  color: #333333;
}

.block-content p {
  font-size: 16px;
  line-height: 1em;
  color: #666666;
}

/* 添加带圆角的竖线装饰 */
.custom-block::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 5px;
  background-color: rgb(80, 191, 255);
  border-top-left-radius: 5px; /* 左上角圆角 */
  border-bottom-left-radius: 5px; /* 左下角圆角 */
}
</style>
