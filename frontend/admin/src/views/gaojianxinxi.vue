<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="queryForm">
        <el-form-item label="稿件名称">
          <el-input v-model="queryForm.mingcheng" placeholder="请输入稿件名称" clearable />
        </el-form-item>
        <el-form-item label="稿件类别">
          <el-select v-model="queryForm.leibie" placeholder="请选择稿件类别" clearable>
            <el-option v-for="item in leibieList" :key="item.id" :label="item.leibie" :value="item.leibie" />
          </el-select>
        </el-form-item>
        <el-form-item label="审核状态">
          <el-select v-model="queryForm.sfsh" placeholder="请选择审核状态" clearable>
            <el-option label="待审核" value="否" />
            <el-option label="已通过" value="是" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-operate">
      <el-button type="danger" :disabled="selectedIds.length === 0" @click="handleBatchDelete">批量删除</el-button>
    </div>

    <el-table :data="tableData" v-loading="loading" @selection-change="handleSelectionChange" stripe>
      <el-table-column type="selection" width="55" />
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="mingcheng" label="稿件名称" min-width="150" show-overflow-tooltip />
      <el-table-column prop="leibie" label="稿件类别" width="100" />
      <el-table-column prop="fengmian" label="封面" width="80">
        <template #default="{ row }">
          <el-image v-if="row.fengmian" :src="baseUrl + '/' + row.fengmian" style="width: 50px; height: 50px; object-fit: cover;" fit="cover" :preview-src-list="[baseUrl + '/' + row.fengmian]" />
        </template>
      </el-table-column>
      <el-table-column prop="zuozhe" label="作者" width="100" />
      <el-table-column prop="fujian" label="稿件文件" width="100">
        <template #default="{ row }">
          <el-link v-if="row.fujian" type="primary" :href="baseUrl + '/' + row.fujian" target="_blank">下载稿件</el-link>
          <span v-else>无</span>
        </template>
      </el-table-column>
      <el-table-column prop="sfsh" label="审核状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.sfsh === '是' ? 'success' : 'warning'">
            {{ row.sfsh === '是' ? '已通过' : '待审核' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="addtime" label="投稿时间" width="160" />
      <el-table-column label="操作" width="250" fixed="right">
        <template #default="{ row }">
          <el-button type="link" @click="handleView(row)">查看</el-button>
          <el-button type="link" @click="handleEdit(row)">编辑</el-button>
          <el-button type="link" @click="handleAudit(row)" v-if="isAdmin">审核</el-button>
          <el-button type="link" @click="handleDistribute(row)" v-if="isAdmin">分配</el-button>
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

    <!-- 查看/编辑详情弹窗 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑稿件' : '查看稿件'" width="800px">
      <el-form ref="formRef" :model="form" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="稿件名称">
              <el-input v-model="form.mingcheng" :disabled="!isEdit" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="稿件类别">
              <el-select v-model="form.leibie" style="width: 100%;" :disabled="!isEdit">
                <el-option v-for="item in leibieList" :key="item.id" :label="item.leibie" :value="item.leibie" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="作者">
              <el-input v-model="form.zuozhe" :disabled="!isEdit" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="审核状态">
              <el-tag :type="form.sfsh === '是' ? 'success' : form.sfsh === '否' ? 'danger' : 'warning'">
                {{ form.sfsh === '是' ? '已通过' : form.sfsh === '否' ? '未通过' : '待审核' }}
              </el-tag>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="封面图" v-if="form.fengmian">
          <el-image :src="baseUrl + '/' + form.fengmian" style="width: 200px; height: 120px; object-fit: cover;" />
        </el-form-item>
        <el-form-item label="论文附件">
          <el-link v-if="form.fujian" type="primary" :href="baseUrl + '/' + form.fujian" target="_blank">下载并查看论文文件</el-link>
          <span v-else>暂无附件</span>
        </el-form-item>
        <el-form-item label="审核回复" v-if="form.shhf">
          <el-input v-model="form.shhf" type="textarea" :rows="3" disabled />
        </el-form-item>
        <el-form-item label="稿件内容">
          <el-input v-model="form.neirong" type="textarea" :rows="10" :disabled="!isEdit" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="handleSubmit" v-if="isEdit">保存</el-button>
      </template>
    </el-dialog>

    <!-- 审核弹窗 -->
    <el-dialog v-model="auditDialogVisible" title="稿件审核" width="500px">
      <el-form :model="auditForm" label-width="100px">
        <el-form-item label="审核状态">
          <el-radio-group v-model="auditForm.sfsh">
            <el-radio label="是">通过</el-radio>
            <el-radio label="否">未通过</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="审核回复">
          <el-input v-model="auditForm.shhf" type="textarea" :rows="4" placeholder="请输入审核回复意见" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="auditDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleAuditSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 分配弹窗 -->
    <el-dialog v-model="distributeDialogVisible" title="分配稿件给专家" width="500px">
      <el-form :model="distributeForm" label-width="100px">
        <el-form-item label="稿件名称">
          <el-input v-model="distributeForm.mingcheng" disabled />
        </el-form-item>
        <el-form-item label="选择专家">
          <el-select v-model="distributeForm.zhuanjiazhanghao" placeholder="请选择专家" style="width: 100%;" @change="onExpertChange">
            <el-option v-for="item in zhuanjiaList" :key="item.id" :label="item.zhuanjiaxingming + '(' + item.zhuanjiazhanghao + ')'" :value="item.zhuanjiazhanghao" />
          </el-select>
        </el-form-item>
        <el-form-item label="分配时间">
          <el-date-picker v-model="distributeForm.fenpeishijian" type="datetime" placeholder="请选择分配时间" style="width: 100%;" value-format="YYYY-MM-DD HH:mm:ss" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="distributeDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleDistributeSubmit">确定分配</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getGaojianList, getLeibieList, updateGaojian, deleteGaojian, getZhuanjiaList, addFenpeixinxi } from '@/utils/api'

const baseUrl = '/springbootj9lvk'

const loading = ref(false)
const tableData = ref([])
const leibieList = ref([])
const selectedIds = ref([])
const dialogVisible = ref(false)
const auditDialogVisible = ref(false)
const distributeDialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)
const zhuanjiaList = ref([])

