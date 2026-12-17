<script setup>
defineProps({
    href: String,
    type: {
        type: String,
        default: 'button'
    }
})

defineEmits(['click'])
</script>

<template>
    <a v-if="href" :href="href" class="baseButton" @click="$emit('click', $event)">
        <slot></slot>
    </a>
    <button v-else :type="type" class="baseButton" @click="$emit('click', $event)">
        <slot></slot>
    </button>
</template>

<style lang="scss" scoped>
.baseButton {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    border: solid 1px var(--color-accent);
    border-radius: 2rem;
    background-color: transparent;
    color: var(--color-accent);
    padding: 0.65rem 1rem;
    font-family: var(--font-main);
    font-size: clamp(0.85rem, 1vw, 0.95rem);
    font-weight: 600;
    text-align: center;
    line-height: 1.4;
    cursor: pointer;
    transition: all 0.3s ease-in-out;

    &:hover {
        background-color: var(--color-accent);
        color: var(--color-white);
    }
}
</style>
