<template>
    <article class="project_box">
        <div v-if="props.img_url" class="project_media">
            <img :src="props.img_url" :alt="`${props.title} preview`" class="project_image" loading="lazy" />
        </div>
        <div class="project_item">
            <div class="pro_title">
                {{ props.title }} <span class="year">({{ props.year }})</span>
            </div>
            <div class="authors">
                <p v-html="props.authors"></p>
            </div>
            <div v-if="props.description" class="project_description">
                {{ props.description }}
            </div>
            <div class="items">
                <button v-if="props.pdf_url" class="subitems">
                    <router-link class="subitemsa" :to="{ path: '/pdf', query: { name: props.pdf_url } }" target="_blank">
                        PDF
                    </router-link>
                </button>
                <button v-if="props.code_url" class="subitems">
                    <a :href="props.code_url" target="_blank" rel="noopener noreferrer">Code</a>
                </button>
                <button v-if="props.hugging_face" class="subitems">
                    <a :href="props.hugging_face" target="_blank" rel="noopener noreferrer">HF</a>
                </button>
                <button v-if="props.homepage_url" class="subitems">
                    <a :href="props.homepage_url" target="_blank" rel="noopener noreferrer">Site</a>
                </button>
            </div>
        </div>
    </article>
</template>

<script setup>
const props = defineProps({
    title: String,
    year: String,
    authors: String,
    description: String,
    pdf_url: String,
    hugging_face: String,
    code_url: String,
    img_url: String,
    homepage_url: String,
})
</script>

<style scoped>
.project_box {
    display: grid;
    grid-template-columns: minmax(1.32rem, 28%) minmax(0, 1fr);
    align-items: start;
    gap: 0.14rem;
    width: 100%;
    margin-bottom: 0.18rem;
}

.project_media {
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: 100%;
    aspect-ratio: 16 / 10;
    padding: 0;
    overflow: hidden;
    background: #f4f5f7;
    border: 0.006rem solid color-mix(in srgb, var(--text-color) 18%, transparent);
    border-radius: 0.035rem;
    box-shadow: 0 0.025rem 0.07rem rgba(15, 23, 42, 0.1);
    transition: transform 0.28s ease, box-shadow 0.28s ease;
}

.project_image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 0.4s ease;
}

.project_box:hover .project_media {
    transform: translateY(-0.018rem);
    box-shadow: 0 0.04rem 0.11rem rgba(15, 23, 42, 0.16);
}

.project_box:hover .project_image {
    transform: scale(1.025);
}

.project_item {
    min-width: 0;
}

.pro_title {
    font-weight: 600;
    line-height: 0.145rem;
}

.year {
    font-weight: 500;
    font-size: 80%;
}

.authors {
    font-size: 80%;
    line-height: 0.125rem;
}

.authors p {
    margin: 0.045rem 0;
}

.authors :deep(.tuchu) {
    color: var(--a-color);
}

.project_description {
    opacity: 0.68;
    font-size: 76%;
    font-style: italic;
    line-height: 0.125rem;
}

.items {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.045rem;
    width: 100%;
    margin-top: 0.06rem;
}

.subitems {
    min-width: 0.4rem;
    padding: 0 0.04rem;
    text-align: center;
    opacity: 0.75;
    background-color: transparent;
    font-family: inherit;
    font-size: 80%;
    line-height: 0.145rem;
    color: var(--a-color);
    border: 0.008rem solid color-mix(in srgb, var(--a-color) 70%, transparent);
    cursor: pointer;
    border-radius: 0.02rem;
    transition: opacity 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
}

.subitems:hover {
    opacity: 1;
    background: color-mix(in srgb, var(--a-color) 8%, transparent);
    transform: translateY(-0.01rem);
}

.subitemsa,
.subitems a {
    text-decoration: none;
    color: inherit;
}

@media (max-width: 850px) {
    .project_box {
        grid-template-columns: 1.1rem minmax(0, 1fr);
        gap: 0.1rem;
        margin-bottom: 0.12rem;
    }

    .project_media {
        aspect-ratio: 4 / 3;
    }
}

@media (max-width: 520px) {
    .project_box {
        grid-template-columns: 1fr;
    }

    .project_media {
        aspect-ratio: 16 / 8.5;
    }
}

@media (prefers-reduced-motion: reduce) {
    .project_media,
    .project_image,
    .subitems {
        transition: none;
    }
}
</style>
