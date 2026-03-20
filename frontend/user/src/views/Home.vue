<template>
  <Layout>
    <div class="home-page">
      <div class="banner">
        <el-carousel v-if="swiperList.length > 0" height="420px">
          <el-carousel-item v-for="(item, index) in swiperList" :key="index">
            <img :src="$baseUrl + '/' + item.img" alt="" />
          </el-carousel-item>
        </el-carousel>
      </div>

      <div class="container">
      <div class="section news-section">
        <div class="section-title">
          <span class="title-en">HOME NEWS</span>
          <span class="title-cn">公告信息</span>
        </div>
        <div v-if="newsList.length === 0" class="empty-tip">暂无公告</div>
        <div class="news-list" v-else>
          <div class="news-item news-item-main" @click="goNewsDetail(newsList[0].id)">
            <img :src="$baseUrl + '/' + newsList[0].picture" alt="" class="news-img" />
            <div class="news-content">
              <h3 class="news-title">{{ newsList[0].title }}</h3>
              <p class="news-desc">{{ newsList[0].introduction }}</p>
              <span class="news-time">{{ newsList[0].addtime }}</span>
            </div>
          </div>
          <div class="news-item-list">
            <div
              class="news-item-small"
              v-for="(item, index) in newsList.slice(1, 5)"
              :key="index"
              @click="goNewsDetail(item.id)"
            >
              <h4 class="news-title">{{ item.title }}</h4>
              <span class="news-time">{{ item.addtime }}</span>
            </div>
          </div>
        </div>
        <div class="more-btn" @click="$router.push('/news')">查看更多</div>
      </div>
      </div>

      <div class="section manuscript-section">
        <div class="section-title">
          <span class="title-en">DATA SHOW</span>
          <span class="title-cn">稿件信息展示</span>
        </div>
        <div v-if="manuscriptList.length === 0" class="empty-tip">暂无稿件信息</div>
        <div class="manuscript-list" v-else>
          <div
            class="manuscript-item"
            v-for="(item, index) in manuscriptList"
            :key="index"
            @click="goManuscriptDetail(item.id)"
          >
            <img :src="$baseUrl + '/' + item.fengmian" alt="" class="manuscript-img" />
            <div class="manuscript-info">
              <h4 class="manuscript-name">{{ item.mingcheng }}</h4>
            </div>
          </div>
        </div>
        <div class="more-btn" @click="$router.push('/manuscript')">查看更多</div>
      </div>
    </div>
  </Layout>
</template>

<script>
import Layout from '@/components/Layout.vue'
import { getConfigList, getNewsList, getManuscriptList } from '@/api/manuscript'

export default {
  name: 'Home',
  components: { Layout },
  data() {
    return {
      swiperList: [],
      newsList: [],
      manuscriptList: []
    }
  },
  mounted() {
    this.getSwiperList()
    this.getNewsList()
    this.getManuscriptList()
  },
  methods: {
    async getSwiperList() {
      try {
        const res = await getConfigList({ page: 1, limit: 5 })
        if (res.data && res.data.list) {
          this.swiperList = res.data.list
            .filter(item => item.value)
            .map(item => ({
              img: item.value
            }))
        }
      } catch (e) {
        console.error(e)
      }
    },
    async getNewsList() {
      try {
        const res = await getNewsList({ page: 1, limit: 6 })
        if (res.data && res.data.list) {
          this.newsList = res.data.list
        }
      } catch (e) {
        console.error(e)
      }
    },
    async getManuscriptList() {
      try {
        const res = await getManuscriptList({ page: 1, limit: 8, sfsh: '是' })
        if (res.data && res.data.list) {
          this.manuscriptList = res.data.list
        }
      } catch (e) {
        console.error(e)
      }
    },
    goNewsDetail(id) {
      this.$router.push(`/news/detail/${id}`)
    },
    goManuscriptDetail(id) {
      this.$router.push(`/manuscript/detail/${id}`)
    }
  }
}
</script>

<style scoped>
.home-page {
  background: #f5f5f5;
  min-height: 100vh;
}

.banner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.empty-tip {
  padding: 40px;
  text-align: center;
  color: #999;
}

.container {
  width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.section {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.section-title {
  text-align: center;
  padding: 20px 0;
  border-bottom: 1px solid #eee;
  margin-bottom: 20px;
}

.section-title .title-en {
  display: block;
  font-size: 14px;
  color: #999;
  margin-bottom: 5px;
}

.section-title .title-cn {
  display: block;
  font-size: 20px;
  color: #333;
  font-weight: bold;
}

.news-list {
  display: flex;
  gap: 20px;
}

.news-item-main {
  flex: 1;
  cursor: pointer;
}

.news-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px;
}

.news-content {
  padding: 15px 0;
}

.news-title {
  font-size: 16px;
  color: #333;
  margin-bottom: 10px;
}

.news-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-time {
  font-size: 12px;
  color: #999;
}

.news-item-list {
  width: 300px;
}

.news-item-small {
  padding: 15px 0;
  border-bottom: 1px solid #eee;
  cursor: pointer;
}

.news-item-small .news-title {
  font-size: 14px;
  margin-bottom: 8px;
}

.more-btn {
  text-align: center;
  padding: 15px;
  color: #409eff;
  cursor: pointer;
}

.more-btn:hover {
  color: #66b1ff;
}

.manuscript-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.manuscript-item {
  cursor: pointer;
}

.manuscript-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px;
}

.manuscript-info {
  padding: 10px 0;
}

.manuscript-name {
  font-size: 14px;
  color: #333;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
