// 导入请求工具函数
import request from '../utils/request'

/**
 * 用户登录
 * 向服务器提交用户名和密码进行身份验证
 * @param {Object} data - 登录数据，包含用户名和密码
 * @returns {Promise} 请求Promise对象
 */
export const login = (data) => {
  return request.post('/auth/login', data)
}

/**
 * 用户注册
 * 向服务器提交用户注册信息
 * @param {Object} data - 注册数据，包含用户名、密码等信息
 * @returns {Promise} 请求Promise对象
 */
export const register = (data) => {
  return request.post('/auth/register', data)
}
