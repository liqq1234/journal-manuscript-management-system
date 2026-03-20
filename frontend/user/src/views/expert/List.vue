<template>
  <Layout>
    <div class="page-container">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="xiangpian" label="相片" width="100">
          <template slot-scope="scope">
            <img v-if="scope.row.xiangpian" :src="$baseUrl + '/' + scope.row.xiangpian" alt="" style="width: 60px; height: 60px; border-radius: 50%; object-fit: cover;" />
            <span v-else>暂无图片</span>
          </template>
        </el-table-column>
        <el-table-column prop="zhuanjiazhanghao" label="专家账号"></el-table-column>
        <el-table-column prop="zhuanjiaxingming" label="姓名"></el-table-column>
        <el-table-column prop="xingbie" label="性别"></el-table-column>
        <el-table-column prop="youxiang" label="邮箱"></el-table-column>
        <el-table-column prop="lianxishouji" label="联系手机"></el-table-column>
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
import { getExpertList } from '@/api/manuscript'

export default {
  name: 'ExpertList',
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
        const res = await getExpertList({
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
