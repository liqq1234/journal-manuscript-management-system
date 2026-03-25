<template>
  <Layout>
    <div class="page-container">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="mingcheng" label="稿件名称"></el-table-column>
        <el-table-column prop="zhuanjiaxingming" label="指派专家"></el-table-column>
        <el-table-column prop="fenpeishijian" label="分配时间"></el-table-column>
        <el-table-column prop="sfsh" label="审核状态">
          <template slot-scope="scope">
            <el-tag :type="scope.row.sfsh === '是' ? 'success' : 'warning'">
              {{ scope.row.sfsh === '是' ? '已审核' : '待处理' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleAudit(scope.row)">审核</el-button>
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

      <!-- 审核弹窗 -->
      <el-dialog title="稿件审核" :visible.sync="auditVisible" width="500px">
        <el-form :model="auditForm" label-width="100px">
          <el-form-item label="稿件名称">
            <el-input v-model="auditForm.mingcheng" disabled></el-input>
          </el-form-item>
          <el-form-item label="稿件文件">
            <el-link v-if="auditForm.fujian" type="primary" :href="'/springbootj9lvk/' + auditForm.fujian" target="_blank">点击下载并查看</el-link>
            <span v-else>无附件</span>
          </el-form-item>
          <el-form-item label="审核结果">
            <el-radio-group v-model="auditForm.sfsh">
              <el-radio label="是">通过</el-radio>
              <el-radio label="否">未通过</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="评分">
            <el-input-number v-model="auditForm.pinfen" :min="0" :max="100"></el-input-number>
          </el-form-item>
          <el-form-item label="审核意见">
            <el-input type="textarea" v-model="auditForm.shhf" rows="4" placeholder="请输入审核回复意见"></el-input>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="auditVisible = false">取 消</el-button>
          <el-button type="primary" @click="handleAuditSubmit">确 定</el-button>
        </div>
      </el-dialog>
    </div>
  </Layout>
</template>

<script>
import Layout from '@/components/Layout.vue'
import { getAssignmentList, updateAssignment } from '@/api/manuscript'

export default {
  name: 'AssignmentList',
  components: { Layout },
  data() {
    return {
      tableData: [],
      loading: false,
      pagination: {
        page: 1,
        limit: 10,
        total: 0
      },
      auditVisible: false,
      auditForm: {
        id: '',
        mingcheng: '',
        fujian: '',
        sfsh: '是',
        pinfen: 0,
        shhf: ''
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
        const res = await getAssignmentList({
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
    },
    handleAudit(row) {
      this.auditForm = {
        id: row.id,
        mingcheng: row.mingcheng,
        fujian: row.fujian,
        sfsh: row.sfsh || '是',
        pinfen: row.pinfen || 0,
        shhf: row.shhf || ''
      }
      this.auditVisible = true
    },
    async handleAuditSubmit() {
      try {
        await updateAssignment(this.auditForm)
        this.$message.success('审核提交成功')
        this.auditVisible = false
        this.getList()
      } catch (e) {
        this.$message.error('审核提交失败')
        console.error(e)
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
</style>
