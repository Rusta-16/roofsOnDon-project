<script setup>
import BaseButton from './BaseButton.vue'

defineProps({
    product: {
        type: Object,
        required: true
    }
})

defineEmits(['select'])
</script>

<template>
    <article class="productCard">

        <img :src="product.image" :alt="product.name" loading="lazy">

        <div class="productDescription">

            <h3>{{ product.name }}</h3>

            <p>{{ product.description }}</p>

            <div class="priceBlock">
                <span>{{ product.price }}</span>

                <BaseButton href="#contacts" @click="$emit('select', product.name)">
                    Выбрать →
                </BaseButton>
            </div>

        </div>

    </article>
</template>

<style lang="scss" scoped>
.productCard {
    display: flex;
    flex-direction: column;
    background-color: var(--color-card, #f7f5ef);
    border: solid 1px var(--color-border, #b5b4a1);
    border-radius: 1rem;
    overflow: hidden;
    min-width: 0;

    img {
        display: block;
        width: 100%;
        aspect-ratio: 3 / 2;
        object-fit: cover;
    }

    .productDescription {
        display: flex;
        flex-direction: column;
        flex: 1;
        padding: 1rem;
        gap: 0.4rem;

        h3 {
            font-family: var(--font-heading);
            font-size: clamp(1.05rem, 1.5vw, 1.2rem);
            font-weight: 600;
            line-height: 1.3;
        }

        p {
            color: var(--color-text);
            font-size: 0.9rem;
            line-height: 1.5;
        }

        .priceBlock {
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            margin-top: auto;
            padding-top: 0.8rem;

            span {
                font-weight: 600;
                font-size: 0.9rem;
            }
        }
    }
}
</style>
