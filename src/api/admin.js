import request from '@/utils/request'

/**
 * 管理员登录
 * @param {Object} data - {username, password}
 */
export const adminLogin = (data) => {
  return request({
    url: '/admin/login',
    method: 'post',
    data
  })
}

/**
 * 管理员退出登录
 */
export const adminLogout = () => {
  return request({
    url: '/admin/logout',
    method: 'post'
  })
}
