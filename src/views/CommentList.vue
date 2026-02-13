<template>
  <div class="comment-list-page">
    <el-card shadow="hover">
      <div class="page-header">
        <div class="header-title">
          <el-icon :size="24"><ChatDotRound /></el-icon>
          <span>评论管理</span>
        </div>
      </div>

      <div class="search-bar">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="活动标题">
            <el-input v-model="searchForm.activityTitle" placeholder="请输入活动标题" clearable />
          </el-form-item>
          <el-form-item label="用户名">
            <el-input v-model="searchForm.username" placeholder="请输入用户名" clearable />
          </el-form-item>
          <el-form-item label="评分">
            <el-select v-model="searchForm.rating" placeholder="请选择评分" clearable>
              <el-option label="5星" :value="5" />
              <el-option label="4星" :value="4" />
              <el-option label="3星" :value="3" />
              <el-option label="2星" :value="2" />
              <el-option label="1星" :value="1" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">
              <el-icon><Search /></el-icon>
              搜索
            </el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <el-table 
        :data="commentList" 
        :header-cell-style="{ background: '#fafafa', color: '#333', fontWeight: '600' }"
        stripe
        v-loading="loading"
      >
        <el-table-column type="expand">
          <template #default="{ row }">
            <div class="comment-detail">
              <div class="detail-item">
                <span class="label">活动：</span>
                <span class="value">{{ row.activityTitle }}</span>
              </div>
              <div class="detail-item">
                <span class="label">用户：</span>
                <span class="value">{{ row.username }}</span>
              </div>
              <div class="detail-item">
                <span class="label">评分：</span>
                <el-rate v-model="row.rating" disabled show-score />
              </div>
              <div class="detail-item">
                <span class="label">评论内容：</span>
                <span class="value">{{ row.content }}</span>
              </div>
              <div class="detail-item">
                <span class="label">评论时间：</span>
                <span class="value">{{ row.createTime }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column type="index" label="序号" width="80" align="center" />
        <el-table-column prop="activityTitle" label="活动标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="rating" label="评分" width="150" align="center">
          <template #default="{ row }">
            <el-rate v-model="row.rating" disabled />
          </template>
        </el-table-column>
        <el-table-column prop="content" label="评论内容" min-width="300" show-overflow-tooltip />
        <el-table-column prop="createTime" label="评论时间" width="180" align="center" />
        <el-table-column label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="danger" link size="small" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.pageNum"
          v-model:page-size="pagination.pageSize"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ChatDotRound, Search } from '@element-plus/icons-vue'
import { getCommentList, deleteComment } from '../api/comment'

const loading = ref(false)
const commentList = ref([])

const searchForm = reactive({
  activityTitle: '',
  username: '',
  rating: ''
})

const pagination = reactive({
  pageNum: 1,
  pageSize: 10,
  total: 0
})

const loadCommentList = async () => {
  loading.value = true
  try {
    const params = {
      pageNum: pagination.pageNum,
      pageSize: pagination.pageSize,
      ...searchForm
    }
    const result = await getCommentList(params)
    commentList.value = result.list || []
    pagination.total = result.total || 0
  } catch (error) {
    ElMessage.error('加载评论列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.pageNum = 1
  loadCommentList()
}

const handleReset = () => {
  Object.assign(searchForm, {
    activityTitle: '',
    username: '',
    rating: ''
  })
  pagination.pageNum = 1
  loadCommentList()
}

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm(`确定要删除这条评论吗？`, '提示', {
      type: 'warning'
    })
    await deleteComment(row.id)
    ElMessage.success('删除成功')
    loadCommentList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

const handleSizeChange = (val) => {
  pagination.pageSize = val
  pagination.pageNum = 1
  loadCommentList()
}

const handleCurrentChange = (val) => {
  pagination.pageNum = val
  loadCommentList()
}

onMounted(() => {
  loadCommentList()
})
</script>

<style scoped>
.comment-list-page {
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

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.search-bar {
  margin-bottom: 20px;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 8px;
}

.comment-detail {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
}

.detail-item {
  margin-bottom: 12px;
  display: flex;
  align-items: flex-start;
}

.detail-item .label {
  font-weight: 500;
  color: #666;
  min-width: 80px;
}

.detail-item .value {
  flex: 1;
  color: #333;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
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