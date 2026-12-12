<template>
    <div class="list_detail">
        <svg
            v-if="props.icon_type !== '0'"
            class="list_head"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            <template v-if="props.icon_type === '1'">
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
            </template>
            <template v-else-if="props.icon_type === '2'">
                <path d="M3 10l9-5 9 5-9 5-9-5z" />
                <path d="M7 12.5V17c3 2 7 2 10 0v-4.5M21 10v6" />
            </template>
            <template v-else-if="props.icon_type === '3'">
                <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
            </template>
            <template v-else>
                <path d="M12 3l2.1 4.9L19 10l-4.9 2.1L12 17l-2.1-4.9L5 10l4.9-2.1L12 3z" />
                <path d="M19 16l.8 1.7L22 19l-2.2 1.3L19 22l-.8-1.7L16 19l2.2-1.3L19 16z" />
            </template>
        </svg>

        <div :class="props.icon_type === '0' ? 'list_date' : 'list_text'"><slot>{{ props.msg }}</slot></div>
    </div>
</template>

<script setup>
const props = defineProps({
    msg:String,
    icon_type:String,
})
</script>
<style scoped>
.list_detail{
    display: flex;
    flex-direction: row;
    justify-content: start;
    align-items: flex-start;
    gap: 0.055rem;
    width: 100%;
    line-height: 0.17rem;
    margin-top:0.02rem;
}

.list_date{
    opacity: 0.7;
    font-size: 80%;
    margin-top: -0.08rem;
    line-height: 0.13rem;
    min-height: 0.13rem;
    padding-left: 0.225rem;
}
.list_head{
    display: block;
    width: 0.17rem;
    height: 0.17rem;
    flex: 0 0 0.17rem;
    color: var(--a-color);
    opacity: 0.72;
}
</style>
