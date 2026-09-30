<template>
    <article class="essay_item">
        <div v-if="props.img_url" class="essay_media">
            <img
                :src="props.img_url"
                :alt="`${props.title} preview`"
                class="essay_image"
                loading="lazy"
            />
        </div>

        <div class="essay_body">
            <div class="essay_title">
                {{ props.title }} <span class="year">({{ props.year }})</span>
            </div>
            <div class="authors">
                <p v-html="props.authors"></p>
            </div>
            <div class="conference">
                {{ props.conference }}
            </div>
            <div class="items">
                <button v-if="pdf_url" class="subitems">
                    <router-link class="subitemsa" :to="{ path: '/pdf', query: { name: props.pdf_url } }" target="_blank">
                        PDF
                    </router-link>
                </button>
                <button v-if="arxiv_url" class="subitems">
                    <a :href="props.arxiv_url" target="_blank" rel="noopener noreferrer">arXiv</a>
                </button>
                <button v-if="code_url" class="subitems">
                    <a :href="props.code_url" target="_blank" rel="noopener noreferrer">Code</a>
                </button>
                <button v-if="BibTex" class="subitems" @click="openCitation">
                    BibTeX
                </button>
                <button v-if="doi_url" class="subitems">
                    <a :href="props.doi_url" target="_blank" rel="noopener noreferrer">DOI</a>
                </button>
                <button v-if="site_url" class="subitems">
                    <a :href="props.site_url" target="_blank" rel="noopener noreferrer">Site</a>
                </button>
            </div>
        </div>

        <Teleport to="body">
            <Transition name="norem-citation">
                <div v-if="showModal" class="norem-citation_backdrop" role="presentation" @click.self="closeCitation">
                    <section
                        class="norem-citation_dialog"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="citation-title"
                    >
                        <header class="norem-citation_header">
                            <div>
                                <div id="citation-title" class="norem-citation_title">BibTeX</div>
                                <div class="norem-citation_paper">{{ props.title }}</div>
                            </div>
                            <button class="norem-citation_close" type="button" aria-label="Close citation" title="Close" @click="closeCitation">
                                &times;
                            </button>
                        </header>
                        <pre class="norem-citation_code">{{ plainBibTex }}</pre>
                        <footer class="norem-citation_footer">
                            <button class="norem-citation_copy" type="button" aria-live="polite" @click="copyCitation">
                                {{ copyLabel }}
                            </button>
                        </footer>
                    </section>
                </div>
            </Transition>
        </Teleport>
    </article>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

const props = defineProps({
    title: String,
    year: String,
    authors: String,
    conference: String,
    pdf_url: String,
    site_url: String,
    code_url: String,
    BibTex: String,
    doi_url: String,
    arxiv_url: String,
    img_url: String,
})

const showModal = ref(false)
const copyState = ref('idle')
let copyStateTimer

const plainBibTex = computed(() => {
    if (!props.BibTex) return ''
    const parser = new DOMParser()
    const text = parser.parseFromString(props.BibTex.replace(/<\/br>/gi, '\n'), 'text/html').body.textContent
    const lines = text.split('\n').map((line) => line.trim()).filter(Boolean)
    return lines.map((line, index) => index > 0 && line !== '}' ? `    ${line}` : line).join('\n')
})

const copyLabel = computed(() => ({
    idle: 'Copy citation',
    copied: 'Copied',
    failed: 'Copy failed',
}[copyState.value]))

function onKeydown(event) {
    if (event.key === 'Escape') closeCitation()
}

function openCitation() {
    copyState.value = 'idle'
    showModal.value = true
    document.addEventListener('keydown', onKeydown)
}

function closeCitation() {
    showModal.value = false
    document.removeEventListener('keydown', onKeydown)
}

function legacyCopy(text) {
    const activeElement = document.activeElement
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;'
    document.body.appendChild(textarea)
    textarea.select()
    textarea.setSelectionRange(0, textarea.value.length)

    try {
        return document.execCommand('copy')
    } finally {
        textarea.remove()
        activeElement?.focus()
    }
}

async function copyCitation() {
    let succeeded = false

    try {
        if (window.isSecureContext && navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(plainBibTex.value)
            succeeded = true
        } else {
            succeeded = legacyCopy(plainBibTex.value)
        }
    } catch {
        succeeded = legacyCopy(plainBibTex.value)
    }

    copyState.value = succeeded ? 'copied' : 'failed'
    clearTimeout(copyStateTimer)
    copyStateTimer = setTimeout(() => {
        copyState.value = 'idle'
    }, 2000)
}

onBeforeUnmount(() => {
    document.removeEventListener('keydown', onKeydown)
    clearTimeout(copyStateTimer)
})
</script>

<style scoped>
.essay_item {
    display: grid;
    grid-template-columns: minmax(1.32rem, 28%) minmax(0, 1fr);
    align-items: start;
    gap: 0.14rem;
    width: 100%;
    margin-bottom: 0.17rem;
}

