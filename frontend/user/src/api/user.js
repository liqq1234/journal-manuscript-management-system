import request from './index'

export function login(data) {
  let url = '/users/login'
  if (data.role === '作者') url = '/zuozhe/login'
  if (data.role === '专家') url = '/zhuanjia/login'
  if (data.role === '编辑') url = '/bianji/login'
  
  return request({
    url,
    method: 'post',
    params: {
      username: data.username,
      password: data.password
    }
  })
}

export function register(data) {
  let url = '/users/register'
  const postData = {
    mima: data.password
  }
  
  if (data.role === '作者') {
    url = '/zuozhe/register'
    postData.zhanghao = data.username
    postData.xingming = data.username
  } else if (data.role === '专家') {
    url = '/zhuanjia/register'
    postData.zhuanjiazhanghao = data.username
    postData.zhuanjiaxingming = data.username
  } else if (data.role === '编辑') {
    url = '/bianji/register'
    postData.bianjizhanghao = data.username
    postData.bianjixingming = data.username
  } else {
    postData.username = data.username
  }

  return request({
    url,
    method: 'post',
    data: postData
  })
}

export function getUserInfo() {
  const role = localStorage.getItem('role')
  let url = '/users/session'
  if (role === '作者') url = '/zuozhe/session'
  if (role === '专家') url = '/zhuanjia/session'
  if (role === '编辑') url = '/bianji/session'
  
  return request({
    url,
    method: 'get'
  })
}

export function logout() {
  const role = localStorage.getItem('role')
  let url = '/users/logout'
  if (role === '作者') url = '/zuozhe/logout'
  if (role === '专家') url = '/zhuanjia/logout'
  if (role === '编辑') url = '/bianji/logout'
  
  return request({
    url,
    method: 'get'
  })
}
