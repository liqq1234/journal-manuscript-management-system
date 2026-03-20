<template>
  <div class="register-container">
    <div class="background-decor">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
    </div>
    
    <el-card class="register-card glass-effect">
      <div class="register-header">
        <h2 class="title">期刊稿件管理系统</h2>
        <p class="subtitle">账号注册</p>
      </div>
      
      <el-form :model="registerForm" :rules="rules" ref="registerRef" label-position="top">
        <el-form-item prop="username" label="用户名">
          <el-input 
            v-model="registerForm.username" 
            placeholder="请输入用户名"
            prefix-icon="User"
            class="premium-input"
          />
        </el-form-item>
        
        <el-form-item prop="password" label="密码">
          <el-input 
            v-model="registerForm.password" 
            type="password" 
            placeholder="请输入密码"
            prefix-icon="Lock"
            show-password
            class="premium-input"
          />
        </el-form-item>
        
        <el-form-item prop="confirmPassword" label="确认密码">
          <el-input 
            v-model="registerForm.confirmPassword" 
            type="password" 
            placeholder="请再次输入密码"
            prefix-icon="Lock"
            show-password
            class="premium-input"
          />
        </el-form-item>
        
        <el-form-item prop="role" label="角色">
          <el-select v-model="registerForm.role" placeholder="请选择角色" style="width: 100%" class="premium-select">
            <el-option label="作者" value="作者" />
            <el-option label="编辑" value="编辑" />
            <el-option label="专家" value="专家" />
          </el-select>
        </el-form-item>
        
        <el-button 
          type="primary" 
          class="register-btn" 
          :loading="loading" 
          @click="handleRegister"
        >
          注 册
        </el-button>
      </el-form>
      
      <div class="register-footer">
        <span>已有账号？</span>
        <router-link to="/login" class="login-link">立即登录</router-link>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { registerUser } from '@/utils/api'

const router = useRouter()
const registerRef = ref(null)
const loading = ref(false)

const registerForm = reactive({
  username: '',
  password: '',
  confirmPassword: '',
  role: '作者'
})

const validateConfirm = (rule, value, callback) => {
  if (value !== registerForm.password) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于 6 位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    { validator: validateConfirm, trigger: 'blur' }
  ],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }]
}

const handleRegister = async () => {
  if (!registerRef.value) return
  await registerRef.value.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      await registerUser({
        username: registerForm.username,
        password: registerForm.password,
        role: registerForm.role
      })
      ElMessage.success('注册成功，请登录')
      router.push('/login')
    } catch (e) {
      ElMessage.error(e.message || '注册失败')
    } finally {
      loading.value = false
    }
  })
}
</script>

<style scoped lang="scss">
.register-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f0f2f5;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.background-decor {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  
  .circle {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.6;
  }
  
  .circle-1 {
    width: 400px;
    height: 400px;
    background: #667eea;
    top: -100px;
    right: -100px;
  }
  
  .circle-2 {
    width: 500px;
    height: 500px;
    background: #764ba2;
    bottom: -150px;
    left: -150px;
  }
}

.register-card {
  width: 450px;
  border-radius: 20px;
  padding: 40px 20px;
  z-index: 10;
  border: none;
  
  &.glass-effect {
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(15px);
    border: 1px solid rgba(255, 255, 255, 0.4);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }
}

.register-header {
  text-align: center;
  margin-bottom: 40px;
  
  .title {
    font-size: 28px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0;
    background: linear-gradient(to right, #667eaf, #764ba2);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  .subtitle {
    margin-top: 8px;
    font-size: 16px;
    color: #606266;
  }
}

.premium-input {
  :deep(.el-input__wrapper) {
    box-shadow: 0 0 0 1px #dcdfe6 inset;
    padding: 8px 15px;
    border-radius: 12px;
    transition: all 0.3s;
    
    &:hover {
      box-shadow: 0 0 0 1px #667eea inset;
    }
    
    &.is-focus {
      box-shadow: 0 0 0 1px #667eea inset !important;
    }
  }
}

.premium-select {
  :deep(.el-input__wrapper) {
    padding: 8px 15px;
    border-radius: 12px;
  }
}

.register-btn {
  width: 100%;
  height: 50px;
  font-size: 18px;
  font-weight: 600;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  transition: transform 0.3s;
  margin-top: 8px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 7px 14px rgba(118, 75, 162, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
}

.register-footer {
  text-align: center;
  margin-top: 30px;
  color: #606266;
  font-size: 14px;
  
  span {
    margin-right: 8px;
  }
  
  .login-link {
    color: var(--el-color-primary);
    text-decoration: none;
    cursor: pointer;
    user-select: none;
    &:hover {
      color: var(--el-color-primary-light-3);
    }
  }
}
</style>
