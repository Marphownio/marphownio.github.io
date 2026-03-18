<template>
  <div id="blog_article">
    <router-link to="/blogs" class="title0"><< Back to Blogs</router-link>

    <div id="control_article_padding">
            <template v-if="currentBlog">
            <div class="title1">{{ currentBlog.title }}</div>
            <div class="meta">@{{ currentBlog.time }}, {{ currentBlog.platform }}</div>

            <div class="tag-list" v-if="currentBlog.tags && currentBlog.tags.length">
                <span class="tag-item" v-for="tag in currentBlog.tags" :key="`${currentBlog.id}-${tag}`">
                #{{ tag }}
                </span>
            </div>

            <!-- <div class="summary">{{ currentBlog.summary }}</div> -->

            <div class="article-card markdown-body" v-html="articleHtml" @click="handleArticleCardClick"></div>

            <!-- <div class="items">
                <button v-if="currentBlog.url" class="subitems">
                <a :href="currentBlog.url" target="_blank" rel="noopener noreferrer">Source</a>
                </button>
            </div> -->
            </template>

            <template v-else>
            <div class="title1">Article Not Found</div>
            <div class="summary">The requested blog does not exist or has been removed.</div>
            </template>

    </div>



    <div class="spacer-2"></div>
  </div>
</template>

<script setup>
import { computed, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { blogs } from '@/data/blogs'
import { renderMarkdown } from '@/utils/markdown'

const route = useRoute()
let copyButtonResetTimer = null

const currentBlog = computed(() => blogs.find((item) => item.id === route.params.id))

const articleMarkdown = computed(() => {
  if (!currentBlog.value) {
    return ''
  }

  if (currentBlog.value.contentMd) {
    return currentBlog.value.contentMd
  }

  if (currentBlog.value.sections && currentBlog.value.sections.length) {
    return currentBlog.value.sections
      .map((section) => {
        const paragraphs = (section.paragraphs || []).join('\n\n')
        return `## ${section.heading}\n\n${paragraphs}`
      })
      .join('\n\n')
  }

  return ''
})

const articleHtml = computed(() => renderMarkdown(articleMarkdown.value))

const writeToClipboard = async (text) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'absolute'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

const resetCopyButtonLabel = (button) => {
  if (!button) {
    return
  }

  button.textContent = 'Copy'
}

const handleArticleCardClick = async (event) => {
  const button = event.target.closest('.md-copy-button')
  if (!button) {
    return
  }

  const codeElement = button.parentElement?.querySelector('pre code')
  if (!codeElement) {
    return
  }

  try {
    await writeToClipboard(codeElement.textContent || '')
    button.textContent = 'Copied'

    if (copyButtonResetTimer) {
      clearTimeout(copyButtonResetTimer)
    }

    copyButtonResetTimer = window.setTimeout(() => {
      resetCopyButtonLabel(button)
      copyButtonResetTimer = null
    }, 1600)
  } catch {
    button.textContent = 'Failed'

    if (copyButtonResetTimer) {
      clearTimeout(copyButtonResetTimer)
    }

    copyButtonResetTimer = window.setTimeout(() => {
      resetCopyButtonLabel(button)
      copyButtonResetTimer = null
    }, 1600)
  }
}

onUnmounted(() => {
  if (copyButtonResetTimer) {
    clearTimeout(copyButtonResetTimer)
  }
})
</script>

<style scoped>
#blog_article {
  width: 85%;
  color: var(--text-color);
  font-family: Georgia;
}

.title0 {
  font-weight: 500;
  font-size: 0.12rem;
  opacity: 0.8;
}

#control_article_padding{
    padding-left: 1%;
    margin-bottom: 0.5rem;
}

.title1 {
  font-weight: 600;
  font-size: 0.2rem;
  margin-bottom: 0.08rem;
  margin-top: 0.2rem;
  color: var(--head-color);
}

.meta {
  font-size: 0.11rem;
  font-style: italic;
  margin-bottom: 0.08rem;
  opacity: 0.85;
}

.summary {
  width: 92%;
  font-size: 0.11rem;
  line-height: 0.17rem;
  margin-bottom: 0.12rem;
}

.tag-list {
  width: 92%;
  margin-bottom: 0.1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.04rem;
  flex-direction: row;

}

.tag-item {
  font-size: 0.09rem;
  opacity: 0.8;
  padding: 0.01rem 0.03rem;
  border: 0.01rem solid var(--a-color);
  border-radius: 0.04rem;
}

.article-card {
  width: 92%;
  padding: 0;
  border-radius: 0;
  box-shadow: none;
  background: transparent;
}

.markdown-body {
  font-size: 0.11rem;
  line-height: 0.17rem;
}

.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3),
.markdown-body :deep(h4) {
  color: var(--head-color);
  font-weight: 600;
  line-height: 1.35;
  margin-top: 0.1rem;
  margin-bottom: 0.06rem;
}

