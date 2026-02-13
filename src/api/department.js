// src/api/department.js
import request from '../utils/request'

/**
 * 获取部门列表
 */
export const getDepartmentList = () => {
    return request.get('/departments')
}

/**
 * 根据部门编码获取专业列表
 * @param {string} deptCode - 部门编码（如"01"、"06"）
 * @returns {Promise<{code: number, data: Array}>} 请求Promise对象
 */
export const getMajorListByDeptCode = (deptCode) => {
    if (!deptCode) {
        return Promise.reject(new Error('部门编码不能为空'))
    }
    return request.get(`/departments/${deptCode}/majors`)
}

/**
 * 获取所有专业列表
 */
export const getAllMajors = () => {
    return request.get('/majors')
}

/**
 * 根据专业编码获取专业详情
 * @param {string} majorCode - 专业编码（如"0601"）
 * @returns {Promise<{code: number, data: Object}>} 请求Promise对象
 */
export const getMajorByCode = (majorCode) => {
    return request.get(`/majors/${majorCode}`)
}