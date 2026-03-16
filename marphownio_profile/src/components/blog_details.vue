<template>
  <div class="post-container">
    <div class="post-content">
      <div class="post-header">
        <span>@{{ blog.time }}</span>
        <span v-if="blog.platform">, {{ blog.platform }}</span>
      </div>
      <router-link class="post-title" :to="{ name: 'blog-detail', params: { id: blog.id } }">
        {{ blog.title }}
      </router-link>
      <p class="post-text">{{ blog.summary }}</p>
      <div class="tag-list" v-if="blog.tags && blog.tags.length">
        <span class="tag-item" v-for="tag in blog.tags" :key="`${blog.title}-${tag}`">
          #{{ tag }}
        </span>
      </div>
      <!-- <div class="items">
        <button class="subitems">
          <router-link class="subitemsa" :to="{ name: 'blog-detail', params: { id: blog.id } }">Read</router-link>
        </button>
        <button v-if="blog.url" class="subitems">
          <a :href="blog.url" target="_blank" rel="noopener noreferrer">Source</a>
        </button>
      </div> -->
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const blog = defineProps({
  id: String,
  title: String,
  platform: String,
  time: String,
  summary: String,
  url: String,
  tags: Array,
})
</script>

<style scoped>
.post-container {
  max-width: 95%;
  margin: 0 auto;
  padding: 0.05rem;
  border-radius: 0.05rem;
  box-shadow: 0.01rem 0.01rem 0.08rem rgba(0, 0, 0, 0.6);
}

.post-content {
  padding: 0.1rem;
}

.post-header {
  font-size: 0.14rem;
  font-weight: 500;
  font-style: italic;
  color: var(--head-color);
}

.post-title {
  display: inline-block;
  margin-top: 0.05rem;
  margin-bottom: 0.04rem;
  font-size: 0.13rem;
  font-weight: 600;
  text-decoration: none;
  color: var(--a-color);
}

.post-title.router-link-active,
.post-title.router-link-exact-active {
  color: var(--a-color);
}

.post-text {
  margin-top: 0.02rem;
  line-height: 0.15rem;
  color: var(--text-color);
  font-size: 0.11rem;
}

.tag-list {
  margin-top: 0.03rem;
  margin-bottom: 0.02rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.04rem;
}

.tag-item {
  font-size: 0.09rem;
  opacity: 0.8;
  padding: 0.01rem 0.03rem;
  border: 0.01rem solid var(--a-color);
  border-radius: 0.04rem;
}

.items {
  margin-top: 0.05rem;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: start;
  width: 100%;
  margin-bottom: 0.02rem;
}

.subitems {
  width: 0.4rem;
  padding: 0;
  margin-right: 0.05rem;
  text-align: center;
  opacity: 0.7;
  background-color: transparent;
  font-size: 0.1rem;
  color: var(--a-color);
  border: 0.01rem solid var(--a-color);
  cursor: pointer;
  border-radius: 0.02rem;
}

.subitems a {
  text-decoration: none;
  color: inherit;
}

.subitemsa {
  text-decoration: none;
  color: inherit;
}

@media (max-width: 850px) {
.post-container {
  width: 90%;
}

.post-header {
  font-size: 0.13rem;
}

.post-title {
  font-size: 0.12rem;
}
}
</style>