<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="queryForm">
        <el-form-item label="收藏名称">
          <el-input v-model="queryForm.tablename" placeholder="请输入收藏名称" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-table :data="tableData" v-loading="loading" stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="tablename" label="收藏表名" />
      <el-table-column prop="uuidmessage" label="UUID标识" />
      <el-table-column prop="refid" label="数据id" width="80" />
      <el-table-column prop="addtime" label="收藏时间" width="160" />
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="{ row }">
          <el-button type="link" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      v-model:current-page="pagination.page"
      v-model:page-size="pagination.size"
      :total="pagination.total"
      :page-sizes="[10, 20, 50]"
      layout="total, sizes, prev, pager, next, jumper"
      style="margin-top: 20px; justify-content: flex-end;"
      @size-change="getList"
      @current-change="getList"
    />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getStoreupList, deleteStoreup } from '@/utils/api'

const loading = ref(false)
const tableData = ref([])

const queryForm = reactive({
  tablename: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const getList = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      limit: pagination.size
    }
    Object.keys(queryForm).forEach(key => {
      if (queryForm[key] !== '') {
        params[key] = queryForm[key]
      }
    })
    const res = await getStoreupList(params)
    const data = res.data || {}
    tableData.value = data.list || []
    pagination.total = data.total || 0
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const handleQuery = () => {
  pagination.page = 1
  getList()
}

const handleReset = () => {
  queryForm.tablename = ''
  handleQuery()
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该收藏吗？', '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      await deleteStoreup(row.id)
      ElMessage.success('删除成功')
      getList()
    } catch (e) {
      console.error(e)
    }
  })
}

onMounted(() => {
  getList()
})
</script>

<style scoped>
.page-container {
  background: #fff;
  border-radius: 4px;
  padding: 20px;
}

.filter-bar {
  margin-bottom: 20px;
}
</style>
