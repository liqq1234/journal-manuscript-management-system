<template>
  <Layout>
    <div class="page-container" v-loading="loading">
      <div class="detail-header">
        <el-button icon="el-icon-back" @click="$router.back()">返回</el-button>
        <h2>稿件详情</h2>
        <div class="status-badge">
          <el-tag :type="getStatusType(detail.sfsh)">
            {{ detail.sfsh === '是' ? '已通过' : (detail.sfsh === '否' ? '待审核' : '未通过') }}
          </el-tag>
        </div>
      </div>

      <div class="detail-content" v-if="detail.id">
        <div class="main-info">
          <div class="info-item">
            <span class="label">稿件名称：</span>
            <span class="value title">{{ detail.mingcheng }}</span>
          </div>
          <div class="info-row">
            <div class="info-item">
              <span class="label">稿件类别：</span>
              <el-tag size="small" effect="plain">{{ detail.leibie }}</el-tag>
            </div>
            <div class="info-item">
              <span class="label">章节：</span>
              <span class="value">{{ detail.zhangjie }}</span>
            </div>
          </div>
          <div class="info-item">
            <span class="label">投稿时间：</span>
            <span class="value">{{ detail.addtime }}</span>
          </div>
        </div>

        <el-divider></el-divider>

        <div class="section">
          <h3>简介</h3>
          <div class="text-content">{{ detail.jianjie }}</div>
        </div>

        <div class="section">
          <h3>正文内容</h3>
          <div class="rich-content" v-html="detail.neirong"></div>
        </div>

        <el-divider v-if="detail.shhf"></el-divider>

        <div class="section audit-section" v-if="detail.shhf">
          <h3>审核回复</h3>
          <div class="audit-reply">
            {{ detail.shhf }}
          </div>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script>
import Layout from '@/components/Layout.vue'
import { getPersonalManuscriptDetail } from '@/api/manuscript'

export default {
  name: 'PersonalManuscriptDetail',
  components: { Layout },
  data() {
    return {
      detail: {},
      loading: false
    }
  },
  mounted() {
    this.getDetail()
  },
  methods: {
    async getDetail() {
      this.loading = true
      try {
        const id = this.$route.params.id
        const res = await getPersonalManuscriptDetail(id)
        this.detail = res.data || {}
      } catch (e) {
        this.$message.error('获取详情失败')
      } finally {
        this.loading = false
      }
    },
    getStatusType(status) {
      const map = {
        '是': 'success',
        '否': 'warning'
      }
      return map[status] || 'danger'
    }
  }
}
</script>

<style scoped>
.page-container {
  width: 1000px;
  margin: 20px auto;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.1);
}

.detail-header {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
  border-bottom: 1px solid #eee;
  padding-bottom: 15px;
}

.detail-header h2 {
  flex: 1;
  margin: 0 20px;
  font-size: 20px;
  color: #303133;
}

.main-info {
  margin-bottom: 20px;
}

.info-item {
  margin-bottom: 15px;
}

.info-row {
  display: flex;
  gap: 40px;
}

.label {
  color: #909399;
  font-size: 14px;
}

.value {
  color: #606266;
  font-size: 14px;
}

.value.title {
  font-size: 18px;
  font-weight: bold;
  color: #303133;
}

.section {
  margin: 25px 0;
}

.section h3 {
  font-size: 16px;
  color: #303133;
  margin-bottom: 15px;
  padding-left: 10px;
  border-left: 4px solid #409EFF;
}

.text-content {
  line-height: 1.6;
  color: #606266;
  white-space: pre-wrap;
}

.rich-content {
  line-height: 1.8;
  color: #333;
}

.audit-section {
  background: #fdf6ec;
  padding: 15px;
  border-radius: 4px;
  border: 1px solid #faecd8;
}

.audit-reply {
  color: #e6a23c;
  line-height: 1.6;
}
</style>
