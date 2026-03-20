<template>
  <Layout>
    <div class="page-container">
      <div class="detail-container">
        <div class="detail-header">
          <h1 class="title">{{ detail.mingcheng }}</h1>
          <div class="meta">
            <span>作者：{{ detail.xingming }}</span>
            <span>类别：{{ detail.leibie }}</span>
            <span>发布时间：{{ detail.addtime }}</span>
            <span>审核状态：
              <el-tag :type="detail.sfsh === '是' ? 'success' : 'warning'" size="small">
                {{ detail.sfsh === '是' ? '已通过' : '待审核' }}
              </el-tag>
            </span>
          </div>
        </div>

        <div class="detail-content">
          <div class="cover" v-if="detail.fengmian">
            <img :src="$baseUrl + '/' + detail.fengmian" alt="" />
          </div>

          <div class="info">
            <div class="info-item">
              <span class="label">稿件名称：</span>
              <span class="value">{{ detail.mingcheng }}</span>
            </div>
            <div class="info-item">
              <span class="label">稿件类别：</span>
              <span class="value">{{ detail.leibie }}</span>
            </div>
            <div class="info-item">
              <span class="label">作者：</span>
              <span class="value">{{ detail.xingming }}</span>
            </div>
            <div class="info-item">
              <span class="label">账号：</span>
              <span class="value">{{ detail.zhanghao }}</span>
            </div>
            <div class="info-item">
              <span class="label">稿件文件：</span>
              <span class="value">
                <a v-if="detail.fujian" :href="$baseUrl + '/' + detail.fujian" target="_blank" class="file-link">下载稿件</a>
                <span v-else>暂无文件</span>
              </span>
            </div>
            <div class="info-item" v-if="detail.shhf">
              <span class="label">审核回复：</span>
              <span class="value" style="color: #f56c6c;">{{ detail.shhf }}</span>
            </div>
            <div class="info-item full">
              <span class="label">稿件内容：</span>
              <div class="value content" style="-webkit-line-clamp: unset; line-clamp: unset;">{{ detail.neirong }}</div>
            </div>
          </div>
        </div>

        <div class="detail-footer">
          <el-button type="warning" icon="el-icon-star-off" @click="handleStoreup">收藏稿件</el-button>
          <el-button @click="$router.back()">返回列表</el-button>
        </div>

        <!-- 评论区域 -->
        <div class="comments-section" v-if="detail.sfsh === '是'">
          <div class="section-title">用户评论</div>
          <div class="comment-input">
            <el-input
              type="textarea"
              :rows="3"
              placeholder="说点什么吧..."
              v-model="commentText"
            ></el-input>
            <el-button type="primary" @click="submitComment" style="margin-top: 10px;">发表评论</el-button>
          </div>
          <div class="comment-list">
            <div v-if="commentList.length === 0" class="empty-comment">暂无评论</div>
            <div class="comment-item" v-for="(item, index) in commentList" :key="index">
              <div class="comment-user">
                <el-avatar size="small" icon="el-icon-user"></el-avatar>
                <span class="nickname">{{ item.nickname || '匿名用户' }}</span>
                <span class="time">{{ item.addtime }}</span>
              </div>
              <div class="comment-content">{{ item.content }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script>
import Layout from '@/components/Layout.vue'
import { getManuscriptDetail, addStoreup, addDiscuss, getDiscussList } from '@/api/manuscript'

export default {
  name: 'ManuscriptDetail',
  components: { Layout },
  data() {
    return {
      detail: {},
      commentText: '',
      commentList: []
    }
  },
  mounted() {
    this.getDetail()
  },
  methods: {
    async getDetail() {
      try {
        const id = this.$route.params.id
        const res = await getManuscriptDetail(id)
        this.detail = res.data || {}
        if (this.detail.sfsh === '是') {
          this.getComments()
        }
      } catch (e) {
        console.error(e)
      }
    },
    async getComments() {
      try {
        const res = await getDiscussList({
          page: 1,
          limit: 100,
          refid: this.detail.id
        })
        this.commentList = res.data.list || []
      } catch (e) {
        console.error(e)
      }
    },
    async submitComment() {
      if (!this.commentText.trim()) {
        this.$message.warning('请输入评论内容')
        return
      }
      try {
        await addDiscuss({
          refid: this.detail.id,
          nickname: localStorage.getItem('username'),
          content: this.commentText
        })
        this.$message.success('评论成功')
        this.commentText = ''
        this.getComments()
      } catch (e) {
        this.$message.error('评论失败')
      }
    },
    async handleStoreup() {
      try {
        await addStoreup({
          refid: this.detail.id,
          tablename: 'gaojianxinxi',
          name: this.detail.mingcheng,
          picture: this.detail.fengmian,
          type: '1'
        })
        this.$message.success('收藏成功')
      } catch (e) {
        this.$message.error('已收藏过该稿件或收藏失败')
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

.meta span {
  margin-right: 20px;
}

.detail-content {
  display: flex;
  gap: 30px;
}

.cover {
  width: 300px;
  flex-shrink: 0;
}

.cover img {
  width: 100%;
  height: auto;
  border-radius: 4px;
}

.info {
  flex: 1;
}

.info-item {
  display: flex;
  margin-bottom: 15px;
}

.info-item.full {
  flex-direction: column;
}

.label {
  color: #666;
  width: 100px;
  flex-shrink: 0;
}

.value {
  color: #333;
}

.file-link {
  color: #409eff;
}

.content {
  line-height: 1.8;
  margin-top: 10px;
}

.detail-footer {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #eee;
  text-align: center;
  margin-bottom: 40px;
}

.comments-section {
  margin-top: 40px;
  border-top: 2px solid #f5f7fa;
  padding-top: 30px;
}

.section-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 20px;
}

.comment-list {
  margin-top: 30px;
}

.comment-item {
  padding: 15px;
  border-bottom: 1px solid #eee;
}

.comment-user {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.nickname {
  font-weight: bold;
  color: #409eff;
}

.time {
  color: #999;
  font-size: 12px;
}

.comment-content {
  color: #666;
  line-height: 1.6;
}

.empty-comment {
  text-align: center;
  color: #999;
  padding: 30px;
}
</style>
