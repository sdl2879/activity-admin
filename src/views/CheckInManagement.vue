<template>
  <div class="checkin-management">
    <el-card shadow="hover">
      <div class="header">
        <h2>签到管理</h2>
      </div>

      <el-form :inline="true" class="search-form">
        <el-form-item label="活动ID">
          <el-input v-model="query.activityId" placeholder="输入活动ID" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadData">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button type="success" @click="exportData">
            <el-icon><Download /></el-icon>
            导出签到记录
          </el-button>
        </el-form-item>
      </el-form>

      <!-- 签到统计 -->
      <el-row :gutter="20" class="stats-row" v-if="checkInCount !== null">
        <el-col :span="8">
          <div class="stat-card card-blue">
            <div class="stat-icon">
              <el-icon :size="40"><CircleCheck /></el-icon>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ checkInCount }}</div>
              <div class="stat-label">签到总数</div>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="stat-card card-green">
            <div class="stat-icon">
              <el-icon :size="40"><User /></el-icon>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ checkInStats.manual || 0 }}</div>
              <div class="stat-label">手动签到</div>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="stat-card card-orange">
            <div class="stat-icon">
              <el-icon :size="40"><Stamp /></el-icon>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ checkInStats.qrcode || 0 }}</div>
              <div class="stat-label">扫码签到</div>
            </div>
          </div>
        </el-col>
      </el-row>

      <el-table :data="tableData" stripe style="margin-top: 20px">
        <el-table-column prop="id" label="签到ID" width="100" align="center" />
        <el-table-column prop="activityId" label="活动ID" width="100" align="center" />
        <el-table-column prop="userId" label="用户ID" width="100" align="center" />
        <el-table-column label="签到方式" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="getCheckInTypeTag(row.checkInType)">
              {{ getCheckInTypeName(row.checkInType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="location" label="签到位置" show-overflow-tooltip />
        <el-table-column prop="checkInTime" label="签到时间" width="180" />
        <el-table-column prop="remark" label="备注" show-overflow-tooltip />
        <el-table-column label="操作" width="100" align="center" fixed="right">
          <template #default="{ row }">
            <el-button size="small" type="primary" link @click="showDetail(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="query.pageNum"
          v-model:page-size="query.pageSize"
          :total="total"
          layout="total, sizes, prev, pager, next"
          @current-change="loadData"
          @size-change="loadData"
        />
      </div>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailVisible" title="签到详情" width="500px">
      <el-descriptions :column="1" border v-if="currentCheckIn">
        <el-descriptions-item label="签到ID">{{ currentCheckIn.id }}</el-descriptions-item>
        <el-descriptions-item label="活动ID">{{ currentCheckIn.activityId }}</el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ currentCheckIn.userId }}</el-descriptions-item>
        <el-descriptions-item label="签到方式">
          <el-tag :type="getCheckInTypeTag(currentCheckIn.checkInType)">
            {{ getCheckInTypeName(currentCheckIn.checkInType) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="签到位置">{{ currentCheckIn.location || '无' }}</el-descriptions-item>
        <el-descriptions-item label="签到时间">{{ currentCheckIn.checkInTime }}</el-descriptions-item>
        <el-descriptions-item label="备注">{{ currentCheckIn.remark || '无' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentCheckIn.createTime }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { CircleCheck, User, Stamp, Download } from '@element-plus/icons-vue'
import { getAllCheckInList, getCheckInCount } from '../api/checkin'

const query = ref({
  pageNum: 1,
  pageSize: 10,
  activityId: null
})

const tableData = ref([])
const total = ref(0)
const checkInCount = ref(null)
const detailVisible = ref(false)
const currentCheckIn = ref(null)

const checkInStats = computed(() => {
  const stats = { manual: 0, qrcode: 0, location: 0 }
  tableData.value.forEach(item => {
    if (stats[item.checkInType] !== undefined) {
      stats[item.checkInType]++
    }
  })
  return stats
})

const loadData = async () => {
  try {
    const res = await getAllCheckInList(query.value)
    tableData.value = res.list || []
    total.value = res.total || 0
    checkInCount.value = res.total || 0
  } catch (error) {
    ElMessage.error('加载数据失败')
  }
}

const handleReset = () => {
  query.value = {
    pageNum: 1,
    pageSize: 10,
    activityId: null
  }
  loadData()
}

const showDetail = (row) => {
  currentCheckIn.value = row
  detailVisible.value = true
}

const getCheckInTypeName = (type) => {
  const names = {
    manual: '手动签到',
    qrcode: '扫码签到',
    location: '定位签到'
  }
  return names[type] || type
}

const getCheckInTypeTag = (type) => {
  const tags = {
    manual: 'primary',
    qrcode: 'success',
    location: 'warning'
  }
  return tags[type] || ''
}

const exportData = () => {
  if (!query.value.activityId) {
    ElMessage.warning('请先查询活动签到记录')
    return
  }
  
  // 简单的CSV导出
  const headers = ['签到ID', '活动ID', '用户ID', '签到方式', '签到位置', '签到时间', '备注']
  const rows = tableData.value.map(item => [
    item.id,
    item.activityId,
    item.userId,
    getCheckInTypeName(item.checkInType),
    item.location || '',
    item.checkInTime,
    item.remark || ''
  ])
  
  let csv = headers.join(',') + '\n'
  rows.forEach(row => {
    csv += row.map(cell => `"${cell}"`).join(',') + '\n'
  })
  
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `签到记录_活动${query.value.activityId}_${new Date().getTime()}.csv`
  link.click()
  
  ElMessage.success('导出成功')
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.checkin-management {
  padding: 20px;
}

.header {
  margin-bottom: 20px;
}

.search-form {
  margin-bottom: 20px;
}

.stats-row {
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
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 20px rgba(0,0,0,0.12);
}

.stat-icon {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
}

.card-blue .stat-icon {
  background: rgba(64, 158, 255, 0.1);
  color: #409EFF;
}

.card-green .stat-icon {
  background: rgba(103, 194, 58, 0.1);
  color: #67C23A;
}

.card-orange .stat-icon {
  background: rgba(230, 162, 60, 0.1);
  color: #E6A23C;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #999;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
