<script setup>
import { ref } from 'vue'
import BaseButton from './ui/BaseButton.vue'


defineProps({
    service: {
        type: Object,
        required: true
    },
    large: Boolean
})

const showDetails = ref(false)
</script>

<template>
    <article class="serviceCard" :class="{ largeCard: large }">

        <div class="servicePhoto">
            <img :src="service.image" :alt="service.name" loading="lazy">
        </div>

        <div class="serviceDescription">
            <h3>{{ service.name }}</h3>

            <p v-if="service.subtitle">{{ service.subtitle }}</p>

            <p v-if="showDetails" class="serviceDetails">
                {{ service.description }}
            </p>

            <div class="buttonBlock">
                <BaseButton :aria-expanded="showDetails" @click="showDetails = !showDetails">
                    {{ showDetails ? 'Свернуть ↑' : 'Подробнее →' }}
                </BaseButton>

                <BaseButton v-if="showDetails" href="#contacts">
                    Оставить заявку
                </BaseButton>
            </div>
        </div>

    </article>
</template>

<style lang="scss" scoped>
.serviceCard {
    display: flex;
    flex-direction: column;
    min-width: 0;
    border: solid 1px var(--color-border);
    border-radius: 1rem;
    background-color: var(--color-card);
    overflow: hidden;

    .servicePhoto {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;

        img {
            position: absolute;
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    .serviceDescription {
        display: flex;
        flex-direction: column;
        flex: 1;
        gap: 0.6rem;
        padding: 1rem;

        h3 {
            font-family: var(--font-heading);
            font-size: clamp(1.05rem, 1.5vw, 1.2rem);
            font-weight: 600;
            line-height: 1.3;
        }

        p {
            font-size: clamp(0.9rem, 1.2vw, 1rem);
            line-height: 1.5;
        }

        .serviceDetails {
            margin-top: 0.25rem;
        }

        .buttonBlock {
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            gap: 0.5rem;
            margin-top: auto;
            padding-top: 0.35rem;
        }
    }

    &.largeCard {
        .servicePhoto {
            aspect-ratio: 4 / 3;
        }

        .serviceDescription {
            h3 {
                font-size: clamp(1.35rem, 2.4vw, 2rem);
            }
        }
    }

    @media (min-width: 600px) {
        &.largeCard {
            grid-column: span 2;

            .servicePhoto {
                aspect-ratio: 16 / 9;
            }
        }
    }

    @media (min-width: 1024px) {
        &.largeCard {
            grid-column: span 1;
            grid-row: span 2;

            .servicePhoto {
                flex: 1;
                min-height: 20rem;
                aspect-ratio: auto;
            }

            .serviceDescription {
                flex: 0 0 auto;
            }
        }
    }
}
</style>
