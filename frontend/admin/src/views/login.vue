<template>
  <div class="login-container">
    <div class="background-decor">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
    </div>
    
    <el-card class="login-card glass-effect">
      <div class="login-header">
        <h2 class="title">期刊稿件管理系统</h2>
        <p class="subtitle">管理后台登录</p>
      </div>
      
      <el-form :model="loginForm" :rules="rules" ref="loginRef" label-position="top">
        <el-form-item prop="username" label="用户名">
          <el-input 
            v-model="loginForm.username" 
            placeholder="请输入用户名"
            prefix-icon="User"
            class="premium-input"
          />
        </el-form-item>
        
        <el-form-item prop="password" label="密码">
          <el-input 
            v-model="loginForm.password" 
            type="password" 
            placeholder="请输入密码"
            prefix-icon="Lock"
            show-password
            class="premium-input"
          />
        </el-form-item>
        
        <el-form-item prop="role" label="角色">
          <el-select v-model="loginForm.role" placeholder="请选择角色" style="width: 100%" class="premium-select">
            <el-option label="管理员" value="管理员" />
            <el-option label="编辑" value="编辑" />
            <el-option label="专家" value="专家" />
            <el-option label="作者" value="作者" />
          </el-select>
        </el-form-item>
        
        <div class="login-options">
          <el-checkbox v-model="rememberMe">记住我</el-checkbox>
          <el-link type="primary" :underline="never">忘记密码？</el-link>
        </div>
        
        <el-button 
          type="primary" 
          class="login-btn" 
          :loading="loading" 
          @click="handleLogin"
        >
          登 录
        </el-button>
      </el-form>
      
      <div class="login-footer">
        <span>还没有账号？</span>
        <router-link to="/register" class="register-link">立即注册</router-link>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { login } from '@/utils/api'

const router = useRouter()
const loginRef = ref(null)
const loading = ref(false)
const rememberMe = ref(false)

const loginForm = reactive({
  username: 'admin',
  password: '123',
  role: '管理员'
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }]
}

const handleLogin = async () => {
  if (!loginRef.value) return
  
  await loginRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        const res = await login({
          username: loginForm.username,
          password: loginForm.password
        })
        // 保存 token 和用户信息
        localStorage.setItem('token', res.token)
        localStorage.setItem('username', loginForm.username)
        localStorage.setItem('role', loginForm.role)
        ElMessage.success('登录成功')
        router.push('/')
      } catch (e) {
        // 错误已在 axios 拦截器中处理
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style scoped lang="scss">
.login-container {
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

.login-card {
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

.login-header {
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

.login-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.login-btn {
  width: 100%;
  height: 50px;
  font-size: 18px;
  font-weight: 600;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  transition: transform 0.3s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 7px 14px rgba(118, 75, 162, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
}

.login-footer {
  text-align: center;
  margin-top: 30px;
  color: #606266;
  font-size: 14px;
  
  span {
    margin-right: 8px;
  }
  
  .register-link {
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
