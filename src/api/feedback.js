// 导入请求工具函数
import request from '../utils/request'

/**
 * 提交反馈
 * 向服务器提交用户反馈信息
 * @param {Object} data - 反馈数据
 * @returns {Promise} 请求Promise对象
 */
export const submitFeedback = (data) => {
  return request.post('/feedback', data)
}

/**
 * 获取所有反馈列表
 * 管理员可以查看所有反馈信息
 * @param {Object} params - 查询参数
 * @returns {Promise} 请求Promise对象
 */
export const getAllFeedbackList = (params) => {
  return request.get('/feedback', { params })
}

/**
 * 获取指定活动的反馈列表
 * 根据活动ID获取对应的反馈信息
 * @param {Number} activityId - 活动ID
 * @param {Object} params - 查询参数
 * @returns {Promise} 请求Promise对象
 */
export const getFeedbackList = (activityId, params) => {
  return request.get(`/feedback/activity/${activityId}`, { params })
}

/**
 * 获取指定活动的反馈统计
 * 获取活动的反馈统计信息
 * @param {Number} activityId - 活动ID
 * @returns {Promise} 请求Promise对象
 */
export const getFeedbackStatistics = (activityId) => {
  return request.get(`/feedback/statistics/${activityId}`)
}
