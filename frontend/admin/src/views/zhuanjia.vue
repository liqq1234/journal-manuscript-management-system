<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="queryForm">
        <el-form-item label="专家账号">
          <el-input v-model="queryForm.zhuanjiazhanghao" placeholder="请输入专家账号" clearable />
        </el-form-item>
        <el-form-item label="姓名">
          <el-input v-model="queryForm.xingming" placeholder="请输入姓名" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-operate">
      <el-button type="primary" @click="handleAdd">新增</el-button>
      <el-button type="danger" :disabled="selectedIds.length === 0" @click="handleBatchDelete">批量删除</el-button>
    </div>

    <el-table :data="tableData" v-loading="loading" @selection-change="handleSelectionChange" stripe>
      <el-table-column type="selection" width="55" />
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="zhuanjiazhanghao" label="专家账号" />
      <el-table-column prop="mima" label="密码" />
      <el-table-column prop="xingming" label="姓名" />
      <el-table-column prop="xingbie" label="性别" />
      <el-table-column prop="zhiwei" label="职位" />
      <el-table-column prop="lianxifangshi" label="联系方式" />
      <el-table-column prop="gerenjianjie" label="个人简介" min-width="150" show-overflow-tooltip />
      <el-table-column prop="addtime" label="创建时间" />
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button type="link" @click="handleEdit(row)">编辑</el-button>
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑专家' : '新增专家'" width="600px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="专家账号" prop="zhuanjiazhanghao">
          <el-input v-model="form.zhuanjiazhanghao" placeholder="请输入专家账号" />
        </el-form-item>
        <el-form-item label="密码" prop="mima">
          <el-input v-model="form.mima" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="姓名" prop="xingming">
          <el-input v-model="form.xingming" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="性别" prop="xingbie">
          <el-select v-model="form.xingbie" placeholder="请选择性别">
            <el-option label="男" value="男" />
            <el-option label="女" value="女" />
          </el-select>
        </el-form-item>
        <el-form-item label="职位" prop="zhiwei">
          <el-input v-model="form.zhiwei" placeholder="请输入职位" />
        </el-form-item>
        <el-form-item label="联系方式" prop="lianxifangshi">
          <el-input v-model="form.lianxifangshi" placeholder="请输入联系方式" />
        </el-form-item>
        <el-form-item label="个人简介" prop="gerenjianjie">
          <el-input v-model="form.gerenjianjie" type="textarea" :rows="3" placeholder="请输入个人简介" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getZhuanjiaList, addZhuanjia, updateZhuanjia, deleteZhuanjia } from '@/utils/api'

const loading = ref(false)
const tableData = ref([])
const selectedIds = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)

const queryForm = reactive({
  zhuanjiazhanghao: '',
  xingming: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const form = reactive({
  id: null,
  zhuanjiazhanghao: '',
  mima: '',
  xingming: '',
  xingbie: '',
  zhiwei: '',
  lianxifangshi: '',
  gerenjianjie: ''
})

const rules = {
  zhuanjiazhanghao: [{ required: true, message: '请输入专家账号', trigger: 'blur' }],
  mima: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  xingming: [{ required: true, message: '请输入姓名', trigger: 'blur' }]
}

const getList = async () => {
  loading.value = true
  try {
    // 过滤掉空字符串参数
    const params = {
      page: pagination.page,
      limit: pagination.size
    }
    Object.keys(queryForm).forEach(key => {
      if (queryForm[key] !== '') {
        params[key] = queryForm[key]
      }
    })

    const res = await getZhuanjiaList(params)
    const data = res.data || {}
    // 兼容处理：支持 data.list 或 data 直接为数组
    if (data.list) {
      tableData.value = data.list
      pagination.total = data.total || 0
    } else if (Array.isArray(data)) {
      tableData.value = data
      pagination.total = data.length
    } else {
      tableData.value = []
      pagination.total = 0
    }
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
  queryForm.zhuanjiazhanghao = ''
  queryForm.xingming = ''
  handleQuery()
}

const handleSelectionChange = (selection) => {
  selectedIds.value = selection.map(item => item.id)
}

const handleAdd = () => {
  form.id = null
  form.zhuanjiazhanghao = ''
  form.mima = ''
  form.xingming = ''
  form.xingbie = ''
  form.zhiwei = ''
  form.lianxifangshi = ''
  form.gerenjianjie = ''
  isEdit.value = false
  dialogVisible.value = true
}

const handleEdit = (row) => {
  Object.assign(form, row)
  form.mima = ''
  isEdit.value = true
  dialogVisible.value = true
}

const handleSubmit = async () => {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  try {
    if (isEdit.value) {
      await updateZhuanjia(form)
      ElMessage.success('修改成功')
    } else {
      await addZhuanjia(form)
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
    getList()
  } catch (e) {
    console.error(e)
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该专家吗？', '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      await deleteZhuanjia(row.id)
      ElMessage.success('删除成功')
      getList()
    } catch (e) {
      console.error(e)
    }
  })
}

const handleBatchDelete = () => {
  ElMessageBox.confirm(`确定要删除选中的 ${selectedIds.value.length} 条数据吗？`, '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      for (const id of selectedIds.value) {
        await deleteZhuanjia(id)
      }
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

.table-operate {
  margin-bottom: 15px;
}
</style>
