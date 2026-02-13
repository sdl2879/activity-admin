<template>
  <div class="statistics-page">
    <el-row :gutter="20">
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
              <span>活动状态分布</span>
            </div>
          </div>
          <div ref="statusChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="24">
        <el-card shadow="hover" class="chart-card">
          <div class="card-header">
            <div class="header-title">
              <el-icon :size="20"><TrendCharts /></el-icon>
              <span>活动发布趋势（最近30天）</span>
            </div>
          </div>
          <div ref="trendChartRef" class="chart-container-large"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="24">
        <el-card shadow="hover" class="chart-card">
          <div class="card-header">
            <div class="header-title">
              <el-icon :size="20"><DataLine /></el-icon>
              <span>活动分类详细统计</span>
            </div>
          </div>
          <div ref="barChartRef" class="chart-container-large"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="24">
        <el-card shadow="hover" class="chart-card">
          <div class="card-header">
            <div class="header-title">
              <el-icon :size="20"><DataAnalysis /></el-icon>
              <span>活动热度分析（浏览量 vs 参与人数）</span>
            </div>
          </div>
          <div ref="scatterChartRef" class="chart-container-large"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-card shadow="hover" class="table-card" style="margin-top: 20px;">
      <div class="card-header">
        <div class="header-title">
          <el-icon :size="20"><TrendCharts /></el-icon>
          <span>热门活动排行</span>
        </div>
      </div>
      <el-table 
        :data="hotActivities"
        :header-cell-style="{ background: '#fafafa', color: '#333', fontWeight: '600' }"
        stripe
      >
        <el-table-column type="index" label="排名" width="80" align="center">
          <template #default="{ $index }">
            <el-tag 
              v-if="$index < 3" 
              :type="['danger', 'warning', 'success'][$index]"
              effect="dark"
              size="small"
            >
              {{ $index + 1 }}
            </el-tag>
            <span v-else>{{ $index + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="活动标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="category" label="分类" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getCategoryType(row.category)" size="small">
              {{ row.category }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="viewCount" label="浏览量" width="120" align="center">
          <template #default="{ row }">
            <el-tag type="info" effect="plain">
              <el-icon><View /></el-icon>
              {{ row.viewCount }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="报名情况" width="150" align="center">
          <template #default="{ row }">
            <div class="participants-info">
              <el-icon><User /></el-icon>
              <span>{{ row.currentParticipants }}/{{ row.maxParticipants }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import { PieChart, TrendCharts, View, User, DataLine, DataAnalysis } from '@element-plus/icons-vue'
import { getCategoryStatistics, getHotActivities, getActivityTrend, getCategoryDetailStatistics, getActivityScatterData, getStatusStatistics } from '../api/activity'

const pieChartRef = ref()
const statusChartRef = ref()
const trendChartRef = ref()
const barChartRef = ref()
const scatterChartRef = ref()
const hotActivities = ref([])

const getCategoryType = (category) => {
  const types = {
    '学术': 'primary',
    '文体': 'success',
    '志愿': 'warning',
    '社团': 'danger'
  }
  return types[category] || ''
}

onMounted(async () => {
  try {
    const categoryData = await getCategoryStatistics()
    const statusData = await getStatusStatistics()
    const trendData = await getActivityTrend(30)
    const categoryDetailData = await getCategoryDetailStatistics()
    const scatterData = await getActivityScatterData()
    hotActivities.value = await getHotActivities(10)
    
    const pieChart = echarts.init(pieChartRef.value)
    const statusChart = echarts.init(statusChartRef.value)
    const trendChart = echarts.init(trendChartRef.value)
    const barChart = echarts.init(barChartRef.value)
    const scatterChart = echarts.init(scatterChartRef.value)
    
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
          fontSize: 14
        }
      },
      series: [{
        name: '活动分类',
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['50%', '60%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 3
        },
        label: {
          show: true,
          fontSize: 14,
          fontWeight: 'bold',
          formatter: '{b}\n{c} 个'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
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
    
    statusChart.setOption({
      color: colors,
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
      },
      legend: {
        top: '5%',
        left: 'center',
        textStyle: {
          fontSize: 14
        }
      },
      series: [{
        name: '活动状态',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '60%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 3
        },
        label: {
          show: true,
          fontSize: 14,
          fontWeight: 'bold',
          formatter: '{b}\n{c} 个'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold'
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        },
        data: statusData.map(item => ({
          value: item.count,
          name: item.statusName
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
          fontSize: 12
        }
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          fontSize: 12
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
    
    barChart.setOption({
      color: colors,
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      legend: {
        top: '5%',
        left: 'center',
        textStyle: {
          fontSize: 14
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: categoryDetailData.map(item => item.category),
        axisLabel: {
          fontSize: 14
        }
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          fontSize: 12
        }
      },
      series: [
        {
          name: '活动数量',
          type: 'bar',
          data: categoryDetailData.map(item => item.count),
          itemStyle: {
            borderRadius: [5, 5, 0, 0]
          }
        },
        {
          name: '浏览量',
          type: 'bar',
          data: categoryDetailData.map(item => item.viewCount),
          itemStyle: {
            borderRadius: [5, 5, 0, 0]
          }
        },
        {
          name: '参与人数',
          type: 'bar',
          data: categoryDetailData.map(item => item.participantCount),
          itemStyle: {
            borderRadius: [5, 5, 0, 0]
          }
        }
      ]
    })
    
    scatterChart.setOption({
      color: colors,
      tooltip: {
        trigger: 'item',
        formatter: function(params) {
          return `${params.data[3]}<br/>浏览量: ${params.data[0]}<br/>参与人数: ${params.data[1]}<br/>点赞数: ${params.data[2]}`
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'value',
        name: '浏览量',
        nameTextStyle: {
          fontSize: 14
        },
        axisLabel: {
          fontSize: 12
        }
      },
      yAxis: {
        type: 'value',
        name: '参与人数',
        nameTextStyle: {
          fontSize: 14
        },
        axisLabel: {
          fontSize: 12
        }
      },
      series: [{
        name: '活动热度',
        type: 'scatter',
        symbolSize: function(data) {
          return Math.sqrt(data[2]) * 3
        },
        data: scatterData.map(item => [item.viewCount, item.participantCount, item.likeCount, item.title]),
        itemStyle: {
          opacity: 0.7
        },
        emphasis: {
          itemStyle: {
            borderColor: '#333',
            borderWidth: 2
          }
        }
      }]
    })
    
    window.addEventListener('resize', () => {
      pieChart.resize()
      statusChart.resize()
      trendChart.resize()
      barChart.resize()
      scatterChart.resize()
    })
  } catch (error) {
    console.error('加载统计数据失败', error)
  }
})
</script>

<style scoped>
.statistics-page {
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

.chart-card,
.table-card {
  border-radius: 12px;
  overflow: hidden;
}

.card-header {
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
  height: 400px;
}

.chart-container-large {
  width: 100%;
  height: 450px;
}

.participants-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: #409EFF;
  font-weight: 500;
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
