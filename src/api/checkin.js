// 导入请求工具函数
import request from '../utils/request'

/**
 * 签到
 * 用户参加活动时进行签到
 * @param {Object} data - 签到数据，包含活动ID和用户ID等信息
 * @returns {Promise} 请求Promise对象
 */
export const checkIn = (data) => {
  return request.post('/check-in', data)
}

/**
 * 检查用户是否已签到
 * 检查指定用户是否已在指定活动中签到
 * @param {Number} activityId - 活动ID
 * @param {Number} userId - 用户ID
 * @returns {Promise} 请求Promise对象，返回布尔值表示是否已签到
 */
export const hasCheckedIn = (activityId, userId) => {
  return request.get('/check-in/check', { params: { activityId, userId } })
}

/**
 * 获取所有签到列表
 * 管理员可以查看所有签到记录
 * @param {Object} params - 查询参数
 * @returns {Promise} 请求Promise对象
 */
export const getAllCheckInList = (params) => {
  return request.get('/check-in', { params })
}

/**
 * 获取指定活动的签到列表
 * 根据活动ID获取该活动的签到记录
 * @param {Number} activityId - 活动ID
 * @param {Object} params - 查询参数
 * @returns {Promise} 请求Promise对象
 */
export const getCheckInList = (activityId, params) => {
  return request.get(`/check-in/activity/${activityId}`, { params })
}

/**
 * 获取用户签到记录
 * 获取指定用户的所有签到记录
 * @param {Number} userId - 用户ID
 * @returns {Promise} 请求Promise对象
 */
export const getUserCheckIns = (userId) => {
  return request.get(`/check-in/user/${userId}`)
}

/**
 * 获取活动签到人数
 * 获取指定活动的签到总人数
 * @param {Number} activityId - 活动ID
 * @returns {Promise} 请求Promise对象，返回签到人数
 */
export const getCheckInCount = (activityId) => {
  return request.get(`/check-in/count/${activityId}`)
}
