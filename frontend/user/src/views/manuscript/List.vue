<template>
  <Layout>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="queryForm" class="filter-form">
        <el-form-item label="稿件名称">
          <el-input v-model="queryForm.mingcheng" placeholder="请输入稿件名称" clearable></el-input>
        </el-form-item>
        <el-form-item label="稿件类别">
          <el-select v-model="queryForm.leibie" placeholder="请选择稿件类别" clearable>
            <el-option v-for="item in categoryList" :key="item.id" :label="item.leibie" :value="item.leibie"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-table :data="tableData" v-loading="loading" stripe>
      <el-table-column prop="mingcheng" label="稿件名称" min-width="150"></el-table-column>
      <el-table-column prop="leibie" label="稿件类别" width="120"></el-table-column>
      <el-table-column prop="fengmian" label="封面" width="120">
        <template slot-scope="scope">
          <img :src="$baseUrl + '/' + scope.row.fengmian" alt="" style="width: 80px; height: 60px; object-fit: cover;" />
        </template>
      </el-table-column>
      <el-table-column prop="xingming" label="作者" width="100"></el-table-column>
      <el-table-column prop="sfsh" label="审核状态" width="100">
        <template slot-scope="scope">
          <el-tag :type="scope.row.sfsh === '是' ? 'success' : scope.row.sfsh === '否' ? 'danger' : 'warning'">
            {{ scope.row.sfsh === '是' ? '已通过' : scope.row.sfsh === '否' ? '未通过' : '待审核' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="shhf" label="审核回复" min-width="150" show-overflow-tooltip></el-table-column>
      <el-table-column prop="addtime" label="发布时间" width="180"></el-table-column>
      <el-table-column label="操作" width="150" fixed="right">
        <template slot-scope="scope">
          <el-button type="text" @click="handleDetail(scope.row)">查看</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="pagination.page"
      :page-sizes="[10, 20, 50, 100]"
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
import { getManuscriptList, getCategoryList } from '@/api/manuscript'

export default {
  name: 'ManuscriptList',
  components: { Layout },
  data() {
    return {
      tableData: [],
      categoryList: [],
      loading: false,
      queryForm: {
        mingcheng: '',
        leibie: ''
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
    this.getCategoryList()
  },
  methods: {
    async getList() {
      this.loading = true
      try {
        const params = {
          page: this.pagination.page,
          limit: this.pagination.limit,
          sfsh: '是' // 门户端默认只查看已通过的
        }
        // 过滤掉搜索框中的空字符串，防止后端查询条件匹配出错
        Object.keys(this.queryForm).forEach(key => {
          if (this.queryForm[key] !== '') {
            params[key] = this.queryForm[key]
          }
        })
        
        const res = await getManuscriptList(params)
        // 兼容处理：有些接口返回 res.data.list，有些直接返回 res.data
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
    async getCategoryList() {
      try {
        const res = await getCategoryList({ page: 1, limit: 100 })
        this.categoryList = res.data.list || []
      } catch (e) {
        console.error(e)
      }
    },
    handleQuery() {
      this.pagination.page = 1
      this.getList()
    },
    handleReset() {
      this.queryForm = {
        mingcheng: '',
        leibie: ''
      }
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
      this.$router.push(`/manuscript/detail/${row.id}`)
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

.filter-form {
  margin-bottom: 0;
}
</style>
