<script setup>
import ServiceCard from './ServiceCard.vue'
import BaseButton from './ui/BaseButton.vue'

const services = [
    {
        id: 'installation',
        name: 'Монтаж кровли',
        subtitle: 'Выполним монтаж кровли под ключ',
        description: 'Подготовим основание, выполним монтаж кровельного покрытия и установим необходимые доборные элементы.',
        image: '/services/installation.webp'
    },
    {
        id: 'trim',
        name: 'Продажа доборных материалов',
        description: 'Изготовим и подберём металлические доборные элементы для вашей кровли: коньки, планки, ендовы и примыкания.',
        image: '/services/trim.webp'
    },
    {
        id: 'supervision',
        name: 'Шеф-монтаж',
        description: 'Специалист поможет организовать и проконтролировать монтаж. При покупке кровельных материалов у нас шеф-монтаж предоставляется в подарок.',
        image: '/services/supervision.webp'
    },
    {
        id: 'materials',
        name: 'Продажа кровельных материалов',
        description: 'Поможем подобрать металлочерепицу, профнастил, гибкую и керамическую черепицу, а также необходимые комплектующие.',
        image: '/services/materials.webp'
    },
    {
        id: 'estimate',
        name: 'Расчёт стоимости по проекту',
        description: 'Рассчитаем количество необходимых материалов и их стоимость по вашему проекту. Расчёт предоставим в электронном или бумажном виде.',
        image: '/services/estimate.webp'
    }
]
</script>

<template>
    <section class="servicesSection" id="services">

        <div class="servicesHeading">
            <h2>Наши услуги</h2>
            <p>От выбора материала до монтажа</p>
        </div>

        <div class="servicesGrid">
            <!-- DRY: один компонент используется для каждой услуги. -->
            <ServiceCard
                v-for="(service, index) in services"
                :key="service.id"
                :service="service"
                :id="'service-' + service.id"
                :large="index === 0"
            />
        </div>

        <div class="consultationBlock">
            <div class="consultationDescription">
                <h3>Есть вопросы по кровле?</h3>
                <p>Поможем подобрать материалы и рассчитать стоимость по вашему проекту.</p>
            </div>

            <BaseButton href="#contacts" class="consultationButton">
                Получить консультацию
            </BaseButton>
        </div>

    </section>
</template>

<style lang="scss" scoped>
.servicesSection {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: var(--section-max-width);
    margin: 0 auto;
    padding: clamp(2rem, 4vw, 4rem) var(--section-padding);
    gap: clamp(1rem, 2vw, 1.5rem);
    background-color: var(--color-background);

    .servicesHeading {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.6rem;
        text-align: center;

        h2 {
            display: flex;
            align-items: center;
            width: 100%;
            gap: clamp(0.5rem, 2vw, 1.5rem);
            font-family: var(--font-heading);
            font-size: clamp(1.7rem, 3vw, 2.5rem);
            font-weight: 700;

            &::before,
            &::after {
                content: '';
                flex: 1;
                height: 1px;
                background-color: var(--color-header);
            }
        }

        p {
            color: var(--color-primary);
            font-size: clamp(1rem, 1.5vw, 1.25rem);
            line-height: 1.5;
        }
    }

    .servicesGrid {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: clamp(1rem, 2vw, 1.4rem);
    }

    .consultationBlock {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
        padding: clamp(1rem, 2vw, 1.5rem);
        margin-top: 0.5rem;
        border-radius: 1rem;
        background-color: var(--color-primary);
        color: var(--color-white);
        text-align: center;

        .consultationDescription {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;

            h3 {
                font-family: var(--font-heading);
                font-size: clamp(1.3rem, 2vw, 1.7rem);
                font-weight: 600;
                line-height: 1.3;
            }

            p {
                max-width: 34rem;
                font-size: clamp(0.9rem, 1.2vw, 1rem);
                line-height: 1.5;
            }
        }

        .consultationButton {
            border-color: var(--color-white);
            color: var(--color-white);

            &:hover {
                background-color: var(--color-white);
                color: var(--color-primary);
            }
        }
    }

    @media (min-width: 600px) {
        .servicesGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (min-width: 1024px) {
        .servicesGrid {
            grid-template-columns: minmax(0, 1.8fr) repeat(2, minmax(0, 1fr));
        }

        .consultationBlock {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
        }
    }
}
</style>
