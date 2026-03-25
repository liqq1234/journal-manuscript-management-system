import request from '@/api'

export function getConfigList(params) {
  return request({
    url: '/config/list',
    method: 'get',
    params
  })
}

export function getNewsList(params) {
  return request({
    url: '/news/list',
    method: 'get',
    params
  })
}

export function getNewsDetail(id) {
  return request({
    url: `/news/detail/${id}`,
    method: 'get'
  })
}

export function getManuscriptList(params) {
  return request({
    url: '/gaojianxinxi/list',
    method: 'get',
    params
  })
}

export function getManuscriptDetail(id) {
  return request({
    url: `/gaojianxinxi/detail/${id}`,
    method: 'get'
  })
}

export function addManuscript(data) {
  return request({
    url: '/gaojianxinxi/add',
    method: 'post',
    data
  })
}

export function updateManuscript(data) {
  return request({
    url: '/gaojianxinxi/update',
    method: 'post',
    data
  })
}

export function deleteManuscript(ids) {
  return request({
    url: '/gaojianxinxi/delete',
    method: 'post',
    data: ids
  })
}

export function getCategoryList(params) {
  return request({
    url: '/leibie/list',
    method: 'get',
    params
  })
}

export function getExpertList(params) {
  return request({
    url: '/zhuanjia/list',
    method: 'get',
    params
  })
}

export function getAssignmentList(params) {
  return request({
    url: '/fenpeixinxi/page',
    method: 'get',
    params
  })
}

export function getMessageList(params) {
  return request({
    url: '/messages/list',
    method: 'get',
    params
  })
}

export function addMessage(data) {
  return request({
    url: '/messages/add',
    method: 'post',
    data
  })
}

export function getPersonalManuscriptList(params) {
  return request({
    url: '/gerengaojian/page',
    method: 'get',
    params
  })
}

export function getPersonalManuscriptDetail(id) {
  return request({
    url: `/gerengaojian/info/${id}`,
    method: 'get'
  })
}

export function addPersonalManuscript(data) {
  return request({
    url: '/gerengaojian/add',
    method: 'post',
    data
  })
}

export function updatePersonalManuscript(data) {
  return request({
    url: '/gerengaojian/update',
    method: 'post',
    data
  })
}

export function deletePersonalManuscript(ids) {
  return request({
    url: '/gerengaojian/delete',
    method: 'post',
    data: ids
  })
}

// 收藏相关
export function addStoreup(data) {
  return request({
    url: '/storeup/add',
    method: 'post',
    data
  })
}

export function deleteStoreup(ids) {
  return request({
    url: '/storeup/delete',
    method: 'post',
    data: ids
  })
}

// 评论相关
export function getDiscussList(params) {
  return request({
    url: '/discussgaojianxinxi/list',
    method: 'get',
    params
  })
}

export function addDiscuss(data) {
  return request({
    url: '/discussgaojianxinxi/add',
    method: 'post',
    data
  })
}

export function updateAssignment(data) {
  return request({
    url: '/fenpeixinxi/update',
    method: 'post',
    data
  })
}
