<template>
  <div class="feedback-management">
    <el-card shadow="hover">
      <div class="header">
        <h2>反馈管理</h2>
      </div>

      <el-form :inline="true" class="search-form">
        <el-form-item label="活动ID">
          <el-input v-model="query.activityId" placeholder="输入活动ID" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadData">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 反馈统计卡片 -->
      <el-row :gutter="20" class="stats-row" v-if="statistics">
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-label">反馈总数</div>
            <div class="stat-value">{{ statistics.count }}</div>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-label">平均总体评分</div>
            <div class="stat-value">{{ statistics.avgOverallRating }} <el-icon><Star /></el-icon></div>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-label">平均内容评分</div>
            <div class="stat-value">{{ statistics.avgContentRating }} <el-icon><Star /></el-icon></div>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-label">推荐率</div>
            <div class="stat-value">{{ statistics.recommendRate }}%</div>
          </div>
        </el-col>
      </el-row>

      <el-table :data="tableData" stripe style="margin-top: 20px">
        <el-table-column prop="activityId" label="活动ID" width="100" align="center" />
        <el-table-column prop="userId" label="用户ID" width="100" align="center" />
        <el-table-column label="总体评分" width="120" align="center">
          <template #default="{ row }">
            <el-rate v-model="row.overallRating" disabled show-score />
          </template>
        </el-table-column>
        <el-table-column label="内容评分" width="120" align="center">
          <template #default="{ row }">
            <el-rate v-model="row.contentRating" disabled />
          </template>
        </el-table-column>
        <el-table-column label="组织评分" width="120" align="center">
          <template #default="{ row }">
            <el-rate v-model="row.organizationRating" disabled />
          </template>
        </el-table-column>
        <el-table-column label="场地评分" width="120" align="center">
          <template #default="{ row }">
            <el-rate v-model="row.venueRating" disabled />
          </template>
        </el-table-column>
        <el-table-column prop="suggestions" label="改进建议" show-overflow-tooltip />
        <el-table-column prop="highlights" label="活动亮点" show-overflow-tooltip />
        <el-table-column label="推荐" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="row.wouldRecommend ? 'success' : 'info'" size="small">
              {{ row.wouldRecommend ? '是' : '否' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="提交时间" width="180" />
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
    <el-dialog v-model="detailVisible" title="反馈详情" width="600px">
      <el-descriptions :column="1" border v-if="currentFeedback">
        <el-descriptions-item label="活动ID">{{ currentFeedback.activityId }}</el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ currentFeedback.userId }}</el-descriptions-item>
        <el-descriptions-item label="总体评分">
          <el-rate v-model="currentFeedback.overallRating" disabled show-score />
        </el-descriptions-item>
        <el-descriptions-item label="内容评分">
          <el-rate v-model="currentFeedback.contentRating" disabled show-score />
        </el-descriptions-item>
        <el-descriptions-item label="组织评分">
          <el-rate v-model="currentFeedback.organizationRating" disabled show-score />
        </el-descriptions-item>
        <el-descriptions-item label="场地评分">
          <el-rate v-model="currentFeedback.venueRating" disabled show-score />
        </el-descriptions-item>
        <el-descriptions-item label="活动亮点">
          <div style="white-space: pre-wrap">{{ currentFeedback.highlights || '无' }}</div>
        </el-descriptions-item>
        <el-descriptions-item label="改进建议">
          <div style="white-space: pre-wrap">{{ currentFeedback.suggestions || '无' }}</div>
        </el-descriptions-item>
        <el-descriptions-item label="推荐意愿">
          <el-tag :type="currentFeedback.wouldRecommend ? 'success' : 'info'">
            {{ currentFeedback.wouldRecommend ? '愿意推荐' : '不推荐' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="提交时间">{{ currentFeedback.createTime }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Star } from '@element-plus/icons-vue'
import { getAllFeedbackList, getFeedbackStatistics } from '../api/feedback'

const query = ref({
  pageNum: 1,
  pageSize: 10,
  activityId: null
})

const tableData = ref([])
const total = ref(0)
const statistics = ref(null)
const detailVisible = ref(false)
const currentFeedback = ref(null)

const loadData = async () => {
  try {
    const res = await getAllFeedbackList(query.value)
    tableData.value = res.list || []
    total.value = res.total || 0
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
  currentFeedback.value = row
  detailVisible.value = true
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.feedback-management {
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 10px;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
