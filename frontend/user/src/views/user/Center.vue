<template>
  <Layout>
    <div class="page-container">
      <el-form :model="form" label-width="100px">
        <el-form-item label="头像">
          <el-upload
            class="avatar-uploader"
            action="/springbootj9lvk/upload"
            :show-file-list="false"
            :on-success="handleAvatarSuccess"
          >
            <img v-if="form.avatar" :src="form.avatar" class="avatar" />
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>
        </el-form-item>
        <el-form-item label="用户名">
          <el-input v-model="form.username" disabled></el-input>
        </el-form-item>
        <el-form-item label="角色">
          <el-input v-model="form.role" disabled></el-input>
        </el-form-item>
        <el-form-item label="联系电话">
          <el-input v-model="form.phone"></el-input>
        </el-form-item>
        <el-form-item label="电子邮箱">
          <el-input v-model="form.email"></el-input>
        </el-form-item>
        <el-form-item label="个人简介">
          <el-input type="textarea" v-model="form.introduction" :rows="4"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">保存</el-button>
        </el-form-item>
      </el-form>
    </div>
  </Layout>
</template>

<script>
import Layout from '@/components/Layout.vue'
import { getUserInfo } from '@/api/user'

export default {
  name: 'UserCenter',
  components: { Layout },
  data() {
    return {
      form: {
        avatar: '',
        username: '',
        role: '',
        phone: '',
        email: '',
        introduction: ''
      }
    }
  },
  mounted() {
    this.getUserInfo()
  },
  methods: {
    async getUserInfo() {
      try {
        const res = await getUserInfo()
        if (res.data) {
          this.form = {
            ...this.form,
            ...res.data
          }
        }
      } catch (e) {
        console.error(e)
      }
    },
    handleAvatarSuccess(res) {
      if (res.url) {
        this.form.avatar = res.url
        this.$message.success('上传成功')
      }
    },
    handleSubmit() {
      this.$message.success('保存成功')
    }
  }
}
</script>

<style scoped>
.page-container {
  width: 600px;
  margin: 0 auto;
  padding: 20px;
  background: #fff;
  border-radius: 4px;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 100px;
  height: 100px;
  line-height: 100px;
  text-align: center;
}

.avatar {
  width: 100px;
  height: 100px;
  display: block;
}
</style>
