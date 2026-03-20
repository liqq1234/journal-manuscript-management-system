<template>
  <Layout>
    <div class="page-container">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="leibie" label="类别名称"></el-table-column>
        <el-table-column prop="addtime" label="创建时间"></el-table-column>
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
import { getCategoryList } from '@/api/manuscript'

export default {
  name: 'CategoryList',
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
        const res = await getCategoryList({
          page: this.pagination.page,
          limit: this.pagination.limit
        })
        const data = res.data || {}
        this.tableData = data.list || []
        this.pagination.total = data.total || 0
      } catch (e) {
        console.error(e)
      } finally {
        this.loading = false
      }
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
}
</style>
