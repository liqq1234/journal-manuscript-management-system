<template>
  <div class="center-container">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card class="profile-card" shadow="hover">
          <div class="user-profile">
            <el-avatar :size="100" :src="userForm.avatar || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'" />
            <h3 class="username">{{ userForm.username }}</h3>
            <p class="role">{{ userRole }}</p>
            <el-tag type="success">在线</el-tag>
          </div>
          <div class="profile-details">
            <div class="detail-item">
              <el-icon><Calendar /></el-icon>
              <span>加入时间：{{ userForm.addtime || '2024-01-01' }}</span>
            </div>
            <div class="detail-item">
              <el-icon><Location /></el-icon>
              <span>上次登录：127.0.0.1</span>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="16">
        <el-card class="form-card" shadow="hover">
          <template #header>
            <div class="card-header">基本资料</div>
          </template>
          <el-form :model="userForm" label-width="100px">
            <el-form-item label="用户名">
              <el-input v-model="userForm.username" disabled />
            </el-form-item>
            <el-form-item label="姓名">
              <el-input v-model="userForm.xingming" />
            </el-form-item>
            <el-form-item label="性别">
              <el-radio-group v-model="userForm.xingbie">
                <el-radio value="男">男</el-radio>
                <el-radio value="女">女</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="手机号码">
              <el-input v-model="userForm.shouji" />
            </el-form-item>
            <el-form-item label="邮箱">
              <el-input v-model="userForm.youxiang" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" class="gradient-btn" @click="handleSave">保存修改</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { reactive, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getSession, updateUser, updateZuozhe, updateZhuanjia, updateBianji } from '@/utils/api'

const userRole = ref(localStorage.getItem('role'))
const userForm = reactive({
  id: null,
  username: '',
  password: '',
  xingming: '',
  xingbie: '男',
  shouji: '',
  youxiang: '',
  avatar: ''
})

const loadProfile = async () => {
  try {
    const res = await getSession(userRole.value)
    const data = res.data || {}
    Object.assign(userForm, data)
    // 根据角色字段映射
    if (userRole.value === '作者') {
      userForm.username = data.zhanghao
      userForm.xingming = data.xingming
    } else if (userRole.value === '专家') {
      userForm.username = data.zhuanjiazhanghao
      userForm.xingming = data.zhuanjiaxingming
    } else if (userRole.value === '编辑') {
      userForm.username = data.bianjizhanghao
      userForm.xingming = data.bianjixingming
    }
  } catch (e) {
    console.error('加载个人信息失败', e)
  }
}

const handleSave = async () => {
  try {
    if (userRole.value === '作者') {
      await updateZuozhe(userForm)
    } else if (userRole.value === '专家') {
      await updateZhuanjia(userForm)
    } else if (userRole.value === '编辑') {
      await updateBianji(userForm)
    } else {
      await updateUser(userForm)
    }
    ElMessage.success('个人信息更新成功')
  } catch (e) {
    console.error(e)
  }
}

onMounted(() => {
  loadProfile()
})
</script>

<style scoped lang="scss">
.user-profile {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
  
  .username {
    margin: 15px 0 5px;
    font-size: 20px;
  }
  
  .role {
    color: #909399;
    font-size: 14px;
    margin-bottom: 10px;
  }
}

.profile-details {
  margin-top: 30px;
  border-top: 1px solid #f0f2f5;
  padding-top: 20px;
  
  .detail-item {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #606266;
    font-size: 14px;
    margin-bottom: 15px;
    
    .el-icon {
      color: #909399;
    }
  }
}

.gradient-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  &:hover {
    opacity: 0.9;
  }
}
</style>
