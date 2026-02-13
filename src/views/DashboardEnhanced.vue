<template>
  <div class="dashboard-enhanced">
    <!-- 核心统计卡片 -->
    <el-row :gutter="20" class="stat-cards">
      <el-col :span="6">
        <div class="stat-card card-blue">
          <div class="stat-icon">
            <el-icon :size="40"><Calendar /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalActivities || 0 }}</div>
            <div class="stat-title">活动总数</div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card card-green">
          <div class="stat-icon">
            <el-icon :size="40"><User /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalUsers || 0 }}</div>
            <div class="stat-title">用户总数</div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card card-orange">
          <div class="stat-icon">
            <el-icon :size="40"><CircleCheck /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalCheckIns || 0 }}</div>
            <div class="stat-title">签到总数</div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card card-purple">
          <div class="stat-icon">
            <el-icon :size="40"><ChatDotRound /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalFeedbacks || 0 }}</div>
            <div class="stat-title">反馈总数</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 新增功能统计 -->
    <el-row :gutter="20" class="feature-cards">
      <el-col :span="8">
        <el-card shadow="hover" class="feature-card">
          <div class="feature-header">
            <el-icon :size="24" color="#409EFF"><PriceTag /></el-icon>
            <span class="feature-title">标签统计</span>
          </div>
          <div class="feature-content">
            <div class="feature-item">
              <span class="label">标签总数</span>
              <span class="value">{{ tagStats.total || 0 }}</span>
            </div>
            <div class="feature-item">
              <span class="label">启用标签</span>
              <span class="value">{{ tagStats.active || 0 }}</span>
            </div>
            <div class="feature-item">
              <span class="label">最热标签</span>
              <span class="value">{{ tagStats.hottest || '-' }}</span>
            </div>
          </div>
          <el-button type="primary" link @click="$router.push('/tags')">
            查看详情 <el-icon><ArrowRight /></el-icon>
          </el-button>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card shadow="hover" class="feature-card">
          <div class="feature-header">
            <el-icon :size="24" color="#67C23A"><Document /></el-icon>
            <span class="feature-title">系统日志</span>
          </div>
          <div class="feature-content">
            <div class="feature-item">
              <span class="label">今日操作</span>
              <span class="value">{{ logStats.today || 0 }}</span>
            </div>
            <div class="feature-item">
              <span class="label">本周操作</span>
              <span class="value">{{ logStats.week || 0 }}</span>
            </div>
            <div class="feature-item">
              <span class="label">活跃用户</span>
              <span class="value">{{ logStats.activeUsers || 0 }}</span>
            </div>
          </div>
          <el-button type="success" link @click="$router.push('/logs')">
            查看详情 <el-icon><ArrowRight /></el-icon>
          </el-button>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card shadow="hover" class="feature-card">
          <div class="feature-header">
            <el-icon :size="24" color="#E6A23C"><TrendCharts /></el-icon>
            <span class="feature-title">用户行为</span>
          </div>
          <div class="feature-content">
            <div class="feature-item">
              <span class="label">浏览次数</span>
              <span class="value">{{ behaviorStats.views || 0 }}</span>
            </div>
            <div class="feature-item">
              <span class="label">点击次数</span>
              <span class="value">{{ behaviorStats.clicks || 0 }}</span>
            </div>
            <div class="feature-item">
              <span class="label">分享次数</span>
              <span class="value">{{ behaviorStats.shares || 0 }}</span>
            </div>
          </div>
          <el-button type="warning" link @click="$router.push('/statistics')">
            查看详情 <el-icon><ArrowRight /></el-icon>
          </el-button>
        </el-card>
      </el-col>
    </el-row>

    <!-- 快捷操作 -->
    <el-card shadow="hover" class="quick-actions">
      <h3>快捷操作</h3>
      <el-row :gutter="20">
        <el-col :span="6">
          <div class="action-item" @click="$router.push('/activities/create')">
            <el-icon :size="32" color="#409EFF"><Plus /></el-icon>
            <span>创建活动</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="action-item" @click="$router.push('/audit')">
            <el-icon :size="32" color="#67C23A"><CircleCheck /></el-icon>
            <span>活动审核</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="action-item" @click="$router.push('/tags')">
            <el-icon :size="32" color="#E6A23C"><PriceTag /></el-icon>
            <span>标签管理</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="action-item" @click="$router.push('/statistics')">
            <el-icon :size="32" color="#F56C6C"><TrendCharts /></el-icon>
            <span>数据统计</span>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Calendar, User, CircleCheck, ChatDotRound, PriceTag, Document, TrendCharts, Plus, ArrowRight } from '@element-plus/icons-vue'
import { getStatistics } from '../api/activity'

const stats = ref({
  totalActivities: 0,
  totalUsers: 0,
  totalCheckIns: 0,
  totalFeedbacks: 0
})

const tagStats = ref({
  total: 0,
  active: 0,
  hottest: '-'
})

const logStats = ref({
  today: 0,
  week: 0,
  activeUsers: 0
})

const behaviorStats = ref({
  views: 0,
  clicks: 0,
  shares: 0
})

const loadData = async () => {
  try {
    const res = await getStatistics()
    stats.value = res
    
    // 模拟其他统计数据（实际应该从后端获取）
    tagStats.value = {
      total: 13,
      active: 13,
      hottest: '社团招新'
    }
    
    logStats.value = {
      today: 156,
      week: 892,
      activeUsers: 45
    }
    
    behaviorStats.value = {
      views: 1234,
      clicks: 567,
      shares: 89
    }
  } catch (error) {
    console.error('加载数据失败', error)
  }
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.dashboard-enhanced {
  padding: 20px;
}

.stat-cards {
  margin-bottom: 20px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 20px rgba(0,0,0,0.12);
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
}

.card-blue::before { background: linear-gradient(90deg, #409EFF, #66B1FF); }
.card-green::before { background: linear-gradient(90deg, #67C23A, #85CE61); }
.card-orange::before { background: linear-gradient(90deg, #E6A23C, #EEBE77); }
.card-purple::before { background: linear-gradient(90deg, #9C27B0, #BA68C8); }

.stat-icon {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
}

.card-blue .stat-icon { background: rgba(64, 158, 255, 0.1); color: #409EFF; }
.card-green .stat-icon { background: rgba(103, 194, 58, 0.1); color: #67C23A; }
.card-orange .stat-icon { background: rgba(230, 162, 60, 0.1); color: #E6A23C; }
.card-purple .stat-icon { background: rgba(156, 39, 176, 0.1); color: #9C27B0; }

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.stat-title {
  font-size: 14px;
  color: #999;
}

.feature-cards {
  margin-bottom: 20px;
}

.feature-card {
  height: 100%;
}

.feature-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.feature-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.feature-content {
  margin-bottom: 20px;
}

.feature-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px dashed #f0f0f0;
}

.feature-item:last-child {
  border-bottom: none;
}

.feature-item .label {
  color: #666;
  font-size: 14px;
}

.feature-item .value {
  color: #333;
  font-size: 18px;
  font-weight: bold;
}

.quick-actions h3 {
  margin-bottom: 20px;
  color: #333;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 30px;
  background: #f8f9fa;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.action-item:hover {
  background: #e9ecef;
  transform: translateY(-2px);
}

.action-item span {
  font-size: 14px;
  color: #666;
  font-weight: 500;
}
</style>
