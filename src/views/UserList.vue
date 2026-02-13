<template>
  <div class="user-list-page">
    <el-card shadow="hover">
      <!-- 页面头部 -->
      <div class="page-header">
        <div class="header-title">
          <el-icon :size="24"><User /></el-icon>
          <span>用户管理</span>
        </div>
        <div class="header-actions">
          <el-button type="primary" @click="handleAdd" :icon="Plus">
            新增用户
          </el-button>
          <el-button
              type="warning"
              @click="handleBatchDelete"
              :icon="Delete"
              :disabled="selectedRowKeys.length === 0"
          >
            批量删除
          </el-button>
        </div>
      </div>

      <!-- 搜索区域 -->
      <div class="search-bar">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="用户名" prop="username">
            <el-input
                v-model="searchForm.username"
                placeholder="请输入用户名"
                clearable
                maxlength="50"
            />
          </el-form-item>
          <el-form-item label="所属院系" prop="department">
            <el-select
                v-model="searchForm.department"
                placeholder="请选择院系"
                clearable
                filterable
                @change="handleSearchDeptChange"
                style="width: 160px"
            >
              <el-option
                  v-for="dept in departmentList"
                  :key="dept.deptCode"
                  :label="dept.deptName"
                  :value="dept.deptName"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="所属专业" prop="major">
            <el-select
                v-model="searchForm.major"
                placeholder="请选择专业"
                clearable
                filterable
                :disabled="!searchForm.department"
                style="width: 160px"
            >
              <el-option
                  v-for="major in searchMajorList"
                  :key="major.majorCode"
                  :label="major.majorName"
                  :value="major.majorName"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="角色" prop="role">
            <el-select v-model="searchForm.role" placeholder="请选择角色" clearable>
              <el-option label="学生" value="STUDENT" />
              <el-option label="组织者" value="ORGANIZER" />
              <el-option label="院系管理员" value="DEPT_ADMIN" />
              <el-option label="系统管理员" value="ADMIN" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态" prop="status">
            <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
              <el-option label="正常" :value="1" />
              <el-option label="禁用" :value="0" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch" :icon="Search">
              搜索
            </el-button>
            <el-button @click="handleReset" :icon="Refresh">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <!-- 表格区域 -->
      <el-table
          :data="userList"
          :header-cell-style="{ background: '#fafafa', color: '#333', fontWeight: '600' }"
          stripe
          v-loading="loading"
          @selection-change="handleSelectionChange"
          :row-key="row => row.id"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column type="index" label="序号" width="80" align="center" />
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="nickname" label="昵称" width="120" />
        <el-table-column prop="email" label="邮箱" min-width="180" show-overflow-tooltip />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="department" label="所属院系" width="200" show-overflow-tooltip />
        <el-table-column prop="major" label="所属专业" width="180" show-overflow-tooltip />
        <el-table-column prop="role" label="角色" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="getRoleType(row.role)" size="small">
              {{ getRoleText(row.role) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
              {{ row.status === 1 ? '正常' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="interestTags" label="兴趣标签" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <el-tag
                v-for="(tag, index) in parseTags(row.interestTags)"
                :key="index"
                size="small"
                style="margin-right: 5px; margin-bottom: 5px;"
            >
              {{ tag }}
            </el-tag>
            <span v-if="!row.interestTags || parseTags(row.interestTags).length === 0" class="text-gray-400">
              无
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" align="center" />
        <el-table-column label="操作" width="220" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row)" :icon="Edit">
              编辑
            </el-button>
            <el-button
                :type="row.status === 1 ? 'warning' : 'success'"
                link
                size="small"
                @click="handleToggleStatus(row)"
                :icon="row.status === 1 ? Lock : Unlock"
            >
              {{ row.status === 1 ? '禁用' : '启用' }}
            </el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)" :icon="Delete">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页区域 -->
      <div class="pagination">
        <el-pagination
            v-model:current-page="pagination.pageNum"
            v-model:page-size="pagination.pageSize"
            :total="pagination.total"
            :page-sizes="[10, 20, 50, 100]"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            background
        />
      </div>
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
        v-model="dialogVisible"
        :title="dialogTitle"
        width="650px"
        @close="handleDialogClose"
        draggable
    >
      <el-form
          :model="form"
          :rules="rules"
          ref="formRef"
          label-width="100px"
          label-suffix=":"
          class="user-form"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="用户名" prop="username">
              <el-input
                  v-model="form.username"
                  placeholder="请输入用户名"
                  :disabled="isEdit"
                  maxlength="50"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="昵称" prop="nickname">
              <el-input
                  v-model="form.nickname"
                  placeholder="请输入昵称"
                  maxlength="50"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20" v-if="!isEdit">
          <el-col :span="12">
            <el-form-item label="密码" prop="password">
              <el-input
                  v-model="form.password"
                  type="password"
                  placeholder="请输入密码"
                  show-password
                  maxlength="20"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="确认密码" prop="confirmPassword">
              <el-input
                  v-model="form.confirmPassword"
                  type="password"
                  placeholder="请确认密码"
                  show-password
                  maxlength="20"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input
                  v-model="form.email"
                  placeholder="请输入邮箱"
                  maxlength="100"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手机号" prop="phone">
              <el-input
                  v-model="form.phone"
                  placeholder="请输入手机号"
                  maxlength="20"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="所属院系" prop="department">
              <el-select
                  v-model="form.department"
                  placeholder="请选择院系"
                  style="width: 100%;"
                  @change="handleDepartmentChange"
                  filterable
              >
                <el-option
                    v-for="dept in departmentList"
                    :key="dept.deptCode"
                    :label="dept.deptName"
                    :value="dept.deptName"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属专业" prop="major">
              <el-select
                  v-model="form.major"
                  placeholder="请选择专业"
                  style="width: 100%;"
                  :disabled="!form.department"
                  filterable
              >
                <el-option
                    v-for="major in majorList"
                    :key="major.majorCode"
                    :label="major.majorName"
                    :value="major.majorName"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="角色" prop="role">
              <el-select v-model="form.role" placeholder="请选择角色" style="width: 100%;">
                <el-option label="学生" value="STUDENT" />
                <el-option label="组织者" value="ORGANIZER" />
                <el-option label="院系管理员" value="DEPT_ADMIN" />
                <el-option label="系统管理员" value="ADMIN" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-radio-group v-model="form.status">
                <el-radio :label="1">正常</el-radio>
                <el-radio :label="0">禁用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="兴趣标签" prop="interestTags">
          <el-select
              v-model="form.interestTags"
              multiple
              placeholder="请选择兴趣标签"
              style="width: 100%;"
              collapse-tags
          >
            <el-option label="学术" value="学术" />
            <el-option label="文体" value="文体" />
            <el-option label="志愿" value="志愿" />
            <el-option label="社团" value="社团" />
            <el-option label="科技" value="科技" />
            <el-option label="音乐" value="音乐" />
            <el-option label="体育" value="体育" />
            <el-option label="公益" value="公益" />
          </el-select>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">
          {{ isEdit ? '更新' : '创建' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  User, Plus, Search, Refresh, Edit, Delete, Lock, Unlock
} from '@element-plus/icons-vue'
import {
  getUserList,
  createUser,
  updateUser,
  deleteUser,
  batchDeleteUser,
  updateUserStatus
} from '../api/user'
import {
  getDepartmentList,
  getMajorListByDeptCode
} from '../api/department'

// 基础状态
const loading = ref(false)
const submitting = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('新增用户')
const isEdit = ref(false)
const userList = ref([])
const formRef = ref()
const selectedRowKeys = ref([])
const departmentList = ref([])
const majorList = ref([])
const searchMajorList = ref([]) // 👈 新增：用于搜索区域的专业列表

// 搜索表单
const searchForm = reactive({
  username: '',
  department: '', // 👈 新增
  major: '',      // 👈 新增
  role: '',
  status: ''
})

// 分页配置
const pagination = reactive({
  pageNum: 1,
  pageSize: 10,
  total: 0
})

// 表单数据
const form = reactive({
  id: null,
  username: '',
  nickname: '',
  password: '',
  confirmPassword: '',
  email: '',
  phone: '',
  department: '',
  major: '',
  role: 'STUDENT',
  interestTags: [],
  status: 1
})

// 表单校验规则
const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于 6 位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.password) {
          callback(new Error('两次输入密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  email: [
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
  ],
  role: [
    { required: true, message: '请选择角色', trigger: 'change' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ]
}

// 角色映射
const getRoleType = (role) => {
  const types = {
    'STUDENT': 'primary',
    'ORGANIZER': 'success',
    'DEPT_ADMIN': 'warning',
    'ADMIN': 'danger'
  }
  return types[role] || ''
}

const getRoleText = (role) => {
  const texts = {
    'STUDENT': '学生',
    'ORGANIZER': '组织者',
    'DEPT_ADMIN': '院系管理员',
    'ADMIN': '系统管理员'
  }
  return texts[role] || role
}

// 解析兴趣标签
const parseTags = (tags) => {
  if (!tags) return []
  try {
    return JSON.parse(tags)
  } catch {
    return tags.split(',') || []
  }
}

// 加载院系列表
const loadDepartmentList = async () => {
  try {
    const res = await getDepartmentList()
    departmentList.value = res.data || []
  } catch (error) {
    ElMessage.error('加载院系列表失败')
  }
}

// 根据院系编码加载专业列表（用于表单）
const loadMajorList = async (deptCode) => {
  if (!deptCode) {
    majorList.value = []
    return
  }
  try {
    const res = await getMajorListByDeptCode(deptCode)
    majorList.value = res.data || []
  } catch (error) {
    ElMessage.error('加载专业列表失败')
  }
}

// 搜索区：根据院系名称加载专业
const handleSearchDeptChange = async (deptName) => {
  searchForm.major = ''
  if (!deptName) {
    searchMajorList.value = []
    return
  }
  const dept = departmentList.value.find(d => d.deptName === deptName)
  if (dept) {
    try {
      const res = await getMajorListByDeptCode(dept.deptCode)
      searchMajorList.value = res.data || []
    } catch {
      ElMessage.error('加载专业列表失败')
      searchMajorList.value = []
    }
  }
}

// 表单区：院系变化
const handleDepartmentChange = (deptName) => {
  form.major = ''
  const dept = departmentList.value.find(d => d.deptName === deptName)
  if (dept) {
    loadMajorList(dept.deptCode)
  }
}

// 加载用户列表
const loadUserList = async () => {
  loading.value = true
  try {
    const params = {
      pageNum: pagination.pageNum,
      pageSize: pagination.pageSize,
      ...searchForm
    }
    const res = await getUserList(params)
    userList.value = res.list || []
    pagination.total = res.total || 0
  } catch (error) {
    ElMessage.error('加载用户列表失败')
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  pagination.pageNum = 1
  loadUserList()
}

// 重置
const handleReset = () => {
  Object.assign(searchForm, {
    username: '',
    department: '',
    major: '',
    role: '',
    status: ''
  })
  pagination.pageNum = 1
  searchMajorList.value = [] // 👈 清空
  loadUserList()
}

// 新增
const handleAdd = () => {
  isEdit.value = false
  dialogTitle.value = '新增用户'
  Object.assign(form, {
    id: null,
    username: '',
    nickname: '',
    password: '',
    confirmPassword: '',
    email: '',
    phone: '',
    department: '',
    major: '',
    role: 'STUDENT',
    interestTags: [],
    status: 1
  })
  majorList.value = []
  formRef.value?.clearValidate()
  dialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  isEdit.value = true
  dialogTitle.value = '编辑用户'
  Object.assign(form, {
    id: row.id,
    username: row.username,
    nickname: row.nickname,
    password: '',
    confirmPassword: '',
    email: row.email || '',
    phone: row.phone || '',
    department: row.department || '',
    major: row.major || '',
    role: row.role,
    interestTags: parseTags(row.interestTags),
    status: row.status
  })
  const dept = departmentList.value.find(d => d.deptName === row.department)
  if (dept) {
    loadMajorList(dept.deptCode)
  }
  formRef.value?.clearValidate()
  dialogVisible.value = true
}

// 切换状态
const handleToggleStatus = async (row) => {
  const action = row.status === 1 ? '禁用' : '启用'
  try {
    await ElMessageBox.confirm(
        `确定要${action}用户 "${row.nickname || row.username}" 吗？`,
        '确认',
        { type: 'warning' }
    )
    await updateUserStatus(row.id, row.status === 1 ? 0 : 1)
    ElMessage.success(`${action}成功`)
    loadUserList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(`${action}失败`)
    }
  }
}

// 删除
const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm(
        `确定删除用户 "${row.nickname || row.username}" 吗？`,
        '警告',
        { type: 'error' }
    )
    await deleteUser(row.id)
    ElMessage.success('删除成功')
    loadUserList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 批量删除
const handleBatchDelete = async () => {
  try {
    await ElMessageBox.confirm(
        `确定删除选中的 ${selectedRowKeys.value.length} 个用户吗？`,
        '警告',
        { type: 'error' }
    )
    await batchDeleteUser(selectedRowKeys.value)
    ElMessage.success('批量删除成功')
    selectedRowKeys.value = []
    loadUserList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('批量删除失败')
    }
  }
}

// 提交
const handleSubmit = async () => {
  try {
    await formRef.value.validate()
  } catch {
    return
  }

  submitting.value = true
  try {
    const submitData = {
      ...form,
      interestTags: JSON.stringify(form.interestTags)
    }
    if (isEdit.value) {
      delete submitData.password
      delete submitData.confirmPassword
      await updateUser(form.id, submitData)
      ElMessage.success('更新成功')
    } else {
      delete submitData.confirmPassword
      await createUser(submitData)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    loadUserList()
  } catch (error) {
    ElMessage.error(isEdit.value ? '更新失败' : '创建失败')
  } finally {
    submitting.value = false
  }
}

// 关闭弹窗
const handleDialogClose = () => {
  formRef.value?.clearValidate()
  majorList.value = []
}

// 分页
const handleSizeChange = (val) => {
  pagination.pageSize = val
  pagination.pageNum = 1
  loadUserList()
}

const handleCurrentChange = (val) => {
  pagination.pageNum = val
  loadUserList()
}

// 选择变化
const handleSelectionChange = (val) => {
  selectedRowKeys.value = val.map(item => item.id)
}

// 初始化
onMounted(() => {
  loadUserList()
  loadDepartmentList()
})
</script>

<style scoped>
.user-list-page {
  padding: 20px;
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
}

.header-actions {
  display: flex;
  gap: 10px;
}

.search-bar {
  margin-bottom: 20px;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 8px;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.user-form {
  max-height: 60vh;
  overflow-y: auto;
}

:deep(.el-tag) {
  margin-right: 5px;
  margin-bottom: 5px;
}
</style>