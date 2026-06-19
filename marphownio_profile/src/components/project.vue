<template>
    <div class="project_box">
        <div class="project_img">
            <img v-if="props.img_url" :src="props.img_url" alt="project image" class="project_image" />
        </div>
        <div class="project_item">
            <div class="pro_title">
                {{ props.title }} <p class="year">({{ props.year }})</p>
            </div>
            <div class="authors">
                <p v-html="props.authors"></p>
            </div>
            <div class="items" id="project_items">
                <button class="subitems">
                    <router-link class="subitemsa" :to="{ path: '/pdf', query: { name: props.pdf_url } }" target="_blank">
                    PDF
                    </router-link>
                </button>
                <button class="subitems">
                    <a :href="props.code_url" target="_blank">Code</a>
                </button>
                <button v-if="hugging_face"  class="subitems">
                    <a :href="props.hugging_face" target="_blank">HF</a>
                </button>
                <button v-if="homepage_url"  class="subitems">
                    <a :href="props.homepage_url" target="_blank">Site</a>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    title:String,
    year:String,
    authors:String,
    description:String,
    pdf_url:String,
    hugging_face:String,
    code_url:String,
    img_url:String,
    BibTex:String,
    homepage_url:String,
})
const showModal = ref(false);

import { ref, unref } from 'vue'
import { ClickOutside as vClickOutside } from 'element-plus'

const buttonRef = ref()
const popoverRef = ref()
const onClickOutside = () => {
  unref(popoverRef).popperRef?.delayHide?.()
}
</script>
<style>
#project_items {
    margin-top: -0.02rem;

}
.year {
    display: inline; /* 将 <p> 标签变为行内元素 */
    /* opacity: 0.7; */
    font-weight: 500;
    font-size: 80%;
}
.project_box{
    display: flex;
    flex-direction: row;
    align-items: stretch;
    margin-bottom : 0.2rem;
    width: 100%;
}

.project_item{
    display: flex;
    flex-direction: column;
    align-items: start;
    width: 100%;
    margin-bottom: 0.1rem;
}
.bibtitle{
    font-weight: 800;
    line-height: 0.12rem;
}
.bibcode{
    font-family: 'Times New Roman', Times, serif;
    font-size: 0.09rem;
    line-height: 0.12rem;
}

.pro_title{
    /* padding-left: 1%;
    border-left: 0.02rem  solid #F5EFE7; */
    font-weight: 600;
    margin-top: 0;
}
.subitemsa {
  text-decoration: none; /* 去掉默认的下划线 */
  color: inherit;        /* 继承父元素的颜色 */
}

/* 去掉 router-link 激活状态的样式 */
.subitemsa.router-link-exact-active,
.subitemsa.router-link-active {
  color: inherit;        /* 禁止激活链接的颜色变化 */
  text-decoration: none; /* 禁止激活链接的下划线 */
}
a{
    text-decoration:none;
    color: inherit; 
}
.project_description{
    opacity: 0.7;
    font-size: 80%;
    font-style: italic;
}
.items{
    margin-top: 0.05rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: start;
    width: 100%;
    margin-bottom: 0.05rem;
}
.subitems{
    width: 0.4rem;
    padding: 0;
    margin-right: 0.05rem;
}

.subitems {
    text-align:center;
    opacity: 0.7;
    background-color: transparent;
    font-size: 80%;     /* 字体大小 */
    /* font-weight: 600; */
    color: var(--a-color);;
    border: 0.01rem solid var(--a-color);;  /* 设置四周边框，边框宽度为2px，颜色为蓝色 */
    cursor: pointer;     /* 鼠标指针变为点击样式 */
    border-radius: 0.02rem;   /* 圆角，5px为圆角半径 */
}


.tuchu{
    color: var(--a-color);
}

.project_img {
    width: 35%;
    display: flex;
    /* align-items: flex-start; */
    flex-direction: column;
    /* justify-content: center; */
    align-self: stretch; /* 强制与兄弟项等高 */
}
.project_image{
    width:  85%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: 0.05rem;
    display: block;
    border: 0.01rem solid rgba(0, 0, 0, 0.5);
    box-shadow: 0.03rem 0.03rem 0.1rem rgba(0, 0, 0, 0.3);
}
@media (max-width: 850px) {
.project_box{
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    margin-bottom : 0.05rem;
}
.pro_title{
    margin-top: 0.03rem;
}
.project_img {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-self: stretch; /* 强制与兄弟项等高 */
    margin-bottom: 0.05rem;
}
.project_image{
    width:  55%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: 0.02rem;
    display: block;
    border: 0.01rem solid rgba(0, 0, 0, 0.5);
    box-shadow: 0.03rem 0.03rem 0.1rem rgba(0, 0, 0, 0.5);
}
}
</style>