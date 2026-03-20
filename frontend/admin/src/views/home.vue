<template>
  <div class="home-container">
    <el-row :gutter="20">
      <el-col :span="6" v-for="item in statCards" :key="item.title">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon" :style="{ backgroundColor: item.color }">
              <el-icon><component :is="item.icon" /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-title">{{ item.title }}</div>
              <div class="stat-value">{{ item.value }}</div>
            </div>
          </div>
          <div class="stat-footer">
            <span class="trend" :class="item.trend != null && item.trend > 0 ? 'up' : item.trend != null && item.trend < 0 ? 'down' : ''">
              {{ item.trend != null ? (item.trend > 0 ? '+' : '') + item.trend + '%' : '-' }}
            </span>
            <span class="footer-text">相比上月</span>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="mt-20">
      <el-col :span="16">
        <el-card class="chart-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>稿件投递趋势</span>
              <el-radio-group v-model="chartTime" size="small">
                <el-radio-button value="week">本周</el-radio-button>
                <el-radio-button value="month">本月</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div class="chart-placeholder">
            <div class="real-chart" v-if="chartData.length > 0">
              <div v-for="(item, idx) in chartData" :key="idx" class="bar-wrapper">
                <div class="bar" :style="{ height: item.height }">
                  <span class="bar-value">{{ item.value }}</span>
                </div>
                <span class="bar-label">{{ chartLabels[idx] }}</span>
              </div>
            </div>
            <div class="mock-chart" v-else>
              <div v-for="h in 12" :key="h" class="bar" :style="{ height: '20%' }"></div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="todo-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>待办事项</span>
              <el-button type="primary" link>查看全部</el-button>
            </div>
          </template>
          <div class="todo-list">
            <div v-for="(todo, index) in todos" :key="index" class="todo-item">
              <el-checkbox v-model="todo.done" />
              <span class="todo-text" :class="{ 'is-done': todo.done }">{{ todo.text }}</span>
              <el-tag :type="todo.tagType" size="small">{{ todo.tag }}</el-tag>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { getGaojianList, getZuozheList } from '@/utils/api'

const chartTime = ref('month')
const loading = ref(false)

// 统计卡片：从后端拉取真实数据后更新
const statCards = ref([
  { title: '总稿件数', value: '-', icon: 'Document', color: '#409EFF', trend: null },
  { title: '待审核', value: '-', icon: 'Timer', color: '#E6A23C', trend: null },
  { title: '注册作者', value: '-', icon: 'User', color: '#67C23A', trend: null },
  { title: '总访问量', value: '暂无', icon: 'View', color: '#F56C6C', trend: null }
])

// 待办：优先显示待审核稿件（真实数据），不足时用默认项
const todos = ref([
  { text: '回复用户留言反馈', done: false, tag: '普通', tagType: 'info', fromApi: false }
])

const formatNum = (n) => {
  if (n == null || n === '') return '0'
  const num = Number(n)
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k'
  return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

const loadStats = async () => {
  loading.value = true
  try {
    const [resGaojian, resPending, resZuozhe] = await Promise.all([
      getGaojianList({ page: 1, limit: 1 }),
      getGaojianList({ page: 1, limit: 1, sfsh: '否' }),
      getZuozheList({ page: 1, limit: 1 })
    ])
    const totalGaojian = resGaojian?.data?.total ?? 0
    const totalPending = resPending?.data?.total ?? 0
    const totalZuozhe = resZuozhe?.data?.total ?? 0
    statCards.value = [
      { title: '总稿件数', value: formatNum(totalGaojian), icon: 'Document', color: '#409EFF', trend: null },
      { title: '待审核', value: formatNum(totalPending), icon: 'Timer', color: '#E6A23C', trend: null },
      { title: '注册作者', value: formatNum(totalZuozhe), icon: 'User', color: '#67C23A', trend: null },
      { title: '总访问量', value: '暂无', icon: 'View', color: '#F56C6C', trend: null }
    ]
  } catch (e) {
    console.error('首页统计加载失败', e)
    statCards.value = [
      { title: '总稿件数', value: '0', icon: 'Document', color: '#409EFF', trend: null },
      { title: '待审核', value: '0', icon: 'Timer', color: '#E6A23C', trend: null },
      { title: '注册作者', value: '0', icon: 'User', color: '#67C23A', trend: null },
      { title: '总访问量', value: '暂无', icon: 'View', color: '#F56C6C', trend: null }
    ]
  } finally {
    loading.value = false
  }
}

const loadTodos = async () => {
  try {
    const res = await getGaojianList({ page: 1, limit: 5, sfsh: '否' })
    const list = res?.data?.list || []
    const fromGaojian = list.map((row) => ({
      text: `审核《${(row.mingcheng || '未命名').slice(0, 20)}${(row.mingcheng || '').length > 20 ? '…' : ''}》稿件`,
      done: false,
      tag: '待审核',
      tagType: 'warning',
      fromApi: true
    }))
    if (fromGaojian.length > 0) {
      todos.value = [...fromGaojian, { text: '回复用户留言反馈', done: false, tag: '普通', tagType: 'info', fromApi: false }]
    }
  } catch (e) {
    console.error('待办加载失败', e)
  }
}

onMounted(() => {
  loadStats()
  loadTodos()
  loadChartData()
})

// 图表数据
const chartData = ref([])
const chartLabels = ref([])

const getDateRange = (type) => {
  const now = new Date()
  const labels = []
  const dates = []
  if (type === 'week') {
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now)
      d.setDate(d.getDate() - i)
      const s = (d.getMonth() + 1) + '-' + d.getDate()
      labels.push(s)
      dates.push(d.toISOString().slice(0, 10))
    }
  } else {
    const nowMonth = now.getMonth()
    for (let i = 0; i <= nowMonth; i++) {
      const d = new Date(now.getFullYear(), i, 1)
      const s = (i + 1) + '月'
      labels.push(s)
      dates.push(d.toISOString().slice(0, 7))
    }
  }
  return { labels, dates }
}

