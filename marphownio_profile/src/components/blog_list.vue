<template>
  <div id="blog_list">
    <router-link to="/" class="title0"><< Back to Homepage</router-link>
    <div class="title1">Blogs</div>
    <div class="intro">
    <p>Welcome! This is a collection of my writings, including technical articles, notes, and personal life journals. I hope you find something interesting and insightful here. 
    </p>
    
    <p>Feel free to explore and share your thoughts with me!</p>
    </div>

    <div class="blog-controls">
      <div class="filter-group">
        <label class="filter-label" for="platform-filter">Blog Type</label>
        <select id="platform-filter" v-model="selectedPlatform" class="filter-select">
          <option value="">All</option>
          <option v-for="platform in platformOptions" :key="platform" :value="platform">
            {{ platform }}
          </option>
        </select>
      </div>

      <div class="result-count">{{ filteredBlogs.length }} posts</div>
    </div>

    <div v-if="paginatedBlogs.length" class="blog-results">
      <div v-for="item in paginatedBlogs" :key="item.id">
        <blog_detail
          class="blog_detail"
          :id="item.id"
          :title="item.title"
          :platform="item.platform"
          :time="item.time"
          :summary="item.summary"
          :url="item.url"
          :tags="item.tags"
        />
      </div>
    </div>

    <div v-else class="empty-state">No posts match the selected filters.</div>

    <div class="pagination" v-if="totalPages > 1">
      <button class="page-button" type="button" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)">
        Prev
      </button>
      <button
        v-for="page in totalPages"
        :key="page"
        class="page-button"
        :class="{ active: page === currentPage }"
        type="button"
        @click="goToPage(page)"
      >
        {{ page }}
      </button>
      <button class="page-button" type="button" :disabled="currentPage === totalPages" @click="goToPage(currentPage + 1)">
        Next
      </button>
    </div>

    <div class="spacer-2"></div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import blog_detail from './blog_details.vue'
import { blogs } from '@/data/blogs'

const pageSize = 5
const selectedPlatform = ref('')
const currentPage = ref(1)

const platformOptions = computed(() => {
  return [...new Set(blogs.map((item) => item.platform).filter(Boolean))]
})

const filteredBlogs = computed(() => {
  return blogs.filter((item) => {
    const matchesPlatform = !selectedPlatform.value || item.platform === selectedPlatform.value

    return matchesPlatform
  })
})

const totalPages = computed(() => {
  return Math.max(1, Math.ceil(filteredBlogs.value.length / pageSize))
})

const paginatedBlogs = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredBlogs.value.slice(start, start + pageSize)
})

const goToPage = (page) => {
  currentPage.value = Math.min(Math.max(page, 1), totalPages.value)
}

watch(selectedPlatform, () => {
  currentPage.value = 1
})

watch(totalPages, (pages) => {
  if (currentPage.value > pages) {
    currentPage.value = pages
  }
})
</script>

<style scoped>
#blog_list {
  width: 85%;
  color: var(--text-color);
  font-family: Georgia;
}

.title1 {
  font-weight: 600;
  font-size: 0.2rem;
  margin-bottom: 0.12rem;
  margin-top: 0.2rem;
  color: var(--head-color);
}

.title0 {
  font-weight: 500;
  font-size: 0.12rem;
  opacity: 0.8;
}

.intro {
  width: 92%;
  font-size: 0.11rem;
  line-height: 0.16rem;
  margin-bottom: 0.14rem;
  opacity: 0.9;
}

.blog-controls {
  width: 92%;
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: 0.08rem;
  margin-bottom: 0.14rem;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.03rem;
}

.filter-label {
  font-size: 0.09rem;
  opacity: 0.75;
}

.filter-select {
  min-width: 0.95rem;
  height: 0.22rem;
  padding: 0 0.05rem;
  box-sizing: border-box;
  border: 0.01rem solid var(--a-color);
  border-radius: 0.03rem;
  color: var(--text-color);
  background-color: var(--bg-color);
  font-family: Georgia;
  font-size: 0.1rem;
}

.page-button {
  height: 0.22rem;
  padding: 0 0.08rem;
  box-sizing: border-box;
  border: 0.01rem solid var(--a-color);
  border-radius: 0.03rem;
  color: var(--a-color);
  background-color: transparent;
  font-family: Georgia;
  font-size: 0.1rem;
  cursor: pointer;
}

.page-button:hover:not(:disabled),
.page-button.active {
  color: var(--bg-color);
  background-color: var(--a-color);
}

.page-button:disabled {
  cursor: not-allowed;
  opacity: 0.4;
}

.result-count {
  margin-bottom: 0.03rem;
  font-size: 0.1rem;
  opacity: 0.75;
}

.blog-results {
  width: 87%;
}

.blog_detail {
  margin-bottom: 0.1rem;
}

.empty-state {
  width: 92%;
  margin: 0 auto;
  padding: 0.12rem 0;
  font-size: 0.11rem;
  opacity: 0.75;
}

.pagination {
  width: 92%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.05rem;
  margin: 0.12rem auto 0;
}

.pagination .page-button {
  min-width: 0.32rem;
}

.spacer-2 {
  height: 0.3rem;
  display: none;
}

@media (max-width: 850px) {
#blog_list {
  width: 100%;
}

.title0 {
  margin-top: 0.1rem;
  margin-left: 2%;
}

.title1 {
  margin-top: 0.1rem;
  margin-left: 5%;
  margin-bottom: 0.1rem;
}

.intro {
  width: 90%;
  margin-left: 5%;
  margin-bottom: 0.12rem;
}

.blog-controls {
  width: 90%;
  margin-left: 5%;
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: 0.06rem;
  margin-bottom: 0.14rem;
}

.filter-group {
  min-width: 0;
}

.filter-select {
  width: 100%;
  min-width: 0;
  height: 0.26rem;
  font-size: 0.105rem;
}

.result-count {
  width: 100%;
  margin-left: 0;
  margin-bottom: 0;
  text-align: left;
}

.blog-results {
  width: 100%;
}

.blog_detail {
  margin-bottom: 0.12rem;
}

.empty-state,
.pagination {
  width: 90%;
  margin-left: 5%;
}

.pagination {
  justify-content: flex-start;
  gap: 0.06rem;
  margin-top: 0.14rem;
}

.page-button {
  min-width: 0.36rem;
  height: 0.26rem;
}

.spacer-2 {
  height: 0.3rem;
  display: block;
}
}
</style>
