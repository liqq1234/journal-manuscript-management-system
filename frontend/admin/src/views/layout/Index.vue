<template>
  <el-container class="layout-wrapper">
    <!-- Sidebar -->
    <el-aside :width="isCollapse ? '64px' : '240px'" class="sidebar-container glass-effect">
      <div class="logo-container">
        <span class="logo-icon">📚</span>
        <span class="logo-text" v-if="!isCollapse">稿件管理系统</span>
      </div>

      <el-menu
        :default-active="activeMenu"
        class="sidebar-menu"
        :collapse="isCollapse"
        background-color="transparent"
        text-color="#bfcbd9"
        active-text-color="#409EFF"
        router
      >
        <el-menu-item index="/home">
          <el-icon><HomeFilled /></el-icon>
          <span>首页</span>
        </el-menu-item>

        <el-sub-menu index="user" v-if="role === '管理员'">
          <template #title>
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </template>
          <el-menu-item index="/users">管理员管理</el-menu-item>
          <el-menu-item index="/zuozhe">作者列表</el-menu-item>
          <el-menu-item index="/zhuanjia">专家列表</el-menu-item>
          <el-menu-item index="/bianji">编辑列表</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="manuscript" v-if="hasPermission(['编辑', '专家', '作者'])">
          <template #title>
            <el-icon><Document /></el-icon>
            <span>稿件管理</span>
          </template>
          <el-menu-item index="/gaojianxinxi" v-if="hasPermission(['编辑', '作者'])">稿件信息</el-menu-item>
          <el-menu-item index="/gerengaojian" v-if="hasPermission(['作者'])">个人稿件</el-menu-item>
          <el-menu-item index="/fenpeixinxi" v-if="hasPermission(['编辑', '专家'])">分配信息</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="news" v-if="hasPermission(['编辑'])">
          <template #title>
            <el-icon><Reading /></el-icon>
            <span>内容管理</span>
          </template>
          <el-menu-item index="/news">公告信息</el-menu-item>
          <el-menu-item index="/messages">留言反馈</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="system" v-if="role === '管理员' || role === '编辑'">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>系统管理</span>
          </template>
          <el-menu-item index="/leibie">类别管理</el-menu-item>
          <el-menu-item index="/config">轮播图配置</el-menu-item>
          <el-menu-item index="/storeup" v-if="role === '管理员'">收藏管理</el-menu-item>
          <el-menu-item index="/discussgaojianxinxi" style="display: none;">稿件评论</el-menu-item>
        </el-sub-menu>

        <el-menu-item index="/center">
          <el-icon><UserFilled /></el-icon>
          <span>个人中心</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container class="main-container">
      <!-- Header -->
      <el-header class="header-container glass-effect">
        <div class="header-left">
          <el-icon class="collapse-icon" @click="isCollapse = !isCollapse">
            <component :is="isCollapse ? 'Expand' : 'Fold'" />
          </el-icon>
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item v-if="route.meta.title">{{ route.meta.title }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>

        <div class="header-right">
          <el-dropdown trigger="click">
            <div class="user-info">
              <el-avatar :size="32" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
              <span class="username">{{ username }}</span>
              <el-tag size="small" type="info" class="role-tag">{{ role }}</el-tag>
              <el-icon><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="$router.push('/center')">个人中心</el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- Main Content -->
      <el-main class="content-wrapper">
        <router-view v-slot="{ Component }">
          <transition name="fade-transform" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const isCollapse = ref(false)
const role = ref('')
const username = ref('')

onMounted(() => {
  role.value = localStorage.getItem('role') || '管理员'
  username.value = localStorage.getItem('username') || '未知用户'
})

const activeMenu = computed(() => route.path)

// 权限判断函数
const hasPermission = (allowedRoles) => {
  // 原本：if (role.value === '管理员') return true
  // 现在：不再让管理员无条件通过所有模块，实现权责分离
  return allowedRoles.includes(role.value)
}

const handleLogout = () => {
  ElMessageBox.confirm('确定退出系统吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('username')
    ElMessage.success('退出成功')
    router.push('/login')
  })
}
</script>

<style scoped lang="scss">
.layout-wrapper {
  height: 100vh;
  background: #f5f7fa;
}

.sidebar-container {
  height: 100%;
  transition: width 0.3s;
  z-index: 1001;
  overflow: hidden;
  background: #001529;

  &.glass-effect {
    background: #001529;
    border-right: none;
    box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);
  }
}

.logo-container {
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  color: #fff;
  font-weight: bold;
  font-size: 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  .logo-icon {
    font-size: 24px;
  }

  .logo-text {
    white-space: nowrap;
    margin-left: 8px;
  }
}

.sidebar-menu {
  border-right: none;

  :deep(.el-menu-item), :deep(.el-sub-menu__title) {
    &:hover {
      background-color: rgba(255, 255, 255, 0.05) !important;
    }
  }

  :deep(.el-menu-item.is-active) {
    background-color: #409EFF !important;
    color: #fff !important;
    border-radius: 4px;
    margin: 4px;
    height: 48px;
    line-height: 48px;
  }
}

.main-container {
  overflow: hidden;
}

.header-container {
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  z-index: 999;
}

.header-left {
  display: flex;
  align-items: center;

  .collapse-icon {
    font-size: 20px;
    cursor: pointer;
    margin-right: 20px;
    color: #606266;

    &:hover {
      color: #409EFF;
    }
  }
}

.header-right {
  display: flex;
  align-items: center;

  .user-info {
    display: flex;
    align-items: center;
    cursor: pointer;
    gap: 8px;
    padding: 0 8px;
    border-radius: 4px;
    transition: all 0.3s;

    &:hover {
      background: rgba(0, 0, 0, 0.025);
    }

    .username {
      font-size: 14px;
      color: #606266;
    }
  }
}

.content-wrapper {
  padding: 20px;
  background: #f0f2f5;
  overflow-y: auto;
}

/* fade-transform */
.fade-transform-leave-active,
.fade-transform-enter-active {
  transition: all 0.5s;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
