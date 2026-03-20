<template>
  <Layout>
    <div class="page-container">
      <div class="detail-container">
        <div class="detail-header">
          <h1 class="title">{{ detail.title }}</h1>
          <div class="meta">
            <span>发布时间：{{ detail.addtime }}</span>
          </div>
        </div>
        <div class="detail-content">
          <img v-if="detail.picture" :src="$baseUrl + '/' + detail.picture" alt="" class="cover" />
          <div class="content" v-html="detail.content"></div>
        </div>
        <div class="detail-footer">
          <el-button @click="$router.back()">返回列表</el-button>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script>
import Layout from '@/components/Layout.vue'
import { getNewsDetail } from '@/api/manuscript'

export default {
  name: 'NewsDetail',
  components: { Layout },
  data() {
    return {
      detail: {}
    }
  },
  mounted() {
    this.getDetail()
  },
  methods: {
    async getDetail() {
      try {
        const id = this.$route.params.id
        const res = await getNewsDetail(id)
        this.detail = res.data || {}
      } catch (e) {
        console.error(e)
      }
    }
  }
}
</script>

<style scoped>
.page-container {
  width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.detail-container {
  background: #fff;
  border-radius: 4px;
  padding: 30px;
}

.detail-header {
  border-bottom: 1px solid #eee;
  padding-bottom: 20px;
  margin-bottom: 30px;
}

.title {
  font-size: 24px;
  color: #333;
  margin-bottom: 15px;
}

.meta {
  color: #666;
  font-size: 14px;
}

.detail-content {
  line-height: 1.8;
}

.cover {
  max-width: 100%;
  margin-bottom: 20px;
  border-radius: 4px;
}

.content {
  color: #333;
  line-height: 1.8;
}

.detail-footer {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #eee;
  text-align: center;
}
</style>
