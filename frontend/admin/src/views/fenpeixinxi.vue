<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="queryForm">
        <el-form-item label="稿件名称">
          <el-input v-model="queryForm.mingcheng" placeholder="请输入稿件名称" clearable />
        </el-form-item>
        <el-form-item label="专家账号">
          <el-input v-model="queryForm.zhuanjiazhanghao" placeholder="请输入专家账号" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-operate" v-if="isAdminOrEditor">
      <el-button type="primary" @click="handleAdd">新增</el-button>
      <el-button type="danger" :disabled="selectedIds.length === 0" @click="handleBatchDelete">批量删除</el-button>
    </div>

    <el-table :data="tableData" v-loading="loading" @selection-change="handleSelectionChange" stripe>
      <el-table-column type="selection" width="55" v-if="isAdminOrEditor" />
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="mingcheng" label="稿件名称" min-width="150" show-overflow-tooltip />
      <el-table-column prop="zhuanjiazhanghao" label="专家账号" width="120" />
      <el-table-column prop="zhuanjiaxingming" label="专家姓名" width="100" />
      <el-table-column prop="fenpeishijian" label="分配时间" width="160" />
      <el-table-column prop="fujian" label="稿件文件" width="100">
        <template #default="{ row }">
          <el-link v-if="row.fujian" type="primary" :href="baseUrl + '/' + row.fujian" target="_blank">下载稿件</el-link>
          <span v-else>无</span>
        </template>
      </el-table-column>
      <el-table-column prop="pinfen" label="分值" width="80" />
      <el-table-column prop="sfsh" label="审核状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.sfsh === '是' ? 'success' : (row.sfsh === '否' ? 'warning' : 'danger')">
            {{ row.sfsh === '是' ? '已审核' : (row.sfsh === '否' ? '待审核' : '未通过') }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="220" fixed="right">
        <template #default="{ row }">
          <el-button type="link" @click="handleEdit(row)" v-if="isAdminOrEditor">编辑</el-button>
          <el-button type="link" @click="handleAudit(row)" v-if="isExpert">审核</el-button>
          <el-button type="link" @click="handleDelete(row)" v-if="isAdminOrEditor">删除</el-button>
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑分配' : '新增分配'" width="600px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="稿件名称" prop="mingcheng">
          <el-input v-model="form.mingcheng" placeholder="请输入稿件名称" />
        </el-form-item>
        <el-form-item label="专家账号" prop="zhuanjiazhanghao">
          <el-input v-model="form.zhuanjiazhanghao" placeholder="请输入专家账号" />
        </el-form-item>
        <el-form-item label="专家姓名" prop="zhuanjiaxingming">
          <el-input v-model="form.zhuanjiaxingming" placeholder="请输入专家姓名" />
        </el-form-item>
        <el-form-item label="分配时间" prop="fenpeishijian">
          <el-date-picker v-model="form.fenpeishijian" type="datetime" placeholder="请选择分配时间" style="width: 100%;" value-format="YYYY-MM-DD HH:mm:ss" />
        </el-form-item>
        <el-form-item label="审核状态" prop="shenhezhuangtai">
          <el-select v-model="form.shenhezhuangtai" placeholder="请选择审核状态" style="width: 100%;">
            <el-option label="待审核" value="待审核" />
            <el-option label="已通过" value="已通过" />
            <el-option label="未通过" value="未通过" />
          </el-select>
        </el-form-item>
        <el-form-item label="审核意见" prop="shenheyijian">
          <el-input v-model="form.shenheyijian" type="textarea" :rows="3" placeholder="请输入审核意见" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 审核弹窗 -->
    <el-dialog v-model="auditDialogVisible" title="专家审核" width="500px">
      <el-form :model="auditForm" label-width="100px">
        <el-form-item label="稿件文件">
          <el-link v-if="auditForm.fujian" type="primary" :href="baseUrl + '/' + auditForm.fujian" target="_blank">下载并预览稿件</el-link>
          <span v-else>暂无文件</span>
        </el-form-item>
        <el-form-item label="审核状态">
          <el-radio-group v-model="auditForm.sfsh">
            <el-radio label="是">通过</el-radio>
            <el-radio label="否">未通过</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="分值">
          <el-input-number v-model="auditForm.pinfen" :min="0" :max="100" />
        </el-form-item>
        <el-form-item label="审核意见">
          <el-input v-model="auditForm.shhf" type="textarea" :rows="4" placeholder="请输入审核意见" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="auditDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleAuditSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getFenpeixinxiList, addFenpeixinxi, updateFenpeixinxi, deleteFenpeixinxi } from '@/utils/api'

const baseUrl = '/springbootj9lvk'

const loading = ref(false)
const tableData = ref([])
const selectedIds = ref([])
const dialogVisible = ref(false)
const auditDialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)

