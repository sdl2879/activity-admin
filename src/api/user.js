// 导入请求工具函数
import request from '../utils/request'

/**
 * 获取用户列表
 */
export const getUserList = (params = {}) => {
  const defaultParams = { pageNum: 1, pageSize: 10 }
  const finalParams = { ...defaultParams, ...params }
  return request.get('/users', { params: finalParams })
}

/**
 * 根据ID获取用户信息
 */
export const getUserById = (id) => {
  if (!id) {
    return Promise.reject(new Error('用户ID不能为空'))
  }
  return request.get(`/users/${id}`)
}

/**
 * 创建用户
 */
export const createUser = (data) => {
  if (!data || !data.username) {
    return Promise.reject(new Error('用户名不能为空'))
  }
  return request.post('/users', data)
}

/**
 * 更新用户信息
 */
export const updateUser = (id, data) => {
  if (!id) {
    return Promise.reject(new Error('用户ID不能为空'))
  }
  return request.put(`/users/${id}`, data)
}

/**
 * 删除用户
 */
export const deleteUser = (id) => {
  if (!id) {
    return Promise.reject(new Error('用户ID不能为空'))
  }
  return request.delete(`/users/${id}`)
}

/**
 * 批量删除用户
 */
export const batchDeleteUser = (ids) => {
  if (!ids || !Array.isArray(ids) || ids.length === 0) {
    return Promise.reject(new Error('用户ID列表不能为空'))
  }
  return request.delete('/users/batch', { data: ids })
}

/**
 * 更新用户状态
 */
export const updateUserStatus = (id, status) => {
  if (!id) {
    return Promise.reject(new Error('用户ID不能为空'))
  }
  if (status === undefined || status === null) {
    return Promise.reject(new Error('用户状态不能为空'))
  }
  return request.put(`/users/${id}/status`, null, { params: { status } })
}

/**
 * 重置用户密码
 */
export const resetPassword = (id, newPassword) => {
  if (!id) {
    return Promise.reject(new Error('用户ID不能为空'))
  }
  if (!newPassword) {
    return Promise.reject(new Error('新密码不能为空'))
  }
  return request.put(`/users/${id}/password`, { newPassword })
}

/**
 * 更新用户兴趣标签
 */
export const updateUserInterests = (id, interestTags) => {
  if (!id) {
    return Promise.reject(new Error('用户ID不能为空'))
  }
  if (!interestTags) {
    return Promise.reject(new Error('兴趣标签不能为空'))
  }
  return request.put(`/users/${id}/interests`, { interestTags })
}

/**
 * 获取热门活动列表
 */
export const getHotActivities = (limit = 10) => {
  return request.get('/statistics/hot', { params: { limit } })
}