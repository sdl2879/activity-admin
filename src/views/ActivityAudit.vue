<template>
  <div class="audit-page">
    <el-card shadow="hover" class="audit-card">
      <div class="card-header">
        <div class="header-title">
          <el-icon :size="20"><CircleCheck /></el-icon>
          <span>活动审核</span>
        </div>
        <el-tag type="warning" size="large">
          待审核: {{ tableData.length }} 个
        </el-tag>
      </div>
      
      <el-table 
        :data="tableData"
        :header-cell-style="{ background: '#fafafa', color: '#333', fontWeight: '600' }"
        stripe
      >
        <el-table-column prop="title" label="活动标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="organizerName" label="组织者" width="120" align="center" />
        <el-table-column prop="category" label="分类" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getCategoryType(row.category)" size="small">
              {{ row.category }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="location" label="地点" width="150" show-overflow-tooltip />
        <el-table-column prop="createTime" label="提交时间" width="180" />
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button 
              size="small" 
              type="success" 
              @click="handleAudit(row.id, 1)"
              :icon="Check"
            >
              通过
            </el-button>
            <el-button 
              size="small" 
              type="danger" 
              @click="handleReject(row.id)"
              :icon="Close"
            >
              拒绝
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <el-empty 
        v-if="tableData.length === 0" 
        description="暂无待审核活动"
        :image-size="200"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { CircleCheck, Check, Close } from '@element-plus/icons-vue'
import { getActivityList, auditActivity } from '../api/activity'

const tableData = ref([])

const loadData = async () => {
  try {
    const res = await getActivityList({ pageNum: 1, pageSize: 100 })
    tableData.value = (res.list || []).filter(item => item.auditStatus === 0)
  } catch (error) {
    ElMessage.error('加载数据失败')
  }
}

const handleAudit = async (id, status) => {
  try {
    await auditActivity(id, status, '')
    ElMessage.success('审核通过')
    loadData()
  } catch (error) {
    ElMessage.error('审核失败')
  }
}

const handleReject = async (id) => {
  try {
    const { value } = await ElMessageBox.prompt('请输入拒绝原因', '拒绝审核', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputPattern: /.+/,
      inputErrorMessage: '请输入拒绝原因'
    })
    await auditActivity(id, 2, value)
    ElMessage.success('已拒绝')
    loadData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('操作失败')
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

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.audit-page {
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

.audit-card {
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
