// 导入请求工具函数
import request from '../utils/request'

/**
 * 获取系统日志列表
 * 根据查询参数获取系统日志列表（支持分页、筛选等）
 * @param {Object} params - 查询参数，如分页、操作类型、时间范围等
 * @returns {Promise} 请求Promise对象
 */
export const getLogList = (params) => {
  return request.get('/logs', { params })
}

/**
 * 获取指定用户的操作日志
 * 获取特定用户的所有操作日志
 * @param {Number} userId - 用户ID
 * @param {Object} params - 查询参数
 * @returns {Promise} 请求Promise对象
 */
export const getUserLogs = (userId, params) => {
  return request.get(`/logs/user/${userId}`, { params })
}
