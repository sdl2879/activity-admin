<template>
  <div class="activity-list">
    <el-card class="search-card" shadow="hover">
      <div class="search-header">
        <div class="search-title">
          <el-icon :size="20"><Search /></el-icon>
          <span>活动筛选</span>
        </div>
        <el-button type="primary" @click="$router.push('/activities/create')">
          <el-icon><Plus /></el-icon>
          创建活动
        </el-button>
      </div>
      
      <el-form :inline="true" class="search-form">
        <el-form-item label="分类">
          <el-select v-model="query.category" clearable placeholder="请选择分类" style="width: 150px">
            <el-option label="学术" value="学术" />
            <el-option label="文体" value="文体" />
            <el-option label="志愿" value="志愿" />
            <el-option label="社团" value="社团" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="query.status" clearable placeholder="请选择状态" style="width: 150px">
            <el-option label="草稿" :value="0" />
            <el-option label="待审核" :value="1" />
            <el-option label="已发布" :value="2" />
            <el-option label="已结束" :value="4" />
          </el-select>
        </el-form-item>
        <el-form-item label="关键词">
          <el-input 
            v-model="query.keyword" 
            placeholder="搜索标题或描述" 
            style="width: 250px"
            clearable
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadData">
            <el-icon><Search /></el-icon>
            查询
          </el-button>
          <el-button @click="handleReset">
            <el-icon><RefreshRight /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
    
    <el-card class="table-card" shadow="hover" style="margin-top: 20px">
      <el-table 
        :data="tableData" 
        style="width: 100%"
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
        <el-table-column prop="location" label="地点" width="150" show-overflow-tooltip />
        <el-table-column prop="startTime" label="开始时间" width="180" />
        <el-table-column label="报名情况" width="120" align="center">
          <template #default="{ row }">
            <el-progress 
              :percentage="Math.round((row.currentParticipants / row.maxParticipants) * 100)" 
              :color="getProgressColor(row.currentParticipants, row.maxParticipants)"
              :stroke-width="8"
            />
            <div style="font-size: 12px; color: #999; margin-top: 4px">
              {{ row.currentParticipants }}/{{ row.maxParticipants }}
            </div>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.status === 0" type="info">草稿</el-tag>
            <el-tag v-else-if="row.status === 1" type="warning">待审核</el-tag>
            <el-tag v-else-if="row.status === 2" type="success">已发布</el-tag>
            <el-tag v-else-if="row.status === 4" type="info">已结束</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" align="center" fixed="right">
          <template #default="{ row }">
            <el-button 
              size="small" 
              type="primary" 
              link
              @click="$router.push(`/activities/edit/${row.id}`)"
            >
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button 
              size="small" 
              type="danger" 
              link
              @click="handleDelete(row.id)"
            >
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="query.pageNum"
          v-model:page-size="query.pageSize"
          :total="total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="loadData"
          @size-change="loadData"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Plus, RefreshRight, Edit, Delete } from '@element-plus/icons-vue'
import { getActivityList, deleteActivity } from '../api/activity'

const query = ref({
  pageNum: 1,
  pageSize: 10,
  category: '',
  keyword: '',
  status: null
})

const tableData = ref([])
const total = ref(0)

const loadData = async () => {
  try {
    const res = await getActivityList(query.value)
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
    category: '',
    keyword: '',
    status: null
  }
  loadData()
}

const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确认删除该活动？此操作不可恢复', '删除确认', { 
      type: 'warning',
      confirmButtonText: '确定删除',
      cancelButtonText: '取消'
    })
    await deleteActivity(id)
    ElMessage.success('删除成功')
    loadData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

const getCategoryType = (category) => {
  const types = {
    '学术': 'primary',
    '文体': 'success',
    '志愿': 'warning',
    '社团': 'danger'
  }
  return types[category] || ''
}

const getProgressColor = (current, max) => {
  const percentage = (current / max) * 100
  if (percentage < 50) return '#67C23A'
  if (percentage < 80) return '#E6A23C'
  return '#F56C6C'
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.activity-list {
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

.search-card,
.table-card {
  border-radius: 12px;
  overflow: hidden;
}

.search-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.search-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.search-form {
  margin-top: 20px;
}

.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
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

:deep(.el-button.is-link) {
  padding: 4px 8px;
}
</style>
