export function jump(url) {
  window.location.href = url
}

export function add0(m) {
  return m < 10 ? '0' + m : m
}

export function formatShijian(shijian) {
  if (!shijian) return ''
  const time = new Date(shijian)
  const y = time.getFullYear()
  const m = time.getMonth() + 1
  const d = time.getDate()
  const h = time.getHours()
  const mm = time.getMinutes()
  const s = time.getSeconds()
  return y + '-' + add0(m) + '-' + add0(d) + ' ' + add0(h) + ':' + add0(mm) + ':' + add0(s)
}

export function formatShijianChuo(shijian) {
  if (!shijian) return ''
  return formatShijian(shijian)
}

export function getQueryString(name) {
  const reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i')
  const r = window.location.search.substr(1).match(reg)
  if (r != null) {
    return decodeURIComponent(r[2])
  }
  return null
}
