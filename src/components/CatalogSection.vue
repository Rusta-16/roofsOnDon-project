<script setup>
import { ref, computed } from 'vue'
import { categories, products } from '../data/catalog.js'
import ProductCard from './ui/ProductCard.vue'

defineEmits(['select'])

const activeCategory = ref('all')
const showAll = ref(false)

// computed пересчитывает список, когда меняется категория или showAll.
const visibleProducts = computed(() => {
    let result = products

    if (activeCategory.value !== 'all') {
        result = products.filter(product => product.category === activeCategory.value)
    }

    if (activeCategory.value === 'all' && !showAll.value) {
        return result.slice(0, 6)
    }

    return result
})

function changeCategory(category) {
    activeCategory.value = category
    showAll.value = false
}
</script>

<template>
    <section class="catalogSection" id="catalog">

        <div class="catalogHeading">
            <h2>Каталог кровли</h2>
            <p>Выберите покрытие для вашей крыши</p>
        </div>

        <div class="categories">
            <button v-for="category in categories" :key="category.id"
                :class="{ active: activeCategory === category.id }" :aria-pressed="activeCategory === category.id"
                type="button" @click="changeCategory(category.id)">
                {{ category.name }}
            </button>
        </div>

        <p class="catalogNote">
            Демонстрационные цены; актуальную стоимость уточняйте у специалиста.
        </p>

        <div class="catalogGrid">
            <ProductCard v-for="product in visibleProducts" :key="product.id" :product="product"
                @select="$emit('select', $event)" />
        </div>

        <div v-if="activeCategory === 'all'" class="showAllBlock">
            <BaseButton @click="showAll = !showAll">
                {{ showAll ? 'Свернуть каталог' : 'Показать все материалы' }}
            </BaseButton>
        </div>

        <div class="consultationBlock">
            <div class="consultationDescription">
                <h3>Не знаете, какую кровлю выбрать?</h3>
                <p>Поможем подобрать материал под ваш дом и бюджет.</p>
            </div>

            <BaseButton href="#contacts" @click="$emit('select', 'Консультация по материалам')">
                Получить консультацию
            </BaseButton>
        </div>

    </section>
</template>

<style lang="scss" scoped>
.catalogSection {
    --color-card: #f7f5ef;
    --color-border: #b5b4a1;
    --color-banner: #d3d5c2;

    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 76rem;
    margin: 0 auto;
    padding: clamp(2rem, 4vw, 4rem) clamp(1rem, 3vw, 2rem);
    background-color: var(--color-background);
    gap: clamp(1rem, 2vw, 1.5rem);

    .catalogHeading {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 0.6rem;
        padding-bottom: 0.6rem;

        h2 {
            font-family: var(--font-heading);
            font-size: clamp(1.7rem, 3vw, 2.5rem);
            font-weight: 700;
        }

        p {
            color: var(--color-primary);
            font-size: clamp(1rem, 1.5vw, 1.25rem);
            line-height: 1.5;
        }
    }

    .categories {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.6rem;
        padding-top: 1rem;
        border-top: solid 1px var(--color-border);

        button {
            border: solid 1px var(--color-border);
            border-radius: 2rem;
            background-color: var(--color-card);
            color: var(--color-text);
            padding: 0.65rem 1rem;
            font-family: var(--font-main);
            font-size: clamp(0.85rem, 1vw, 0.95rem);
            text-align: center;
            cursor: pointer;
            transition: all 0.3s ease-in-out;

            &:hover {
                border-color: var(--color-primary);
            }

            &.active {
                background-color: var(--color-primary);
                border-color: var(--color-primary);
                color: var(--color-white);
            }
        }
    }

    .catalogNote {
        text-align: center;
        font-size: 0.85rem;
        line-height: 1.5;
        color: var(--color-primary);
    }

    .catalogGrid {
        display: grid;
        grid-template-columns: 1fr;
        gap: clamp(1rem, 2vw, 1.4rem);
    }

    .showAllBlock {
        display: flex;
        justify-content: center;
    }

    .consultationBlock {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 1rem;
        padding: clamp(1rem, 2vw, 1.5rem);
        margin-top: 0.5rem;
        border: solid 1px var(--color-border);
        border-radius: 1rem;
        background-color: var(--color-banner);

        .consultationDescription {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;

            h3 {
                font-family: var(--font-heading);
                font-size: clamp(1.1rem, 1.5vw, 1.2rem);
                font-weight: 600;
                color: var(--color-text);
            }

            p {
                font-size: clamp(0.9rem, 1.2vw, 1rem);
                line-height: 1.5;
            }
        }
    }

    @media (min-width: 600px) {
        .catalogGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (min-width: 1024px) {
        .catalogGrid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .consultationBlock {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
        }
    }
}
</style>
