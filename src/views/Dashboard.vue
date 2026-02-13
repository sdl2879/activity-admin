<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6">
        <div class="stat-card card-blue">
          <div class="stat-icon">
            <el-icon :size="40"><Calendar /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalActivities || 0 }}</div>
            <div class="stat-title">活动总数</div>
          </div>
          <div class="stat-trend">
            <el-icon><TrendCharts /></el-icon>
            <span>总计</span>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card card-green">
          <div class="stat-icon">
            <el-icon :size="40"><CircleCheck /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.publishedActivities || 0 }}</div>
            <div class="stat-title">已发布活动</div>
          </div>
          <div class="stat-trend">
            <el-icon><TrendCharts /></el-icon>
            <span>进行中</span>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card card-orange">
          <div class="stat-icon">
            <el-icon :size="40"><User /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalRegistrations || 0 }}</div>
            <div class="stat-title">报名总数</div>
          </div>
          <div class="stat-trend">
            <el-icon><TrendCharts /></el-icon>
            <span>累计</span>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card card-purple">
          <div class="stat-icon">
            <el-icon :size="40"><View /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalViews || 0 }}</div>
            <div class="stat-title">总浏览量</div>
          </div>
          <div class="stat-trend">
            <el-icon><TrendCharts /></el-icon>
            <span>热度</span>
          </div>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="24">
        <el-card class="welcome-card" shadow="hover">
          <div class="welcome-content">
            <div class="welcome-text">
              <h2>欢迎使用校园活动管理系统</h2>
              <p>智能推荐 · 高效管理 · 数据驱动</p>
            </div>
            <div class="quick-actions">
              <el-button type="primary" @click="$router.push('/activities/create')">
                <el-icon><Plus /></el-icon>
                创建活动
              </el-button>
              <el-button @click="$router.push('/audit')">
                <el-icon><Document /></el-icon>
                审核活动
              </el-button>
              <el-button @click="$router.push('/statistics')">
                <el-icon><DataAnalysis /></el-icon>
                查看统计
              </el-button>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="12">
        <el-card shadow="hover" class="chart-card">
          <div class="card-header">
            <div class="header-title">
              <el-icon :size="20"><PieChart /></el-icon>
              <span>活动分类统计</span>
            </div>
          </div>
          <div ref="pieChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover" class="chart-card">
          <div class="card-header">
            <div class="header-title">
              <el-icon :size="20"><TrendCharts /></el-icon>
              <span>活动发布趋势（最近7天）</span>
            </div>
          </div>
          <div ref="trendChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="24">
        <el-card shadow="hover" class="table-card">
          <div class="card-header">
            <div class="header-title">
              <el-icon :size="20"><List /></el-icon>
              <span>最新活动</span>
            </div>
            <el-button type="primary" link @click="$router.push('/activities')">
              查看全部
              <el-icon><ArrowRight /></el-icon>
            </el-button>
          </div>
          <el-table 
            :data="recentActivities"
            :header-cell-style="{ background: '#fafafa', color: '#333', fontWeight: '600' }"
            stripe
          >
            <el-table-column prop="title" label="活动标题" min-width="200" show-overflow-tooltip />
            <el-table-column prop="category" label="分类" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="getCategoryType(row.category)" size="small">
                  {{ row.category }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="startTime" label="开始时间" width="180" align="center" />
            <el-table-column prop="status" label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="getStatusType(row.status)" size="small">
                  {{ getStatusText(row.status) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="viewCount" label="浏览量" width="100" align="center">
              <template #default="{ row }">
                <el-tag type="info" effect="plain" size="small">
                  {{ row.viewCount }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150" align="center">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="$router.push(`/activities/${row.id}`)">
                  查看详情
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="8">
        <el-card shadow="hover" class="mini-stat-card">
          <div class="mini-stat-header">
            <el-icon :size="24" color="#67C23A"><CircleCheck /></el-icon>
            <span>待审核活动</span>
          </div>
          <div class="mini-stat-value">{{ pendingActivities || 0 }}</div>
          <div class="mini-stat-footer">
            <el-icon><Clock /></el-icon>
            <span>需要尽快处理</span>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover" class="mini-stat-card">
          <div class="mini-stat-header">
            <el-icon :size="24" color="#409EFF"><Loading /></el-icon>
            <span>进行中活动</span>
          </div>
          <div class="mini-stat-value">{{ ongoingActivities || 0 }}</div>
          <div class="mini-stat-footer">
            <el-icon><TrendCharts /></el-icon>
            <span>当前活跃</span>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover" class="mini-stat-card">
          <div class="mini-stat-header">
            <el-icon :size="24" color="#E6A23C"><Star /></el-icon>
            <span>热门活动</span>
          </div>
          <div class="mini-stat-value">{{ hotActivitiesCount || 0 }}</div>
          <div class="mini-stat-footer">
            <el-icon><View /></el-icon>
            <span>浏览量>100</span>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'
import { Calendar, CircleCheck, User, TrendCharts, Plus, Document, DataAnalysis, View, PieChart, List, ArrowRight, Clock, Loading, Star } from '@element-plus/icons-vue'
import { getStatistics, getCategoryStatistics, getActivityTrend, getActivityList } from '../api/activity'

const router = useRouter()
const stats = ref({})
const pieChartRef = ref()
const trendChartRef = ref()
const recentActivities = ref([])
const pendingActivities = ref(0)
const ongoingActivities = ref(0)
const hotActivitiesCount = ref(0)

const getCategoryType = (category) => {
  const types = {
    '学术': 'primary',
    '文体': 'success',
    '志愿': 'warning',
    '社团': 'danger'
  }
  return types[category] || ''
}

const getStatusType = (status) => {
  const types = {
    0: 'info',
    1: 'warning',
    2: 'success',
    3: 'primary',
    4: 'info',
    5: 'danger'
  }
  return types[status] || ''
}

const getStatusText = (status) => {
  const texts = {
    0: '草稿',
    1: '待审核',
    2: '已发布',
    3: '进行中',
    4: '已结束',
    5: '已取消'
  }
  return texts[status] || '未知'
}

onMounted(async () => {
  try {
    stats.value = await getStatistics()
    
    const categoryData = await getCategoryStatistics()
    const trendData = await getActivityTrend(7)
    const allActivities = await getActivityList({ pageNum: 1, pageSize: 10 })
    
    recentActivities.value = allActivities.list || []
    
    const activities = await getActivityList({ pageNum: 1, pageSize: 100 })
    const allActivityList = activities.list || []
    pendingActivities.value = allActivityList.filter(a => a.status === 1).length
    ongoingActivities.value = allActivityList.filter(a => a.status === 3).length
    hotActivitiesCount.value = allActivityList.filter(a => a.viewCount > 100).length
    
    stats.value.totalViews = allActivityList.reduce((sum, a) => sum + (a.viewCount || 0), 0)
    
    const pieChart = echarts.init(pieChartRef.value)
    const trendChart = echarts.init(trendChartRef.value)
    
    const colors = ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de']
    
    pieChart.setOption({
      color: colors,
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
      },
      legend: {
        top: '5%',
        left: 'center',
        textStyle: {
          fontSize: 12
        }
      },
      series: [{
        name: '活动分类',
        type: 'pie',
        radius: ['40%', '65%'],
        center: ['50%', '60%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: true,
          fontSize: 12,
          formatter: '{b}\n{c} 个'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold'
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        },
        data: categoryData.map(item => ({
          value: item.count,
          name: item.category
        }))
      }]
    })
    
    trendChart.setOption({
      color: ['#5470c6'],
      tooltip: {
        trigger: 'axis',
        formatter: '{b}<br/>活动数量: {c}'
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: trendData.map(item => item.date),
        axisLabel: {
          fontSize: 11
        }
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          fontSize: 11
        }
      },
      series: [{
        name: '活动数量',
        type: 'line',
        smooth: true,
        data: trendData.map(item => item.count),
        areaStyle: {
          opacity: 0.3
        },
        itemStyle: {
          borderRadius: 5
        },
        lineStyle: {
          width: 3
        }
      }]
    })
    
    window.addEventListener('resize', () => {
      pieChart.resize()
      trendChart.resize()
    })
  } catch (error) {
    console.error(error)
  }
})
</script>

<style scoped>
.dashboard {
  animation: fadeIn 0.5s;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--card-color-1), var(--card-color-2));
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.card-blue {
  --card-color-1: #409EFF;
  --card-color-2: #66b1ff;
}

.card-green {
  --card-color-1: #67C23A;
  --card-color-2: #85ce61;
}

.card-orange {
  --card-color-1: #E6A23C;
  --card-color-2: #ebb563;
}

.card-purple {
  --card-color-1: #9C27B0;
  --card-color-2: #BA68C8;
}

.stat-icon {
  width: 70px;
  height: 70px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--card-color-1), var(--card-color-2));
  color: white;
  flex-shrink: 0;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #333;
  line-height: 1;
  margin-bottom: 8px;
}