.essay_media {
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border: 0.006rem solid color-mix(in srgb, var(--text-color) 18%, transparent);
    border-radius: 0.035rem;
    background: #f4f5f7;
    box-shadow: 0 0.025rem 0.07rem rgba(15, 23, 42, 0.1);
    transition: transform 0.28s ease, box-shadow 0.28s ease;
}

.essay_image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition: transform 0.4s ease;
}

.essay_item:hover .essay_media {
    transform: translateY(-0.018rem);
    box-shadow: 0 0.04rem 0.11rem rgba(15, 23, 42, 0.16);
}

.essay_item:hover .essay_image {
    transform: scale(1.025);
}

.essay_body {
    min-width: 0;
}

.essay_title {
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

.conference {
    opacity: 0.7;
    font-size: 80%;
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

.norem-citation_backdrop {
    position: fixed;
    inset: 0;
    z-index: 2000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(10, 15, 25, 0.58);
    backdrop-filter: blur(5px);
}

.norem-citation_dialog {
    width: min(680px, 92vw);
    max-height: min(620px, 85vh);
    overflow: hidden;
    color: var(--text-color);
    background: var(--bg-color);
    border: 1px solid color-mix(in srgb, var(--text-color) 18%, transparent);
    border-radius: 8px;
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.3);
}

.norem-citation_header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 18px;
    padding: 20px 22px 16px;
    border-bottom: 1px solid color-mix(in srgb, var(--text-color) 12%, transparent);
}

.norem-citation_title {
    color: var(--head-color);
    font: 700 20px/1.2 Georgia, "Times New Roman", serif;
}

.norem-citation_paper {
    max-width: 560px;
    margin-top: 6px;
    opacity: 0.62;
    font: 12px/1.4 Georgia, "Times New Roman", serif;
}

.norem-citation_close {
    width: 32px;
    height: 32px;
    flex: 0 0 32px;
    padding: 0;
    color: var(--text-color);
    background: transparent;
    border: 0;
    border-radius: 50%;
    cursor: pointer;
    font: 300 28px/28px Arial, sans-serif;
    opacity: 0.62;
}

.norem-citation_close:hover {
    opacity: 1;
    background: color-mix(in srgb, var(--text-color) 9%, transparent);
}

.norem-citation_code {
    box-sizing: border-box;
    width: calc(100% - 44px);
    max-height: min(390px, 55vh);
    margin: 18px 22px 0;
    padding: 16px;
    overflow: auto;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    color: var(--text-color);
    background: var(--code-color);
    border: 1px solid color-mix(in srgb, var(--text-color) 10%, transparent);
    border-radius: 6px;
    font: 13px/1.55 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.norem-citation_footer {
    display: flex;
    justify-content: flex-end;
    padding: 14px 22px 20px;
}

.norem-citation_copy {
    min-width: 112px;
    padding: 8px 14px;
    color: var(--bg-color);
    background: var(--text-color);
    border: 0;
    border-radius: 5px;
    cursor: pointer;
    font: 600 13px/1.2 Georgia, "Times New Roman", serif;
}

.norem-citation-enter-active,
.norem-citation-leave-active {
    transition: opacity 0.2s ease;
}

.norem-citation-enter-active .norem-citation_dialog,
.norem-citation-leave-active .norem-citation_dialog {
    transition: transform 0.22s ease, opacity 0.2s ease;
}

.norem-citation-enter-from,
.norem-citation-leave-to,
.norem-citation-enter-from .norem-citation_dialog,
.norem-citation-leave-to .norem-citation_dialog {
    opacity: 0;
}

.norem-citation-enter-from .norem-citation_dialog,
.norem-citation-leave-to .norem-citation_dialog {
    transform: translateY(12px) scale(0.985);
}

@media (max-width: 850px) {
    .essay_item {
        grid-template-columns: 1.1rem minmax(0, 1fr);
        gap: 0.1rem;
        margin-bottom: 0.16rem;
    }

    .essay_media {
        aspect-ratio: 4 / 3;
    }

    .essay_title {
        line-height: 0.135rem;
    }

    .norem-citation_backdrop {
        padding: 14px;
    }

    .norem-citation_dialog {
        width: 100%;
        max-height: 88vh;
    }

    .norem-citation_header {
        padding: 16px 16px 13px;
    }

    .norem-citation_code {
        width: calc(100% - 32px);
        margin: 14px 16px 0;
        padding: 13px;
        font-size: 11px;
    }

    .norem-citation_footer {
        padding: 12px 16px 16px;
    }
}

@media (max-width: 520px) {
    .essay_item {
        grid-template-columns: 1fr;
    }

    .essay_media {
        width: 100%;
        aspect-ratio: 16 / 8.5;
    }
}

@media (prefers-reduced-motion: reduce) {
    .essay_media,
    .essay_image,
    .subitems,
    .norem-citation-enter-active,
    .norem-citation-leave-active,
    .norem-citation-enter-active .norem-citation_dialog,
    .norem-citation-leave-active .norem-citation_dialog {
        transition: none;
    }
}
</style>
