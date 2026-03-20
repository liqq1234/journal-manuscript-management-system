<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="queryForm">
        <el-form-item label="稿件名称">
          <el-input v-model="queryForm.mingcheng" placeholder="请输入稿件名称" clearable />
        </el-form-item>
        <el-form-item label="作者账号">
          <el-input v-model="queryForm.zhanghao" placeholder="请输入作者账号" clearable />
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

    <el-table :data="tableData" v-loading="loading" stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="mingcheng" label="稿件名称" min-width="150" show-overflow-tooltip />
      <el-table-column prop="zhanghao" label="作者账号" width="120" />
      <el-table-column prop="leibie" label="稿件类别" width="100" />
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
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button type="link" @click="handleView(row)">查看</el-button>
          <el-button type="link" @click="handleAudit(row)" v-if="isAdmin">审核</el-button>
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

    <!-- 查看详情弹窗 -->
    <el-dialog v-model="dialogVisible" title="查看稿件" width="800px">
      <el-form :model="form" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="稿件名称">
              <el-input v-model="form.mingcheng" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作者账号">
              <el-input v-model="form.zhanghao" disabled />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="稿件类别">
              <el-input v-model="form.leibie" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="审核状态">
              <el-tag :type="form.sfsh === '是' ? 'success' : 'warning'">
                {{ form.sfsh === '是' ? '已通过' : '待审核' }}
              </el-tag>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="封面" v-if="form.fengmian">
          <el-image :src="baseUrl + '/' + form.fengmian" style="width: 100px; height: 100px;" />
        </el-form-item>
        <el-form-item label="论文附件">
          <el-link v-if="form.fujian" type="primary" :href="baseUrl + '/' + form.fujian" target="_blank">下载并查看论文文件</el-link>
          <span v-else>暂无附件</span>
        </el-form-item>
        <el-form-item label="审核回复" v-if="form.shhf">
          <el-input v-model="form.shhf" type="textarea" :rows="3" disabled />
        </el-form-item>
        <el-form-item label="稿件内容">
          <el-input v-model="form.neirong" type="textarea" :rows="10" disabled />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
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
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { getGerengaojianList, updateGerengaojian } from '@/utils/api'

const baseUrl = '/springbootj9lvk'

const loading = ref(false)
const tableData = ref([])
const dialogVisible = ref(false)
const auditDialogVisible = ref(false)

const isAdmin = computed(() => {
  const role = localStorage.getItem('role')
  return role === '管理员' || role === '编辑'
})

const queryForm = reactive({
  mingcheng: '',
  zhanghao: '',
  sfsh: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const form = reactive({
  mingcheng: '',
  zhanghao: '',
  leibie: '',
  fengmian: '',
  neirong: '',
  sfsh: '',
  shhf: ''
})

const auditForm = reactive({
  id: null,
  sfsh: '是',
  shhf: ''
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

    const res = await getGerengaojianList(params)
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
  queryForm.zhanghao = ''
  queryForm.sfsh = ''
  handleQuery()
}

const handleView = (row) => {
  Object.assign(form, row)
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
    await updateGerengaojian({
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