const isExpert = computed(() => {
  return localStorage.getItem('role') === '专家'
})

const isAdminOrEditor = computed(() => {
  const role = localStorage.getItem('role')
  return role === '管理员' || role === '编辑'
})

const queryForm = reactive({
  mingcheng: '',
  zhuanjiazhanghao: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const form = reactive({
  id: null,
  mingcheng: '',
  zhuanjiazhanghao: '',
  zhuanjiaxingming: '',
  fenpeishijian: '',
  shenhezhuangtai: '',
  shhf: '',
  pinfen: 0
})

const auditForm = reactive({
  id: null,
  fujian: '',
  sfsh: '是',
  shhf: '',
  pinfen: 0
})

const rules = {
  mingcheng: [{ required: true, message: '请输入稿件名称', trigger: 'blur' }],
  zhuanjiazhanghao: [{ required: true, message: '请输入专家账号', trigger: 'blur' }]
}

const getList = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      limit: pagination.size
    }
    // 如果是专家登录，只能看到指派给自己的任务
    const role = localStorage.getItem('role')
    const username = localStorage.getItem('username')
    if (role === '专家') {
      params.zhuanjiazhanghao = username
    }
    Object.keys(queryForm).forEach(key => {
      if (queryForm[key] !== '') {
        params[key] = queryForm[key]
      }
    })
    const res = await getFenpeixinxiList(params)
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
  queryForm.mingcheng = ''
  queryForm.zhuanjiazhanghao = ''
  handleQuery()
}

const handleSelectionChange = (selection) => {
  selectedIds.value = selection.map(item => item.id)
}

const handleAdd = () => {
  form.id = null
  form.mingcheng = ''
  form.zhuanjiazhanghao = ''
  form.zhuanjiaxingming = ''
  form.fenpeishijian = ''
  form.shenhezhuangtai = ''
  form.shenheyijian = ''
  isEdit.value = false
  dialogVisible.value = true
}

const handleEdit = (row) => {
  Object.assign(form, row)
  dialogVisible.value = true
}

const handleAudit = (row) => {
  auditForm.id = row.id
  auditForm.fujian = row.fujian || ''
  auditForm.sfsh = row.sfsh || '是'
  auditForm.shhf = row.shhf || ''
  auditForm.pinfen = row.pinfen || 0
  auditDialogVisible.value = true
}

const handleAuditSubmit = async () => {
  try {
    await updateFenpeixinxi({
      id: auditForm.id,
      sfsh: auditForm.sfsh,
      shhf: auditForm.shhf,
      pinfen: auditForm.pinfen
    })
    ElMessage.success('审核成功')
    auditDialogVisible.value = false
    getList()
  } catch (e) {
    console.error(e)
  }
}

const handleSubmit = async () => {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  try {
    if (isEdit.value) {
      await updateFenpeixinxi(form)
      ElMessage.success('修改成功')
    } else {
      await addFenpeixinxi(form)
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
    getList()
  } catch (e) {
    console.error(e)
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该分配吗？', '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      await deleteFenpeixinxi(row.id)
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
        await deleteFenpeixinxi(id)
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
