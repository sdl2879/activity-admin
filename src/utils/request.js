// 导入axios库和Element Plus消息组件
import axios from 'axios'
import { ElMessage } from 'element-plus'

// 创建axios实例，配置基础URL和超时时间
const request = axios.create({
    // API基础路径
    baseURL: '/api',
    // 请求超时时间（毫秒）
    timeout: 10000
})

// 添加请求拦截器
request.interceptors.request.use(
    // 请求成功发送前的处理函数
    config => {
        // 从本地存储获取认证令牌
        const token = localStorage.getItem('token')
        // 如果存在令牌，在请求头中添加Authorization字段
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    // 请求发送失败的处理函数
    error => {
        return Promise.reject(error)
    }
)

// 添加响应拦截器
request.interceptors.response.use(
    // 响应成功接收的处理函数
    response => {
        // 获取响应数据
        const res = response.data
        // 检查响应状态码，如果不是200则表示请求失败
        if (res.code !== 200) {
            // 显示错误消息
            ElMessage.error(res.message || '请求失败')
            // 返回拒绝的Promise，携带错误信息
            return Promise.reject(new Error(res.message || '请求失败'))
        }
        // 成功时返回实际数据
        return res.data
    },
    // 响应错误的处理函数
    error => {
        // 显示错误消息
        ElMessage.error(error.message || '网络错误')
        // 返回拒绝的Promise
        return Promise.reject(error)
    }
)

// 导出配置好的axios实例
export default request