.stat-title {
  font-size: 14px;
  color: #999;
}

.stat-trend {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #67C23A;
  padding: 4px 12px;
  background: #f0f9ff;
  border-radius: 20px;
}

.welcome-card {
  border-radius: 12px;
  overflow: hidden;
}

.welcome-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  color: white;
}

.welcome-text h2 {
  font-size: 24px;
  margin-bottom: 8px;
  font-weight: 600;
}

.welcome-text p {
  font-size: 14px;
  opacity: 0.9;
}

.quick-actions {
  display: flex;
  gap: 12px;
}

.quick-actions .el-button {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  backdrop-filter: blur(10px);
}

.quick-actions .el-button:hover {
  background: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
}

.quick-actions .el-button.is-type-primary {
  background: white;
  color: #667eea;
  border: none;
}

.quick-actions .el-button.is-type-primary:hover {
  background: #f5f5f5;
}

.chart-card,
.table-card {
  border-radius: 12px;
  overflow: hidden;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.chart-container {
  width: 100%;
  height: 300px;
}

.mini-stat-card {
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s;
}

.mini-stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.mini-stat-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
}

.mini-stat-value {
  font-size: 36px;
  font-weight: bold;
  color: #333;
  line-height: 1;
  margin-bottom: 12px;
}

.mini-stat-footer {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #999;
}

:deep(.el-table) {
  border-radius: 8px;
}

:deep(.el-table__row) {
  transition: all 0.3s;
}

:deep(.el-table__row:hover) {
  background: #f5f7fa !important;
}
</style>
