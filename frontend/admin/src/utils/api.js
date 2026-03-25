import request from '@/utils/request'

// 登录
export function login(data) {
  let url = '/users/login'
  if (data.role === '作者') url = '/zuozhe/login'
  if (data.role === '专家') url = '/zhuanjia/login'
  if (data.role === '编辑') url = '/bianji/login'
  
  return request({
    url,
    method: 'post',
    // 专家与编辑等角色可能需要 URL 参数
    params: {
      username: data.username,
      password: data.password
    },
    // 管理员可能需要 JSON 形式
    data: {
      username: data.username,
      password: data.password,
      role: data.role
    }
  })
}

// 获取当前登录用户信息
export function getSession(role) {
  const urlMap = {
    '管理员': 'users/session',
    '作者': 'zuozhe/session',
    '专家': 'zhuanjia/session',
    '编辑': 'bianji/session'
  }
  return request({
    url: urlMap[role] || 'users/session',
    method: 'get'
  })
}

// 管理员管理
export function getUserList(params) {
  return request({
    url: '/users/page',
    method: 'get',
    params
  })
}

export function getUserInfo(id) {
  return request({
    url: `/users/info/${id}`,
    method: 'get'
  })
}

export function addUser(data) {
  return request({
    url: '/users/save',
    method: 'post',
    data
  })
}

export function updateUser(data) {
  return request({
    url: '/users/update',
    method: 'post',
    data
  })
}

export function deleteUser(id) {
  return request({
    url: `/users/delete`,
    method: 'delete',
    data: [id]
  })
}

