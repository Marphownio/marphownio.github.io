<template>
  <div id="blog_list">
    <router-link to="/" class="title0"><< Back to Homepage</router-link>
    <div class="title1">Blogs</div>
    <div class="intro">
    <p>Welcome! This is a collection of my writings, including technical articles, notes, and personal life journals. I hope you find something interesting and insightful here. 
    </p>
    
    <p>Feel free to explore and share your thoughts with me!</p>
    </div>
    <div v-for="item in blog_details" :key="item.id">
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

    <div class="spacer-2"></div>
  </div>
</template>

<script setup>
import blog_detail from './blog_details.vue'
import { blogs } from '@/data/blogs'

const blog_details = blogs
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

.blog_detail {
  margin-bottom: 0.1rem;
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

.spacer-2 {
  height: 0.3rem;
  display: block;
}
}
</style>