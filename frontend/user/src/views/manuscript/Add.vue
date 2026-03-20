<template>
  <div class="page-container">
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
      <el-form-item label="封面图片" prop="fengmian">
        <el-upload
          class="upload-demo"
          :action="$baseUrl + '/file/upload'"
          :on-success="handleCoverSuccess"
          :show-file-list="false"
        >
          <el-button size="small" type="primary">上传封面</el-button>
        </el-upload>
        <img v-if="form.fengmian" :src="$baseUrl + '/' + form.fengmian" class="upload-img" />
      </el-form-item>
      <el-form-item label="电子稿件" prop="fujian">
        <el-upload
          class="upload-demo"
          :action="$baseUrl + '/file/upload'"
          :on-success="handleFileSuccess"
          :show-file-list="false"
        >
          <el-button size="small" type="success">上传稿件(Word/PDF)</el-button>
        </el-upload>
        <div v-if="form.fujian" class="file-name">已选择：{{ form.fujian }}</div>
      </el-form-item>
      <el-form-item label="简介" prop="jianjie">
        <el-input type="textarea" v-model="form.jianjie" :rows="3" placeholder="请输入简介"></el-input>
      </el-form-item>
      <el-form-item label="内容" prop="neirong">
        <el-input type="textarea" v-model="form.neirong" :rows="10" placeholder="请输入内容"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSubmit">提交</el-button>
        <el-button @click="$router.back()">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { addManuscript, getCategoryList } from '@/api/manuscript'

export default {
  name: 'ManuscriptAdd',
  data() {
    return {
      form: {
        mingcheng: '',
        zhangjie: '',
        leibie: '',
        fengmian: '',
        jianjie: '',
        neirong: '',
        fujian: '',
        zhanghao: localStorage.getItem('username') || '',
        xingming: ''
      },
      categoryList: [],
      rules: {
        mingcheng: [{ required: true, message: '请输入稿件名称', trigger: 'blur' }],
        zhangjie: [{ required: true, message: '请输入章节', trigger: 'blur' }],
        leibie: [{ required: true, message: '请选择稿件类别', trigger: 'change' }],
        fujian: [{ required: true, message: '请上传电子稿件', trigger: 'change' }],
        jianjie: [{ required: true, message: '请输入简介', trigger: 'blur' }],
        neirong: [{ required: true, message: '请输入内容', trigger: 'blur' }]
      }
    }
  },
  mounted() {
    this.getCategoryList()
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
    handleCoverSuccess(response) {
      if (response.url) {
        this.form.fengmian = response.url
        this.$message.success('封面上传成功')
      }
    },
    handleFileSuccess(response) {
      if (response.url) {
        this.form.fujian = response.url
        this.$message.success('稿件上传成功')
      }
    },
    handleSubmit() {
      this.$refs.form.validate(async (valid) => {
        if (valid) {
          try {
            await addManuscript(this.form)
            this.$message.success('提交成功')
            this.$router.push('/manuscript')
          } catch (e) {
            this.$message.error(e.message || '提交失败')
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
  margin: 0 auto;
  padding: 20px;
  background: #fff;
  border-radius: 4px;
}

.upload-img {
  margin-top: 10px;
  max-width: 200px;
  border-radius: 4px;
}
</style>
