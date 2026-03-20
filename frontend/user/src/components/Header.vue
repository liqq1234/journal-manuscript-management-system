<template>
  <div class="header">
    <div class="header-main">
      <div class="logo">
        <h1>网上期刊稿件管理系统</h1>
      </div>
      <div class="nav">
        <router-link to="/">首页</router-link>
        <router-link to="/manuscript">稿件信息</router-link>
        <router-link to="/category" v-if="role === '管理员' || role === '编辑'">稿件类别</router-link>
        <router-link to="/news">公告信息</router-link>
        <router-link to="/expert" v-if="role === '管理员'">审稿专家</router-link>
        <router-link to="/assignment" v-if="role === '专家'">审稿任务</router-link>
      </div>
      <div class="user-area">
        <template v-if="username">
          <span class="welcome">欢迎，{{ username }} ({{ role }})</span>
          <el-dropdown @command="handleCommand">
            <span class="el-dropdown-link">
              个人中心<i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="center">个人中心</el-dropdown-item>
              <el-dropdown-item command="personal" v-if="role === '作者'">我的投稿</el-dropdown-item>
              <el-dropdown-item command="assignment" v-if="role === '专家'">我的评审</el-dropdown-item>
              <el-dropdown-item command="messages">我的消息</el-dropdown-item>
              <el-dropdown-item divided command="admin" v-if="role === '管理员' || role === '编辑'">进入后台</el-dropdown-item>
              <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
        <template v-else>
          <router-link to="/login" class="login-btn">登录</router-link>
          <router-link to="/register" class="register-btn">注册</router-link>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import { getUserInfo, logout } from '@/api/user'

export default {
  name: 'Header',
  data() {
    return {
      username: '',
      role: ''
    }
  },
  mounted() {
    this.username = localStorage.getItem('username') || ''
    this.role = localStorage.getItem('role') || ''
    this.getUserInfo()
  },
  methods: {
    async getUserInfo() {
      try {
        const res = await getUserInfo()
        if (res.data && res.data.username) {
          this.username = res.data.username
          this.role = res.data.role
          localStorage.setItem('role', this.role)
        }
      } catch (e) {
        this.username = localStorage.getItem('username') || ''
        this.role = localStorage.getItem('role') || ''
      }
    },
    async handleCommand(command) {
      if (command === 'logout') {
        try {
          await logout()
        } catch (e) {}
        localStorage.removeItem('token')
        localStorage.removeItem('username')
        this.username = ''
        this.$message.success('退出登录成功')
        this.$router.push('/login')
      } else if (command === 'center') {
        this.$router.push('/center').catch(() => {})
      } else if (command === 'personal') {
        this.$router.push('/personal').catch(() => {})
      } else if (command === 'messages') {
        this.$router.push('/messages').catch(() => {})
      } else if (command === 'assignment') {
        this.$router.push('/assignment').catch(() => {})
      } else if (command === 'admin') {
        window.open('http://localhost:8085', '_blank')
      }
    }
  }
}
</script>

<style scoped>
.header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.header-main {
  width: 1200px;
  margin: 0 auto;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.logo h1 {
  font-size: 20px;
  color: #409eff;
  font-weight: bold;
}

.nav {
  display: flex;
  gap: 30px;
}

.nav a {
  color: #333;
  font-size: 15px;
  transition: color 0.3s;
}

.nav a:hover,
.nav a.router-link-active {
  color: #409eff;
}

.user-area {
  display: flex;
  align-items: center;
  gap: 15px;
}

.welcome {
  color: #666;
  font-size: 14px;
}

.login-btn,
.register-btn {
  padding: 6px 16px;
  border-radius: 4px;
  font-size: 14px;
}

.login-btn {
  color: #409eff;
  border: 1px solid #409eff;
}

.register-btn {
  background: #409eff;
  color: #fff;
}

.el-dropdown-link {
  cursor: pointer;
  color: #409eff;
}
</style>
