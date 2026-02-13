// 导入请求工具函数
import request from '../utils/request'

/**
 * 获取评论列表
 * 根据查询参数获取评论列表
 * @param {Object} params - 查询参数
 * @returns {Promise} 请求Promise对象
 */
export const getCommentList = (params) => {
  return request.get('/comments', { params })
}

/**
 * 根据ID获取评论
 * 获取指定ID的评论详情
 * @param {Number} id - 评论ID
 * @returns {Promise} 请求Promise对象
 */
export const getCommentById = (id) => {
  return request.get(`/comments/${id}`)
}

/**
 * 删除评论
 * 删除指定ID的评论
 * @param {Number} id - 评论ID
 * @returns {Promise} 请求Promise对象
 */
export const deleteComment = (id) => {
  return request.delete(`/comments/${id}`)
}

/**
 * 获取指定活动的评论
 * 根据活动ID获取该活动的所有评论
 * @param {Number} activityId - 活动ID
 * @param {Object} params - 查询参数
 * @returns {Promise} 请求Promise对象
 */
export const getActivityComments = (activityId, params) => {
  return request.get(`/activities/${activityId}/comments`, { params })
}