<template>
    <div id="profile">
        <div>
            <img id="my_avatar" src="/images/0.jpeg" width="440" height="440" alt="Portrait of Wuyuao Mai" />
        </div>
        <div id="name">Wuyuao Mai</div>
        <div class="lab">PhD Student<br></div>
        <div id="school"><a href="https://www.sii.edu.cn/">SII</a> & <a href="https://www.fudan.edu.cn/">FDU</a></div>
        <div id="email2">maiwuyuao20 [at] fudan.edu.cn</div>
        <div id="last_updated">Last updated: 2026/09/30</div>
        <!-- <div id="email2">wuyuaom [at] acm.org</div> -->
        <div id="refs">
            <a class="ref-link" href="mailto:maiwuyuao20@fudan.edu.cn" aria-label="Email" title="Email">
                <svg class="ref-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 5h18v14H3z"/><path d="M3 6l9 7 9-7"/></svg>
            </a>
            <a class="ref-link" href="https://scholar.google.com/citations?user=RHLR0xUAAAAJ" target="_blank" rel="noopener noreferrer" aria-label="Google Scholar" title="Google Scholar">
                <svg class="ref-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 10l9-6 9 6-9 6-9-6z"/><path d="M7 13v4c3 2 7 2 10 0v-4"/></svg>
            </a>
            <a class="ref-link" href="https://github.com/Marphownio" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                <svg class="ref-icon ref-icon-fill" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0112 6.82a9.6 9.6 0 012.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0012 2z"/></svg>
            </a>
            <a class="ref-link" href="https://music.163.com/#/artist?id=12554858" target="_blank" rel="noopener noreferrer" aria-label="NetEase Music" title="NetEase Music">
                <svg class="ref-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg>
            </a>
            <router-link class="ref-link cv-link" :to="{ path: '/pdf', query: { name: 'resume_en.pdf' } }" target="_blank" aria-label="Preview CV" title="Preview CV">
                <span>CV</span>
            </router-link>
        </div>
        <p class="motto">
            <span
                v-for="(motto, index) in mottos"
                :key="motto"
                class="motto-text"
                :class="{ 'is-current': index === currentMotto }"
                :aria-hidden="index !== currentMotto"
            >{{ motto }}</span>
        </p>
        <!-- <div id="buttons">
            <span>Academy</span>
            <el-divider direction="vertical" />
            <span>Music</span>
            <el-divider direction="vertical" border-style="dashed" />
            <span>photography</span>
        </div> -->
    </div>
    
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const mottos = [
    'Focus, then switch gears.',
    'Keep updating your priors.',
    'Let your work serve your life.',
]
const currentMotto = ref(0)
let rotationTimer
let motionPreference

function updateRotation() {
    window.clearInterval(rotationTimer)
    if (motionPreference.matches || mottos.length < 2) return

    rotationTimer = window.setInterval(() => {
        currentMotto.value = (currentMotto.value + 1) % mottos.length
    }, 5500)
}

onMounted(() => {
    motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    motionPreference.addEventListener('change', updateRotation)
    updateRotation()
})

onBeforeUnmount(() => {
    window.clearInterval(rotationTimer)
    motionPreference?.removeEventListener('change', updateRotation)
})
</script>

<style scoped>
#profile{
    width: 70%;
    color: var(--text-color);
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items:center;
    font-family: Georgia;
    animation: profile-enter 0.65s ease both;
}
#name{
    font-size: 0.18rem;
    font-weight: 800;
    margin-top: 0.2rem;
    margin-bottom: 0.15rem;
    color: var(--head-color);
}
.motto {
    display: grid;
    max-width: min(100%, 28ch);
    margin: 0.14rem 0 0;
    color: var(--text-color);
    opacity: 0.8;
    font-size: 0.095rem;
    font-style: italic;
    font-weight: 400;
    line-height: 1.5;
    text-align: center;
}
.motto-text {
    grid-area: 1 / 1;
    align-self: start;
    opacity: 0;
    visibility: hidden;
    transition: opacity 280ms ease, visibility 0s linear 280ms;
}
.motto-text.is-current {
    opacity: 1;
    visibility: visible;
    transition: opacity 440ms ease 280ms;
}
#email{
    font-size: 0.095rem;
    /* font-weight: 800; */
    opacity: 0.75;
    /* margin-bottom: 0.1rem; */
}
#email2{
    font-size: 0.095rem;
    /* font-weight: 800; */
    opacity: 0.75;
    margin-bottom: 0.1rem;
}
#last_updated{
    font-size: 0.085rem;
    opacity: 0.5;
    margin-bottom: 0.08rem;
}
#school{
    font-size: 0.12rem;
    margin-bottom: 0.1rem;
}
a{
    text-decoration:none;
    /* color: #37474f; */
    color: var(--a-color);
}
.ref-link{
    display: inline-flex;
    width: 0.17rem;
    height: 0.17rem;
    flex: 0 0 0.17rem;
    align-items: center;
    justify-content: center;
    color: var(--text-color);
    opacity: 0.65;
    transition: opacity 0.2s, transform 0.2s;
}
.ref-link:hover{
    opacity: 1;
    transform: translateY(-0.01rem);
}
.ref-icon{
    display: block;
    width: 0.15rem;
    height: 0.15rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
}
.ref-icon-fill{
    fill: currentColor;
    stroke: none;
}
.cv-link{
    width: auto;
    flex-basis: auto;
    font-size: 0.085rem;
    font-weight: 700;
}
#refs{
    min-height: 0.17rem;
    display: flex;
    flex-direction: row;
    gap: 0.075rem;
    justify-content: center;
    align-items: center;
}
.lab{
    font-size: 0.12rem;
    margin-bottom: 0.05rem;
}
#my_avatar{
    width:1.1rem;
	height:1.1rem;
    position: relative;
    border-radius:50%;
    box-shadow: 0 0.04rem 0.12rem rgba(15, 23, 42, 0.16);
    transition: transform 0.35s ease, box-shadow 0.35s ease;
}
#my_avatar:hover{
    transform: translateY(-0.025rem) scale(1.02);
    box-shadow: 0 0.06rem 0.16rem rgba(15, 23, 42, 0.22);
}
@keyframes profile-enter {
    from {
        opacity: 0;
        transform: translateY(0.08rem);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@media (max-width: 850px) {
#school{
    font-size: 0.12rem;
    margin-bottom: 0.05rem;
}
#school{
    font-size: 0.11rem;
}
.lab{
    font-size: 0.11rem;
}
#name{
    font-size: 0.16rem;
    font-weight: 800;
    margin-top: 0.035rem;
    margin-bottom: 0.05rem;
}
#my_avatar{
    width:0.82rem;
	height:0.82rem;
    position: relative;
    border-radius:50%;
}
#email2{
    font-size: 0.095rem;
    /* font-weight: 800; */
    opacity: 0.75;
    margin-bottom: 0.01rem;
}
#last_updated{
    font-size: 0.08rem;
    opacity: 0.5;
    margin-bottom: 0rem;
    margin-top: 0.05rem;
}
#refs{
    gap: 0.065rem;
    margin-bottom: -0.05rem;
}
#profile{
    width: 78%;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items:center;
    font-family: Georgia;
    margin-bottom:0.25rem;
}
}

@media (prefers-reduced-motion: reduce) {
.motto-text,
.motto-text.is-current {
    transition: none;
}
#profile{
    animation: none;
}
#my_avatar{
    transition: none;
}
}
</style>
