// 导入请求工具函数
import request from '../utils/request'

/**
 * 获取活动列表
 * 根据查询参数获取活动列表
 * @param {Object} params - 查询参数，如分页、筛选条件等
 * @returns {Promise} 请求Promise对象
 */
export const getActivityList = (params) => {
  return request.get('/activities', { params })
}

/**
 * 根据ID获取活动详情
 * 获取指定ID的活动详细信息
 * @param {Number} id - 活动ID
 * @returns {Promise} 请求Promise对象
 */
export const getActivityById = (id) => {
  return request.get(`/activities/${id}`)
}

/**
 * 创建活动
 * 向服务器提交新活动信息
 * @param {Object} data - 活动数据
 * @returns {Promise} 请求Promise对象
 */
export const createActivity = (data) => {
  return request.post('/activities', data)
}

/**
 * 更新活动信息
 * 修改指定ID的活动信息
 * @param {Number} id - 活动ID
 * @param {Object} data - 更新的活动数据
 * @returns {Promise} 请求Promise对象
 */
export const updateActivity = (id, data) => {
  return request.put(`/activities/${id}`, data)
}

/**
 * 删除活动
 * 删除指定ID的活动
 * @param {Number} id - 活动ID
 * @returns {Promise} 请求Promise对象
 */
export const deleteActivity = (id) => {
  return request.delete(`/activities/${id}`)
}

/**
 * 审核活动
 * 对指定活动进行审核操作
 * @param {Number} id - 活动ID
 * @param {Number} auditStatus - 审核状态（如通过、拒绝等）
 * @param {String} auditRemark - 审核备注
 * @returns {Promise} 请求Promise对象
 */
export const auditActivity = (id, auditStatus, auditRemark) => {
  return request.post(`/activities/${id}/audit`, null, {
    params: { auditStatus, auditRemark }
  })
}

/**
 * 获取推荐活动
 * 根据用户ID获取个性化推荐活动
 * @param {Number} userId - 用户ID
 * @param {Number} limit - 返回数量限制，默认为10
 * @returns {Promise} 请求Promise对象
 */
export const getRecommendedActivities = (userId, limit = 10) => {
  return request.get('/recommend', { params: { userId, limit } })
}

/**
 * 获取概览统计信息
 * 获取系统整体的关键指标统计
 * @returns {Promise} 请求Promise对象
 */
export const getStatistics = () => {
  return request.get('/statistics/overview')
}

/**
 * 获取分类统计信息
 * 按活动分类统计活动数量
 * @returns {Promise} 请求Promise对象
 */
export const getCategoryStatistics = () => {
  return request.get('/statistics/category')
}

/**
 * 获取分类详细统计信息
 * 获取各分类的详细统计信息（包括活动数量、浏览量、点赞数等）
 * @returns {Promise} 请求Promise对象
 */
export const getCategoryDetailStatistics = () => {
  return request.get('/statistics/category-detail')
}

/**
 * 获取活动趋势数据
 * 按日期统计每日新增活动数量
 * @param {Number} days - 统计天数，默认为30天
 * @returns {Promise} 请求Promise对象
 */
export const getActivityTrend = (days = 30) => {
  return request.get('/statistics/trend', { params: { days } })
}

/**
 * 获取活动散点图数据
 * 用于可视化展示活动的浏览量、参与人数、点赞数等关系
 * @returns {Promise} 请求Promise对象
 */
export const getActivityScatterData = () => {
  return request.get('/statistics/scatter')
}

/**
 * 获取活动状态统计
 * 按活动状态统计活动数量
 * @returns {Promise} 请求Promise对象
 */
export const getStatusStatistics = () => {
  return request.get('/statistics/status')
}

/**
 * 获取热门活动列表
 * 按浏览量排序，返回指定数量的热门活动
 * @param {Number} limit - 返回数量限制，默认为10
 * @returns {Promise} 请求Promise对象
 */
export const getHotActivities = (limit = 10) => {
  return request.get('/statistics/hot', { params: { limit } })

}
