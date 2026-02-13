<template>
  <div class="system-config-page">
    <el-card shadow="hover">
      <div class="page-header">
        <div class="header-title">
          <el-icon :size="24"><Setting /></el-icon>
          <span>系统配置</span>
        </div>
      </div>

      <el-tabs v-model="activeTab">
        <el-tab-pane label="基本配置" name="basic">
          <el-form :model="basicConfig" label-width="150px" style="max-width: 600px;">
            <el-form-item label="系统名称">
              <el-input v-model="basicConfig.systemName" placeholder="请输入系统名称" />
            </el-form-item>
            <el-form-item label="系统描述">
              <el-input 
                v-model="basicConfig.systemDescription" 
                type="textarea" 
                :rows="3"
                placeholder="请输入系统描述"
              />
            </el-form-item>
            <el-form-item label="管理员邮箱">
              <el-input v-model="basicConfig.adminEmail" placeholder="请输入管理员邮箱" />
            </el-form-item>
            <el-form-item label="联系电话">
              <el-input v-model="basicConfig.contactPhone" placeholder="请输入联系电话" />
            </el-form-item>
            <el-form-item label="版权信息">
              <el-input v-model="basicConfig.copyright" placeholder="请输入版权信息" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveBasic" :loading="loading">
                <el-icon><Check /></el-icon>
                保存配置
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="活动配置" name="activity">
          <el-form :model="activityConfig" label-width="150px" style="max-width: 600px;">
            <el-form-item label="默认最大人数">
              <el-input-number 
                v-model="activityConfig.defaultMaxParticipants" 
                :min="1" 
                :max="10000"
              />
            </el-form-item>
            <el-form-item label="活动审核">
              <el-switch v-model="activityConfig.needAudit" />
              <span style="margin-left: 10px; color: #666;">启用活动审核功能</span>
            </el-form-item>
            <el-form-item label="允许报名截止">
              <el-switch v-model="activityConfig.allowLateRegistration" />
              <span style="margin-left: 10px; color: #666;">允许活动开始后报名</span>
            </el-form-item>
            <el-form-item label="自动取消活动">
              <el-input-number 
                v-model="activityConfig.autoCancelHours" 
                :min="0" 
                :max="168"
              />
              <span style="margin-left: 10px; color: #666;">活动开始前多少小时自动取消（0为不自动取消）</span>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveActivity" :loading="loading">
                <el-icon><Check /></el-icon>
                保存配置
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="推荐配置" name="recommend">
          <el-form :model="recommendConfig" label-width="150px" style="max-width: 600px;">
            <el-form-item label="推荐算法">
              <el-radio-group v-model="recommendConfig.algorithm">
                <el-radio label="content">基于内容推荐</el-radio>
                <el-radio label="collaborative">协同过滤推荐</el-radio>
                <el-radio label="hybrid">混合推荐</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="推荐数量">
              <el-input-number 
                v-model="recommendConfig.recommendCount" 
                :min="1" 
                :max="50"
              />
              <span style="margin-left: 10px; color: #666;">每次推荐的活动数量</span>
            </el-form-item>
            <el-form-item label="缓存时间">
              <el-input-number 
                v-model="recommendConfig.cacheMinutes" 
                :min="1" 
                :max="1440"
              />
              <span style="margin-left: 10px; color: #666;">推荐结果缓存时间（分钟）</span>
            </el-form-item>
            <el-form-item label="权重配置">
              <div class="weight-config">
                <div class="weight-item">
                  <span>兴趣匹配：</span>
                  <el-slider v-model="recommendConfig.interestWeight" :min="0" :max="100" />
                </div>
                <div class="weight-item">
                  <span>热门程度：</span>
                  <el-slider v-model="recommendConfig.hotWeight" :min="0" :max="100" />
                </div>
                <div class="weight-item">
                  <span>时间新鲜度：</span>
                  <el-slider v-model="recommendConfig.timeWeight" :min="0" :max="100" />
                </div>
              </div>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveRecommend" :loading="loading">
                <el-icon><Check /></el-icon>
                保存配置
              </el-button>
              <el-button @click="handleClearCache" :loading="loading">
                <el-icon><Delete /></el-icon>
                清除缓存
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="安全配置" name="security">
          <el-form :model="securityConfig" label-width="150px" style="max-width: 600px;">
            <el-form-item label="密码复杂度">
              <el-switch v-model="securityConfig.passwordComplexity" />
              <span style="margin-left: 10px; color: #666;">启用密码复杂度检查</span>
            </el-form-item>
            <el-form-item label="最小密码长度">
              <el-input-number 
                v-model="securityConfig.minPasswordLength" 
                :min="6" 
                :max="20"
              />
            </el-form-item>
            <el-form-item label="登录失败限制">
              <el-input-number 
                v-model="securityConfig.maxLoginAttempts" 
                :min="3" 
                :max="10"
              />
              <span style="margin-left: 10px; color: #666;">最大失败次数</span>
            </el-form-item>
            <el-form-item label="锁定时间">
              <el-input-number 
                v-model="securityConfig.lockMinutes" 
                :min="5" 
                :max="60"
              />
              <span style="margin-left: 10px; color: #666;">账户锁定时间（分钟）</span>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveSecurity" :loading="loading">
                <el-icon><Check /></el-icon>
                保存配置
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Setting, Check, Delete } from '@element-plus/icons-vue'

const activeTab = ref('basic')
const loading = ref(false)

const basicConfig = reactive({
  systemName: '校园活动管理系统',
  systemDescription: '智能推荐 · 高效管理 · 数据驱动',
  adminEmail: 'admin@campus.edu',
  contactPhone: '400-888-8888',
  copyright: '© 2026 校园活动管理系统'
})

const activityConfig = reactive({
  defaultMaxParticipants: 50,
  needAudit: true,
  allowLateRegistration: false,
  autoCancelHours: 24
})

const recommendConfig = reactive({
  algorithm: 'hybrid',
  recommendCount: 10,
  cacheMinutes: 60,
  interestWeight: 40,
  hotWeight: 35,
  timeWeight: 25
})

const securityConfig = reactive({
  passwordComplexity: true,
  minPasswordLength: 6,
  maxLoginAttempts: 5,
  lockMinutes: 30
})

const handleSaveBasic = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success('保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    loading.value = false
  }
}

const handleSaveActivity = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success('保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    loading.value = false
  }
}

const handleSaveRecommend = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success('保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    loading.value = false
  }
}

const handleSaveSecurity = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success('保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    loading.value = false
  }
}

const handleClearCache = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success('缓存清除成功')
  } catch (error) {
    ElMessage.error('清除失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.system-config-page {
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

.weight-config {
  width: 100%;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 8px;
}

.weight-item {
  margin-bottom: 20px;
}

.weight-item span {
  display: inline-block;
  width: 100px;
  font-size: 14px;
  color: #666;
}

:deep(.el-form-item__label) {
  font-weight: 500;
  color: #333;
}

:deep(.el-input__inner),
:deep(.el-textarea__inner) {
  border-radius: 8px;
}

:deep(.el-slider) {
  width: calc(100% - 100px);
  display: inline-block;
  vertical-align: middle;
}
</style>