const isAdmin = computed(() => {
  const role = localStorage.getItem('role')
  return role === '管理员' || role === '编辑'
})

const queryForm = reactive({
  mingcheng: '',
  leibie: '',
  sfsh: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const form = reactive({
  id: null,
  mingcheng: '',
  leibie: '',
  fengmian: '',
  zuozhe: '',
  neirong: '',
  sfsh: '',
  shhf: ''
})

const auditForm = reactive({
  id: null,
  sfsh: '是',
  shhf: ''
})

const distributeForm = reactive({
  mingcheng: '',
  zhangjie: '',
  zhanghao: '',
  xingming: '',
  leibie: '',
  fengmian: '',
  jianjie: '',
  neirong: '',
  fujian: '',
  zhuanjiazhanghao: '',
  zhuanjiaxingming: '',
  fenpeishijian: ''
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

    const res = await getGaojianList(params)
    const data = res.data || {}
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

const getLeibieListData = async () => {
  try {
    const res = await getLeibieList({ page: 1, limit: 100 })
    leibieList.value = res.data?.list || []
  } catch (e) {
    console.error(e)
  }
}

const handleQuery = () => {
  pagination.page = 1
  getList()
}

const handleReset = () => {
  queryForm.mingcheng = ''
  queryForm.leibie = ''
  queryForm.sfsh = ''
  handleQuery()
}

const handleSelectionChange = (selection) => {
  selectedIds.value = selection.map(item => item.id)
}

const handleView = (row) => {
  Object.assign(form, row)
  isEdit.value = false
  dialogVisible.value = true
}

const handleEdit = (row) => {
  Object.assign(form, row)
  isEdit.value = true
  dialogVisible.value = true
}

const handleAudit = (row) => {
  auditForm.id = row.id
  auditForm.sfsh = row.sfsh || '是'
  auditForm.shhf = row.shhf || ''
  auditDialogVisible.value = true
}

const handleAuditSubmit = async () => {
  try {
    await updateGaojian({
      id: auditForm.id,
      sfsh: auditForm.sfsh,
      shhf: auditForm.shhf
    })
    ElMessage.success('审核成功')
    auditDialogVisible.value = false
    getList()
  } catch (e) {
    console.error(e)
  }
}

const handleSubmit = async () => {
  try {
    await updateGaojian(form)
    ElMessage.success('保存成功')
    dialogVisible.value = false
    getList()
  } catch (e) {
    console.error(e)
  }
}

const handleDistribute = async (row) => {
  Object.assign(distributeForm, {
    mingcheng: row.mingcheng,
    zhangjie: row.zhangjie,
    zhanghao: row.zhanghao,
    xingming: row.xingming,
    leibie: row.leibie,
    fengmian: row.fengmian,
    jianjie: row.jianjie,
    neirong: row.neirong,
    fujian: row.fujian,
    zhuanjiazhanghao: '',
    zhuanjiaxingming: '',
    fenpeishijian: new Date().toISOString().replace('T', ' ').substring(0, 19)
  })
  
  if (zhuanjiaList.value.length === 0) {
    const res = await getZhuanjiaList({ page: 1, limit: 100 })
    zhuanjiaList.value = res.data?.list || []
  }
  
  distributeDialogVisible.value = true
}

const onExpertChange = (val) => {
  const expert = zhuanjiaList.value.find(item => item.zhuanjiazhanghao === val)
  if (expert) {
    distributeForm.zhuanjiaxingming = expert.zhuanjiaxingming
  }
}

const handleDistributeSubmit = async () => {
  if (!distributeForm.zhuanjiazhanghao) {
    ElMessage.warning('请选择专家')
    return
  }
  try {
    await addFenpeixinxi(distributeForm)
    ElMessage.success('分配成功')
    distributeDialogVisible.value = false
  } catch (e) {
    console.error(e)
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该稿件吗？', '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      await deleteGaojian(row.id)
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
        await deleteGaojian(id)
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
  getLeibieListData()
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