.markdown-body :deep(h2) {
  font-size: 0.14rem;
}

.markdown-body :deep(h3) {
  font-size: 0.125rem;
}

.markdown-body :deep(p) {
  margin-top: 0.08rem;
  margin-bottom: 0.08rem;
}

.markdown-body :deep(ul),
.markdown-body :deep(ol) {
  margin-top: 0.04rem;
  margin-bottom: 0.04rem;
  padding-left: 0.22rem;
}

.markdown-body :deep(li) {
  margin-bottom: 0.02rem;
}

.markdown-body :deep(a) {
  color: var(--a-color);
  text-decoration: none;
}

.markdown-body :deep(img.md-article-image) {
  display: block;
  width: 80%;
  max-width: 80%;
  max-height: 4.8rem;
  object-fit: contain;
  margin: 0.1rem 0;
  border-radius: 0.04rem;
  background: rgba(0, 0, 0, 0.03);
  border: #848991 solid 0.01rem;
}

.markdown-body :deep(figure.md-video) {
  margin: 0.1rem 0 0.12rem;
}

.markdown-body :deep(figure.md-video iframe) {
  display: block;
  width: 90%;
  aspect-ratio: 16 / 9;
  border: 0;
  border-radius: 0.04rem;
  background: #000;
}

.markdown-body :deep(figure.md-video figcaption) {
  margin-top: 0.04rem;
  font-size: 0.09rem;
  line-height: 0.13rem;
  opacity: 0.75;
  word-break: break-all;
}

.markdown-body :deep(figure.md-video figcaption a) {
  color: var(--a-color);
}

.markdown-body :deep(blockquote) {
  margin: 0.08rem 0;
  padding: 0.04rem 0.08rem;
  border-left: 0.02rem solid var(--a-color);
  opacity: 0.92;
}

.markdown-body :deep(code) {
  font-size: 0.1rem;
  background-color: var(--code-color);
  padding: 0.01rem 0.02rem;
  border-radius: 0.02rem;
}

.markdown-body :deep(pre) {
  background-color: var(--code-color);
  padding: 0.06rem;
  border-radius: 0.03rem;
  overflow-x: auto;
}

.markdown-body :deep(.md-code-block) {
  position: relative;
  margin: 0.08rem 0;
}

.markdown-body :deep(.md-copy-button) {
  position: absolute;
  top: 0.045rem;
  right: 0.06rem;
  z-index: 1;
  border: none;
  border-radius: 0.025rem;
  padding: 0.015rem 0.05rem;
  font-size: 0.08rem;
  line-height: 1.2;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.92);
  background: rgba(255, 255, 255, 0.14);
}

.markdown-body :deep(.md-copy-button:hover) {
  background: rgba(255, 255, 255, 0.22);
}

.markdown-body :deep(pre.md-fence-terminal) {
  background: #202833;
  color: #f1f6f1;
  padding: 0.14rem 0.08rem 0.08rem;
  border-radius: 0.04rem;
  position: relative;
  border: 0.01rem solid rgba(255, 255, 255, 0.12);
  box-sizing: border-box;
}

.markdown-body :deep(.md-code-block-terminal::before) {
  content: attr(data-lang);
  position: absolute;
  top: 0.04rem;
  left: 0.08rem;
  font-size: 0.08rem;
  line-height: 1;
  opacity: 0.58;
  text-transform: uppercase;
  letter-spacing: 0.02rem;
  color: #f1f6f1;
  z-index: 1;
}

.markdown-body :deep(pre.md-fence-terminal code) {
  color: #ebffd8;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
}

.markdown-body :deep(pre code) {
  background-color: transparent;
  padding: 0;
}

.items {
  margin-top: 0.08rem;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: start;
  width: 100%;
  margin-bottom: 0.02rem;
}

.subitems {
  width: 0.5rem;
  padding: 0;
  margin-right: 0.05rem;
  text-align: center;
  opacity: 0.7;
  background-color: transparent;
  font-size: 80%;
  color: var(--a-color);
  border: 0.01rem solid var(--a-color);
  cursor: pointer;
  border-radius: 0.02rem;
}

.subitems a {
  text-decoration: none;
  color: inherit;
}

.spacer-2 {
  height: 0.3rem;
  display: none;
}

@media (max-width: 850px) {
#blog_article {
  width: 100%;
}

.title0 {
  margin-top: 0.1rem;
  margin-left: 2%;
}

.title1 {
  margin-top: 0.1rem;
  margin-left: 5%;
  margin-bottom: 0.07rem;
}

.meta {
  margin-left: 5%;
  margin-bottom: 0.08rem;
}

.summary {
  width: 90%;
  margin-left: 5%;
}

.tag-list {
  width: 90%;
  margin-left: 5%;
}

.article-card {
  width: 90%;
  margin-left: 5%;
}

.spacer-2 {
  height: 0.3rem;
  display: block;
}
}
</style>