// 用户注册（登录前可用）
export function registerUser(data) {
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

// 作者管理
export function getZuozheList(params) {
  return request({
    url: '/zuozhe/page',
    method: 'get',
    params
  })
}

export function getZuozheInfo(id) {
  return request({
    url: `/zuozhe/info/${id}`,
    method: 'get'
  })
}

export function addZuozhe(data) {
  return request({
    url: '/zuozhe/save',
    method: 'post',
    data
  })
}

export function updateZuozhe(data) {
  return request({
    url: '/zuozhe/update',
    method: 'post',
    data
  })
}

export function deleteZuozhe(id) {
  return request({
    url: `/zuozhe/delete`,
    method: 'delete',
    data: [id]
  })
}

// 专家管理
export function getZhuanjiaList(params) {
  return request({
    url: '/zhuanjia/page',
    method: 'get',
    params
  })
}

export function getZhuanjiaInfo(id) {
  return request({
    url: `/zhuanjia/info/${id}`,
    method: 'get'
  })
}

export function addZhuanjia(data) {
  return request({
    url: '/zhuanjia/save',
    method: 'post',
    data
  })
}

export function updateZhuanjia(data) {
  return request({
    url: '/zhuanjia/update',
    method: 'post',
    data
  })
}

export function deleteZhuanjia(id) {
  return request({
    url: `/zhuanjia/delete`,
    method: 'delete',
    data: [id]
  })
}

// 编辑管理
export function getBianjiList(params) {
  return request({
    url: '/bianji/page',
    method: 'get',
    params
  })
}

export function getBianjiInfo(id) {
  return request({
    url: `/bianji/info/${id}`,
    method: 'get'
  })
}

export function addBianji(data) {
  return request({
    url: '/bianji/save',
    method: 'post',
    data
  })
}

export function updateBianji(data) {
  return request({
    url: '/bianji/update',
    method: 'post',
    data
  })
}

export function deleteBianji(id) {
  return request({
    url: `/bianji/delete`,
    method: 'delete',
    data: [id]
  })
}

// 稿件信息管理
export function getGaojianList(params) {
  return request({
    url: '/gaojianxinxi/page',
    method: 'get',
    params
  })
}

export function getGaojianInfo(id) {
  return request({
    url: `/gaojianxinxi/info/${id}`,
    method: 'get'
  })
}

export function addGaojian(data) {
  return request({
    url: '/gaojianxinxi/save',
    method: 'post',
    data
  })
}

export function updateGaojian(data) {
  return request({
    url: '/gaojianxinxi/update',
    method: 'post',
    data
  })
}

export function deleteGaojian(id) {
  return request({
    url: `/gaojianxinxi/delete`,
    method: 'delete',
    data: [id]
  })
}

// 个人稿件管理
export function getGerengaojianList(params) {
  return request({
    url: '/gerengaojian/page',
    method: 'get',
    params
  })
}

export function getGerengaojianInfo(id) {
  return request({
    url: `/gerengaojian/info/${id}`,
    method: 'get'
  })
}

export function addGerengaojian(data) {
  return request({
    url: '/gerengaojian/save',
    method: 'post',
    data
  })
}

export function updateGerengaojian(data) {
  return request({
    url: '/gerengaojian/update',
    method: 'post',
    data
  })
}

export function deleteGerengaojian(id) {
  return request({
    url: `/gerengaojian/delete`,
    method: 'delete',
    data: [id]
  })
}

// 分配信息管理
export function getFenpeixinxiList(params) {
  return request({
    url: '/fenpeixinxi/page',
    method: 'get',
    params
  })
}

export function getFenpeixinxiInfo(id) {
  return request({
    url: `/fenpeixinxi/info/${id}`,
    method: 'get'
  })
}

export function addFenpeixinxi(data) {
  return request({
    url: '/fenpeixinxi/save',
    method: 'post',
    data
  })
}

export function updateFenpeixinxi(data) {
  return request({
    url: '/fenpeixinxi/update',
    method: 'post',
    data
  })
}

export function deleteFenpeixinxi(id) {
  return request({
    url: `/fenpeixinxi/delete`,
    method: 'delete',
    data: [id]
  })
}

// 公告信息管理
export function getNewsList(params) {
  return request({
    url: '/news/page',
    method: 'get',
    params
  })
}

export function getNewsInfo(id) {
  return request({
    url: `/news/info/${id}`,
    method: 'get'
  })
}

export function addNews(data) {
  return request({
    url: '/news/save',
    method: 'post',
    data
  })
}

export function updateNews(data) {
  return request({
    url: '/news/update',
    method: 'post',
    data
  })
}

export function deleteNews(id) {
  return request({
    url: `/news/delete`,
    method: 'delete',
    data: [id]
  })
}

// 留言反馈管理
export function getMessagesList(params) {
  return request({
    url: '/messages/page',
    method: 'get',
    params
  })
}

export function getMessagesInfo(id) {
  return request({
    url: `/messages/info/${id}`,
    method: 'get'
  })
}

export function deleteMessages(id) {
  return request({
    url: `/messages/delete`,
    method: 'delete',
    data: [id]
  })
}

// 类别管理
export function getLeibieList(params) {
  return request({
    url: '/leibie/page',
    method: 'get',
    params
  })
}

export function getLeibieInfo(id) {
  return request({
    url: `/leibie/info/${id}`,
    method: 'get'
  })
}

export function addLeibie(data) {
  return request({
    url: '/leibie/save',
    method: 'post',
    data
  })
}

export function updateLeibie(data) {
  return request({
    url: '/leibie/update',
    method: 'post',
    data
  })
}

export function deleteLeibie(id) {
  return request({
    url: `/leibie/delete`,
    method: 'delete',
    data: [id]
  })
}

// 轮播图配置管理
export function getConfigList(params) {
  return request({
    url: '/config/page',
    method: 'get',
    params
  })
}

export function getConfigInfo(id) {
  return request({
    url: `/config/info/${id}`,
    method: 'get'
  })
}

export function addConfig(data) {
  return request({
    url: '/config/save',
    method: 'post',
    data
  })
}

export function updateConfig(data) {
  return request({
    url: '/config/update',
    method: 'post',
    data
  })
}

export function deleteConfig(id) {
  return request({
    url: `/config/delete`,
    method: 'delete',
    data: [id]
  })
}

// 收藏管理
export function getStoreupList(params) {
  return request({
    url: '/storeup/page',
    method: 'get',
    params
  })
}

export function deleteStoreup(id) {
  return request({
    url: `/storeup/delete`,
    method: 'delete',
    data: [id]
  })
}

// 稿件评论管理
export function getDiscussList(params) {
  return request({
    url: '/discussgaojianxinxi/page',
    method: 'get',
    params
  })
}

export function deleteDiscuss(id) {
  return request({
    url: `/discussgaojianxinxi/delete`,
    method: 'delete',
    data: [id]
  })
}
