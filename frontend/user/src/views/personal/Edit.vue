<template>
  <Layout>
    <div class="page-container" v-loading="loading">
      <div class="edit-header">
        <el-button icon="el-icon-back" @click="$router.back()">返回</el-button>
        <h2>编辑稿件</h2>
      </div>

      <el-form :model="form" :rules="rules" ref="form" label-width="100px">
        <el-form-item label="稿件名称" prop="mingcheng">
          <el-input v-model="form.mingcheng" placeholder="请输入稿件名称"></el-input>
        </el-form-item>
        <el-form-item label="稿件类别" prop="leibie">
          <el-select v-model="form.leibie" placeholder="请选择稿件类别" style="width: 100%;">
            <el-option v-for="item in categoryList" :key="item.id" :label="item.leibie" :value="item.leibie"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="章节" prop="zhangjie">
          <el-input v-model="form.zhangjie" placeholder="请输入章节"></el-input>
        </el-form-item>
        <el-form-item label="封面" prop="fengmian">
          <el-upload
            class="upload-demo"
            action="/springbootj9lvk/upload"
            :on-success="handleUploadSuccess"
            :show-file-list="false"
          >
            <el-button size="small" type="primary">点击上传</el-button>
          </el-upload>
          <img v-if="form.fengmian" :src="form.fengmian" class="upload-img" />
        </el-form-item>
        <el-form-item label="简介" prop="jianjie">
          <el-input type="textarea" v-model="form.jianjie" :rows="3" placeholder="请输入简介"></el-input>
        </el-form-item>
        <el-form-item label="内容" prop="neirong">
          <el-input type="textarea" v-model="form.neirong" :rows="10" placeholder="请输入内容"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">保存修改</el-button>
          <el-button @click="$router.back()">取消</el-button>
        </el-form-item>
      </el-form>
    </div>
  </Layout>
</template>

<script>
import Layout from '@/components/Layout.vue'
import { getPersonalManuscriptDetail, updatePersonalManuscript, getCategoryList } from '@/api/manuscript'

export default {
  name: 'PersonalManuscriptEdit',
  components: { Layout },
  data() {
    return {
      id: this.$route.params.id,
      loading: false,
      categoryList: [],
      form: {
        id: '',
        mingcheng: '',
        zhangjie: '',
        leibie: '',
        fengmian: '',
        jianjie: '',
        neirong: '',
        fujian: '',
        zhanghao: '',
        xingming: ''
      },
      rules: {
        mingcheng: [{ required: true, message: '请输入稿件名称', trigger: 'blur' }],
        zhangjie: [{ required: true, message: '请输入章节', trigger: 'blur' }],
        leibie: [{ required: true, message: '请选择稿件类别', trigger: 'change' }],
        jianjie: [{ required: true, message: '请输入简介', trigger: 'blur' }],
        neirong: [{ required: true, message: '请输入内容', trigger: 'blur' }]
      }
    }
  },
  mounted() {
    this.getCategoryList()
    this.getDetail()
  },
  methods: {
    async getCategoryList() {
      try {
        const res = await getCategoryList({ page: 1, limit: 100 })
        this.categoryList = res.data.list || []
      } catch (e) {
        console.error(e)
      }
    },
    async getDetail() {
      this.loading = true
      try {
        const res = await getPersonalManuscriptDetail(this.id)
        this.form = res.data || {}
      } catch (e) {
        this.$message.error('获取详情失败')
      } finally {
        this.loading = false
      }
    },
    handleUploadSuccess(response) {
      if (response.url) {
        this.form.fengmian = response.url
        this.$message.success('上传成功')
      }
    },
    handleSubmit() {
      this.$refs.form.validate(async (valid) => {
        if (valid) {
          try {
            this.loading = true
            await updatePersonalManuscript(this.form)
            this.$message.success('更新成功')
            this.$router.push('/personal')
          } catch (e) {
            this.$message.error(e.message || '更新失败')
          } finally {
            this.loading = false
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.page-container {
  width: 800px;
  margin: 20px auto;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.1);
}

.edit-header {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
  border-bottom: 1px solid #eee;
  padding-bottom: 15px;
}

.edit-header h2 {
  flex: 1;
  margin: 0 20px;
  font-size: 20px;
  color: #303133;
}

.upload-img {
  margin-top: 10px;
  max-width: 200px;
  border-radius: 4px;
}
</style>
