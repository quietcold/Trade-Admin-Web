<template>
  <div class="dashboard-container">
    <!-- 欢迎区域 -->
    <div class="welcome-section">
      <div class="welcome-content">
        <h1>欢迎回来，{{ adminStore.adminInfo?.realName || adminStore.adminInfo?.username }}</h1>
        <p>闲置交易平台管理系统</p>
      </div>
      <div class="welcome-time">
        <el-icon :size="20"><Clock /></el-icon>
        <span>{{ currentTime }}</span>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-section">
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
            <el-icon :size="32"><User /></el-icon>
          </div>
          <div class="stat-info">
            <p class="stat-label">用户总数</p>
            <p class="stat-value">--</p>
            <p class="stat-desc">暂未接入统计</p>
          </div>
        </div>
      </el-card>

      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
            <el-icon :size="32"><Goods /></el-icon>
          </div>
          <div class="stat-info">
            <p class="stat-label">商品总数</p>
            <p class="stat-value">--</p>
            <p class="stat-desc">暂未接入统计</p>
          </div>
        </div>
      </el-card>

      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
            <el-icon :size="32"><ChatDotRound /></el-icon>
          </div>
          <div class="stat-info">
            <p class="stat-label">评论总数</p>
            <p class="stat-value">--</p>
            <p class="stat-desc">暂未接入统计</p>
          </div>
        </div>
      </el-card>

      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
            <el-icon :size="32"><Grid /></el-icon>
          </div>
          <div class="stat-info">
            <p class="stat-label">分类总数</p>
            <p class="stat-value">--</p>
            <p class="stat-desc">暂未接入统计</p>
          </div>
        </div>
      </el-card>
    </div>

    <!-- 功能入口 -->
    <div class="modules-section">
      <h2 class="section-title">
        <el-icon><Menu /></el-icon>
        功能模块
      </h2>
      
      <div class="modules-grid">
        <!-- 用户管理 -->
        <el-card class="module-card" shadow="hover" @click="navigateTo('/users')">
          <div class="module-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
            <el-icon :size="40"><User /></el-icon>
          </div>
          <h3 class="module-title">用户管理</h3>
          <p class="module-desc">查看用户列表、封禁/解封用户</p>
          <div class="module-features">
            <el-tag size="small" type="info">用户列表</el-tag>
            <el-tag size="small" type="info">用户详情</el-tag>
            <el-tag size="small" type="info">封禁管理</el-tag>
          </div>
        </el-card>

        <!-- 商品管理 -->
        <el-card class="module-card" shadow="hover" @click="navigateTo('/goods')">
          <div class="module-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
            <el-icon :size="40"><Goods /></el-icon>
          </div>
          <h3 class="module-title">商品管理</h3>
          <p class="module-desc">查看商品信息、违规下架、恢复商品</p>
          <div class="module-features">
            <el-tag size="small" type="warning">商品列表</el-tag>
            <el-tag size="small" type="warning">违规下架</el-tag>
            <el-tag size="small" type="warning">商品搜索</el-tag>
          </div>
        </el-card>

        <!-- 评论管理 -->
        <el-card class="module-card" shadow="hover" @click="navigateTo('/comments')">
          <div class="module-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
            <el-icon :size="40"><ChatDotRound /></el-icon>
          </div>
          <h3 class="module-title">评论管理</h3>
          <p class="module-desc">查看评论内容、删除违规评论</p>
          <div class="module-features">
            <el-tag size="small" type="primary">评论列表</el-tag>
            <el-tag size="small" type="primary">违规删除</el-tag>
            <el-tag size="small" type="primary">评论恢复</el-tag>
          </div>
        </el-card>

        <!-- 分类管理 -->
        <el-card class="module-card" shadow="hover" @click="navigateTo('/categories')">
          <div class="module-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
            <el-icon :size="40"><Grid /></el-icon>
          </div>
          <h3 class="module-title">分类管理</h3>
          <p class="module-desc">创建分类、编辑分类、排序管理</p>
          <div class="module-features">
            <el-tag size="small" type="success">分类列表</el-tag>
            <el-tag size="small" type="success">创建分类</el-tag>
            <el-tag size="small" type="success">排序管理</el-tag>
          </div>
        </el-card>
      </div>
    </div>

    <!-- 快捷操作 -->
    <div class="quick-actions-section">
      <h2 class="section-title">
        <el-icon><Lightning /></el-icon>
        快捷操作
      </h2>
      
      <div class="actions-grid">
        <el-button 
          type="primary" 
          :icon="Search" 
          size="large"
          @click="navigateTo('/goods')"
        >
          搜索商品
        </el-button>
        <el-button 
          type="success" 
          :icon="Plus" 
          size="large"
          @click="navigateTo('/categories')"
        >
          添加分类
        </el-button>
        <el-button 
          type="warning" 
          :icon="View" 
          size="large"
          @click="navigateTo('/users')"
        >
          查看用户
        </el-button>
        <el-button 
          type="info" 
          :icon="ChatDotRound" 
          size="large"
          @click="navigateTo('/comments')"
        >
          查看评论
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import { 
  User, 
  Goods, 
  ChatDotRound, 
  Grid, 
  Clock,
  Menu,
  Lightning,
  Search,
  Plus,
  View
} from '@element-plus/icons-vue'

const router = useRouter()
const adminStore = useAdminStore()

const currentTime = ref('')

// 更新当前时间
const updateTime = () => {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const date = String(now.getDate()).padStart(2, '0')
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  const weekday = weekdays[now.getDay()]
  
  currentTime.value = `${year}-${month}-${date} ${weekday} ${hours}:${minutes}:${seconds}`
}

// 导航到指定页面
const navigateTo = (path) => {
  router.push(path)
}

let timer = null

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style scoped>
.dashboard-container {
  max-width: 1400px;
  margin: 0 auto;
}

/* 欢迎区域 */
.welcome-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 32px;
  color: white;
  margin-bottom: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.welcome-content h1 {
  font-size: 28px;
  font-weight: 600;
  margin: 0 0 8px 0;
}

.welcome-content p {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

.welcome-time {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  opacity: 0.95;
}

/* 统计卡片 */
.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.stat-card {
  cursor: pointer;
  transition: all 0.3s;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
}

.stat-info {
  flex: 1;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin: 0 0 8px 0;
}

.stat-value {
  font-size: 28px;
  font-weight: 600;
  color: #333;
  margin: 0 0 4px 0;
}

.stat-desc {
  font-size: 12px;
  color: #999;
  margin: 0;
}

/* 功能模块 */
.modules-section {
  margin-bottom: 32px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0 0 20px 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.modules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.module-card {
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
  padding: 8px;
}

.module-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
}

.module-icon {
  width: 80px;
  height: 80px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin: 0 auto 16px;
}

.module-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.module-desc {
  font-size: 14px;
  color: #666;
  margin: 0 0 16px 0;
  line-height: 1.5;
}

.module-features {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

/* 快捷操作 */
.quick-actions-section {
  margin-bottom: 32px;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.actions-grid .el-button {
  height: 56px;
  font-size: 15px;
}
</style>
