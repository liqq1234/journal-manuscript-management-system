<template>
  <Layout>
    <div class="page-container">
      <el-form :model="form" :rules="rules" ref="form" label-width="100px">
        <el-form-item label="留言内容" prop="content">
          <el-input type="textarea" v-model="form.content" :rows="5" placeholder="请输入留言内容"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">提交</el-button>
        </el-form-item>
      </el-form>
      <el-divider></el-divider>
      <div class="message-list">
        <div class="message-item" v-for="(item, index) in tableData" :key="index">
          <div class="message-header">
            <span class="username">{{ item.yonghuName }}</span>
            <span class="time">{{ item.insertTime }}</span>
          </div>
          <div class="message-content">{{ item.chatIssue }}</div>
          <div class="message-reply" v-if="item.chatReply">
            <span class="reply-label">回复：</span>
            <span class="reply-content">{{ item.chatReply }}</span>
          </div>
        </div>
      </div>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="pagination.page"
        :page-sizes="[10, 20, 50]"
        :page-size="pagination.limit"
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
        style="margin-top: 20px; text-align: right;">
      </el-pagination>
    </div>
  </Layout>
</template>

<script>
import Layout from '@/components/Layout.vue'
import { getMessageList, addMessage } from '@/api/manuscript'

export default {
  name: 'MessageList',
  components: { Layout },
  data() {
    return {
      tableData: [],
      loading: false,
      form: {
        content: ''
      },
      rules: {
        content: [{ required: true, message: '请输入留言内容', trigger: 'blur' }]
      },
      pagination: {
        page: 1,
        limit: 10,
        total: 0
      }
    }
  },
  mounted() {
    this.getList()
  },
  methods: {
    async getList() {
      this.loading = true
      try {
        const res = await getMessageList({
          page: this.pagination.page,
          limit: this.pagination.limit
        })
        this.tableData = res.data.list || []
        this.pagination.total = res.data.total || 0
      } catch (e) {
        console.error(e)
      } finally {
        this.loading = false
      }
    },
    handleSubmit() {
      this.$refs.form.validate(async (valid) => {
        if (valid) {
          try {
            await addMessage({ chatIssue: this.form.content })
            this.$message.success('提交成功')
            this.form.content = ''
            this.getList()
          } catch (e) {
            this.$message.error(e.message || '提交失败')
          }
        }
      })
    },
    handleSizeChange(val) {
      this.pagination.limit = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.pagination.page = val
      this.getList()
    }
  }
}
</script>

<style scoped>
.page-container {
  width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background: #fff;
  border-radius: 4px;
}

.message-list {
  margin-top: 20px;
}

.message-item {
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.message-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.username {
  color: #409eff;
  font-weight: bold;
}

.time {
  color: #999;
  font-size: 12px;
}

.message-content {
  color: #333;
  line-height: 1.6;
}

.message-reply {
  margin-top: 10px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 4px;
}

.reply-label {
  color: #67c23a;
  font-weight: bold;
}

.reply-content {
  color: #666;
}
</style>
