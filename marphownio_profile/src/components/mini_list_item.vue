<template>
    <div class="mini_list_detail">
        <div :class="props.icon_type === '0' ? 'mini_date' : 'mini_text'">{{ props.msg }}</div>
    </div>
</template>

<script setup>
const props = defineProps({
    msg:String,
    icon_type:String,
})
</script>
<style scoped>
.mini_list_detail{
    display: flex;
    flex-direction: row;
    justify-content: start;
    align-items: center;
    width: 100%;
}
.mini_date{
    opacity: 0.7;
    font-size: 80%;
    line-height: 0.13rem;
    margin-top: -0.01rem;
    margin-bottom: 0.015rem;
    padding-left: 0.225rem;
}
</style>
