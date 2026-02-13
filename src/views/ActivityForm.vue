<template>
  <div class="activity-form">
    <el-card shadow="hover" class="form-card">
      <div class="form-header">
        <div class="form-title">
          <el-icon :size="24"><Edit /></el-icon>
          <span>{{ isEdit ? '编辑活动' : '创建活动' }}</span>
        </div>
        <el-button @click="$router.back()">
          <el-icon><Back /></el-icon>
          返回
        </el-button>
      </div>

      <el-form 
        :model="form" 
        :rules="rules" 
        ref="formRef" 
        label-width="120px"
        class="activity-form-content"
      >
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="活动标题" prop="title">
              <el-input 
                v-model="form.title" 
                placeholder="请输入活动标题"
                maxlength="100"
                show-word-limit
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="活动分类" prop="category">
              <el-select v-model="form.category" placeholder="请选择活动分类" style="width: 100%">
                <el-option label="学术" value="学术">
                  <span style="float: left">📚 学术</span>
                </el-option>
                <el-option label="文体" value="文体">
                  <span style="float: left">🎨 文体</span>
                </el-option>
                <el-option label="志愿" value="志愿">
                  <span style="float: left">❤️ 志愿</span>
                </el-option>
                <el-option label="社团" value="社团">
                  <span style="float: left">👥 社团</span>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="活动地点" prop="location">
              <el-input 
                v-model="form.location" 
                placeholder="请输入活动地点"
                prefix-icon="Location"
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="开始时间" prop="startTime">
              <el-date-picker 
                v-model="form.startTime" 
                type="datetime" 
                placeholder="选择开始时间"
                style="width: 100%"
                format="YYYY-MM-DD HH:mm"
                value-format="YYYY-MM-DD HH:mm:ss"
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="结束时间" prop="endTime">
              <el-date-picker 
                v-model="form.endTime" 
                type="datetime" 
                placeholder="选择结束时间"
                style="width: 100%"
                format="YYYY-MM-DD HH:mm"
                value-format="YYYY-MM-DD HH:mm:ss"
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="最大人数" prop="maxParticipants">
              <el-input-number 
                v-model="form.maxParticipants" 
                :min="1" 
                :max="10000"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="24">
            <el-form-item label="活动标签" prop="tags">
              <el-select 
                v-model="form.tags" 
                multiple 
                placeholder="请选择活动标签"
                style="width: 100%"
              >
                <el-option label="AI" value="AI" />
                <el-option label="科技" value="科技" />
                <el-option label="讲座" value="讲座" />
                <el-option label="竞赛" value="竞赛" />
                <el-option label="音乐" value="音乐" />
                <el-option label="演出" value="演出" />
                <el-option label="公益" value="公益" />
                <el-option label="志愿" value="志愿" />
                <el-option label="篮球" value="篮球" />
                <el-option label="运动" value="运动" />
                <el-option label="编程" value="编程" />
              </el-select>
            </el-form-item>
          </el-col>
          
          <el-col :span="24">
            <el-form-item label="活动描述" prop="description">
              <el-input 
                v-model="form.description" 
                type="textarea" 
                :rows="6"
                placeholder="请详细描述活动内容、目的、注意事项等"
                maxlength="1000"
                show-word-limit
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="24">
            <el-form-item label="活动附件">
              <el-upload
                v-model:file-list="fileList"
                class="upload-demo"
                action="#"
                :auto-upload="false"
                :on-change="handleFileChange"
                :on-remove="handleFileRemove"
                :limit="5"
                :on-exceed="handleExceed"
              >
                <el-button type="primary">
                  <el-icon><Upload /></el-icon>
                  上传附件
                </el-button>
                <template #tip>
                  <div class="el-upload__tip">
                    支持上传文档、图片等文件，单个文件不超过10MB，最多5个文件
                  </div>
                </template>
              </el-upload>
            </el-form-item>
          </el-col>
          
          <el-col :span="24">
            <el-form-item label="封面图片">
              <el-upload
                v-model:file-list="coverImageList"
                class="upload-demo"
                action="#"
                :auto-upload="false"
                :on-change="handleCoverChange"
                :on-remove="handleCoverRemove"
                :limit="1"
                list-type="picture-card"
              >
                <el-icon><Plus /></el-icon>
              </el-upload>
              <div class="el-upload__tip">
                建议尺寸：800x600px，支持jpg、png格式，大小不超过5MB
              </div>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-form-item class="form-actions">
          <el-button 
            type="primary" 
            @click="handleSubmit"
            :loading="loading"
            size="large"
          >
            <el-icon v-if="!loading"><Check /></el-icon>
            {{ loading ? '提交中...' : '提交' }}
          </el-button>
          <el-button @click="$router.back()" size="large">
            <el-icon><Close /></el-icon>
            取消
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Edit, Back, Check, Close, Upload, Plus } from '@element-plus/icons-vue'
import { getActivityById, createActivity, updateActivity } from '../api/activity'

