<template>
  <Layout>
    <div class="page-container">
      <div class="page-header">
        <h2>我的稿件</h2>
        <el-button type="primary" @click="$router.push('/personal/add')">投稿</el-button>
      </div>

      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="mingcheng" label="稿件名称" min-width="150"></el-table-column>
        <el-table-column prop="leibie" label="稿件类别" width="120"></el-table-column>
        <el-table-column prop="sfsh" label="审核状态" width="100">
          <template slot-scope="scope">
            <el-tag :type="getStatusType(scope.row.sfsh)">
              {{ scope.row.sfsh === '是' ? '已通过' : (scope.row.sfsh === '否' ? '待审核' : '未通过') }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="addtime" label="投稿时间" width="180"></el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleDetail(scope.row)">查看</el-button>
            <el-button type="text" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button type="text" class="delete-btn" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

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
import { getPersonalManuscriptList, deletePersonalManuscript } from '@/api/manuscript'

export default {
  name: 'PersonalManuscriptList',
  components: { Layout },
  data() {
    return {
      tableData: [],
      loading: false,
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
        const username = localStorage.getItem('username')
        const res = await getPersonalManuscriptList({
          page: this.pagination.page,
          limit: this.pagination.limit,
          zhanghao: username
        })
        this.tableData = res.data.list || []
        this.pagination.total = res.data.total || 0
      } catch (e) {
        console.error(e)
      } finally {
        this.loading = false
      }
    },
    getStatusType(status) {
      const map = {
        '是': 'success',
        '否': 'warning'
      }
      return map[status] || 'info'
    },
    handleSizeChange(val) {
      this.pagination.limit = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.pagination.page = val
      this.getList()
    },
    handleDetail(row) {
      this.$router.push(`/personal/detail/${row.id}`)
    },
    handleEdit(row) {
      this.$router.push(`/personal/edit/${row.id}`)
    },
    async handleDelete(row) {
      try {
        await this.$confirm('确定要删除这条记录吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
        await deletePersonalManuscript(row.id)
        this.$message.success('删除成功')
        this.getList()
      } catch (e) {
        if (e !== 'cancel') {
          this.$message.error(e.message || '删除失败')
        }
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

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

.delete-btn {
  color: #f56c6c;
}

.delete-btn:hover {
  color: #f78989;
}
</style>
