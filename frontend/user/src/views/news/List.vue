<template>
  <Layout>
    <div class="page-container">
      <div class="filter-bar">
        <el-form :inline="true" :model="queryForm" class="filter-form">
          <el-form-item label="标题">
            <el-input v-model="queryForm.title" placeholder="请输入标题" clearable></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleQuery">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="title" label="标题" min-width="200"></el-table-column>
        <el-table-column prop="introduction" label="简介" min-width="300"></el-table-column>
        <el-table-column prop="addtime" label="发布时间" width="180"></el-table-column>
        <el-table-column label="操作" width="100" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleDetail(scope.row)">查看</el-button>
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
import { getNewsList } from '@/api/manuscript'

export default {
  name: 'NewsList',
  components: { Layout },
  data() {
    return {
      tableData: [],
      loading: false,
      queryForm: {
        title: ''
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
        const params = {
          page: this.pagination.page,
          limit: this.pagination.limit
        }
        // 过滤掉搜索框中的空字符串，防止后端查询条件匹配出错
        Object.keys(this.queryForm).forEach(key => {
          if (this.queryForm[key] !== '') {
            params[key] = this.queryForm[key]
          }
        })
        const res = await getNewsList(params)
        // 兼容处理：支持分页对象结构和数组结构
        if (res.data && res.data.list) {
          this.tableData = res.data.list
          this.pagination.total = res.data.total
        } else if (Array.isArray(res.data)) {
          this.tableData = res.data
          this.pagination.total = res.data.length
        } else {
          this.tableData = []
          this.pagination.total = 0
        }
      } catch (e) {
        console.error(e)
      } finally {
        this.loading = false
      }
    },
    handleQuery() {
      this.pagination.page = 1
      this.getList()
    },
    handleReset() {
      this.queryForm = { title: '' }
      this.handleQuery()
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
      this.$router.push(`/news/detail/${row.id}`)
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

.filter-bar {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
  margin-bottom: 20px;
}
</style>