const loadChartData = async () => {
  try {
    const { labels, dates } = getDateRange(chartTime.value)
    chartLabels.value = labels
    // 拉取较多数据以统计
    const allData = []
    let page = 1
    let hasMore = true
    while (hasMore) {
      const res = await getGaojianList({ page, limit: 100 })
      const list = res?.data?.list || []
      allData.push(...list)
      if (list.length < 100) hasMore = false
      else page++
    }
    // 按日期聚合
    const counts = dates.map(date => {
      if (chartTime.value === 'week') {
        return allData.filter(item => item.addtime && item.addtime.startsWith(date)).length
      } else {
        return allData.filter(item => item.addtime && item.addtime.startsWith(date)).length
      }
    })
    const max = Math.max(...counts, 1)
    chartData.value = counts.map(c => ({
      value: c,
      height: Math.max((c / max) * 80, 5) + '%'
    }))
  } catch (e) {
    console.error('图表加载失败', e)
    chartData.value = []
  }
}

watch(chartTime, () => {
  loadChartData()
})
</script>

<style scoped lang="scss">
.home-container {
  padding: 10px 0;
}

.mt-20 {
  margin-top: 20px;
}

.stat-card {
  border-radius: 12px;
  border: none;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-5px);
  }
  
  .stat-content {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 20px;
  }
  
  .stat-icon {
    width: 50px;
    height: 50px;
    border-radius: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 24px;
  }
  
  .stat-title {
    font-size: 14px;
    color: #909399;
    margin-bottom: 4px;
  }
  
  .stat-value {
    font-size: 24px;
    font-weight: 700;
    color: #303133;
  }
  
  .stat-footer {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    
    .trend {
      font-weight: bold;
      &.up { color: #67C23A; }
      &.down { color: #F56C6C; }
    }
    
    .footer-text {
      color: #909399;
    }
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
}

.chart-placeholder {
  height: 300px;
  display: flex;
  align-items: flex-end;
  padding: 20px;
  
  .real-chart {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: flex-end;
    gap: 10px;
    justify-content: space-around;
    
    .bar-wrapper {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      height: 100%;
      justify-content: flex-end;
      max-width: 60px;
    }
    
    .bar {
      width: 100%;
      background: linear-gradient(to top, #409EFF, #66b1ff);
      border-radius: 4px 4px 0 0;
      min-height: 4px;
      position: relative;
      transition: all 0.3s;
      
      &:hover {
        background: linear-gradient(to top, #66b1ff, #409EFF);
      }
      
      .bar-value {
        position: absolute;
        top: -20px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 12px;
        color: #606266;
        font-weight: bold;
      }
    }
    
    .bar-label {
      margin-top: 8px;
      font-size: 12px;
      color: #909399;
      white-space: nowrap;
    }
  }
  
  .mock-chart {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: flex-end;
    gap: 15px;
    
    .bar {
      flex: 1;
      background: linear-gradient(to top, #667eea, #764ba2);
      border-radius: 4px 4px 0 0;
      opacity: 0.8;
      transition: all 0.3s;
      
      &:hover {
        opacity: 1;
      }
    }
  }
}

.todo-list {
  .todo-item {
    display: flex;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #f0f2f5;
    gap: 12px;
    
    &:last-child {
      border-bottom: none;
    }
    
    .todo-text {
      flex: 1;
      font-size: 14px;
      color: #606266;
      
      &.is-done {
        text-decoration: line-through;
        color: #c0c4cc;
      }
    }
  }
}
</style>