const route = useRoute()
const router = useRouter()
const formRef = ref()
const loading = ref(false)
const isEdit = computed(() => !!route.params.id)
const fileList = ref([])
const coverImageList = ref([])

const form = ref({
  title: '',
  description: '',
  category: '',
  location: '',
  startTime: '',
  endTime: '',
  maxParticipants: 50,
  tags: [],
  coverImage: '',
  attachments: ''
})

const rules = {
  title: [{ required: true, message: '请输入活动标题', trigger: 'blur' }],
  category: [{ required: true, message: '请选择活动分类', trigger: 'change' }],
  location: [{ required: true, message: '请输入活动地点', trigger: 'blur' }],
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'change' }],
  maxParticipants: [{ required: true, message: '请输入最大人数', trigger: 'blur' }]
}

const handleFileChange = (file, fileList) => {
  console.log('文件变化:', file, fileList)
}

const handleFileRemove = (file, fileList) => {
  console.log('文件移除:', file, fileList)
}

const handleExceed = (files) => {
  ElMessage.warning(`最多只能上传5个文件，当前选择了${files.length}个文件`)
}

const handleCoverChange = (file, fileList) => {
  console.log('封面图片变化:', file, fileList)
}

const handleCoverRemove = (file, fileList) => {
  console.log('封面图片移除:', file, fileList)
}

const handleSubmit = async () => {
  await formRef.value.validate()
  loading.value = true
  try {
    const data = {
      ...form.value,
      tags: JSON.stringify(form.value.tags),
      attachments: JSON.stringify(fileList.value.map(f => ({
        name: f.name,
        url: f.url || ''
      })))
    }
    
    if (isEdit.value) {
      await updateActivity(route.params.id, data)
      ElMessage.success('更新成功')
    } else {
      await createActivity(data)
      ElMessage.success('创建成功')
    }
    router.push('/activities')
  } catch (error) {
    ElMessage.error('操作失败')
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  if (isEdit.value) {
    try {
      const activity = await getActivityById(route.params.id)
      form.value = {
        ...activity,
        tags: activity.tags ? JSON.parse(activity.tags) : [],
        attachments: activity.attachments || ''
      }
      
      // 修复封面图片回显
      if (activity.coverImage) {
        coverImageList.value = [{
          name: '封面图片',
          url: activity.coverImage,
          uid: Date.now(), // 添加唯一ID
          status: 'success' // 添加状态
        }]
        form.value.coverImage = activity.coverImage
      }
      
      // 修复附件回显
      if (activity.attachments) {
        try {
          const attachments = JSON.parse(activity.attachments)
          fileList.value = attachments.map((a, index) => ({
            name: a.name || `附件${index + 1}`,
            url: a.url || '',
            uid: Date.now() + index, // 添加唯一ID
            status: 'success' // 添加状态
          }))
        } catch (e) {
          console.error('解析附件失败:', e)
        }
      }
    } catch (error) {
      ElMessage.error('加载活动信息失败')
    }
  }
})
</script>

<style scoped>
.activity-form {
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

.form-card {
  border-radius: 12px;
  overflow: hidden;
}

.form-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid #f0f2f5;
}

.form-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.activity-form-content {
  padding: 20px 0;
}

:deep(.el-form-item__label) {
  font-weight: 500;
  color: #333;
}

:deep(.el-input__inner),
:deep(.el-textarea__inner) {
  border-radius: 8px;
}

:deep(.el-select) {
  width: 100%;
}

.form-actions {
  margin-top: 40px;
  padding-top: 30px;
  border-top: 2px solid #f0f2f5;
  text-align: center;
}

.form-actions .el-button {
  min-width: 120px;
  margin: 0 10px;
}
</style>
