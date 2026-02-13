// 导入请求工具函数
import request from '../utils/request'

/**
 * 获取标签列表
 * 根据查询参数获取标签列表（支持分页、筛选等）
 * @param {Object} params - 查询参数
 * @returns {Promise} 请求Promise对象
 */
export const getTagList = (params) => {
  return request.get('/tags', { params })
}

/**
 * 获取所有标签
 * 获取系统中的全部标签列表
 * @returns {Promise} 请求Promise对象
 */
export const getAllTags = () => {
  return request.get('/tags/all')
}

/**
 * 根据分类获取标签
 * 获取指定分类下的所有标签
 * @param {String} category - 分类名称
 * @returns {Promise} 请求Promise对象
 */
export const getTagsByCategory = (category) => {
  return request.get(`/tags/category/${category}`)
}

/**
 * 创建标签
 * 向服务器提交新标签信息
 * @param {Object} data - 标签数据
 * @returns {Promise} 请求Promise对象
 */
export const createTag = (data) => {
  return request.post('/tags', data)
}

/**
 * 更新标签信息
 * 修改指定ID的标签信息
 * @param {Number} id - 标签ID
 * @param {Object} data - 更新的标签数据
 * @returns {Promise} 请求Promise对象
 */
export const updateTag = (id, data) => {
  return request.put(`/tags/${id}`, data)
}

/**
 * 删除标签
 * 删除指定ID的标签
 * @param {Number} id - 标签ID
 * @returns {Promise} 请求Promise对象
 */
export const deleteTag = (id) => {
  return request.delete(`/tags/${id}`)
}
