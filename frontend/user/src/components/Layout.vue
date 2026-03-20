<template>
  <div>
    <Header />
    <div class="main-content">
      <slot />
    </div>
    <div class="footer">
      <p>网上期刊稿件管理系统 &copy;</p>
    </div>
  </div>
</template>

<script>
import Header from '@/components/Header.vue'

export default {
  name: 'Layout',
  components: {
    Header
  }
}
</script>

<style scoped>
.main-content {
  padding-top: 80px;
  min-height: calc(100vh - 140px);
}

.footer {
  background: #fff;
  padding: 20px;
  text-align: center;
  color: #666;
  font-size: 14px;
}
</style>
