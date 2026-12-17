<script setup>
import BaseButton from './ui/BaseButton.vue'

</script>

<template>
    <section class="startPage" id="home">

        <div class="startDescription">

            <div class="title">
                <span class="subtitle">
                    Кровельные работы под ключ
                </span>
                <h1>
                    КРОВЛЯ ПОД КЛЮЧ —<br>
                    ОТ ПРОЕКТА ДО МОНТАЖА
                </h1>
            </div>


            <p>
                Подберём материалы, рассчитаем
                стоимость и выполним монтаж с гарантией.
            </p>

            <div class="buttonBlock">

                <BaseButton class="calculateButton" href="#contacts">
                    Рассчитать стоимость →
                </BaseButton>

                <a class="portfolioLink" href="#services">
                    Посмотреть наши услуги →
                </a>

            </div>

            <div class="advantages">

                <div class="advantage">
                    <img src="/svg/icon2.svg" alt="">
                    <p>Гарантия на работы</p>
                </div>

                <div class="advantage">
                    <img src="/svg/icon3.svg" alt="">
                    <p>Соблюдаем сроки</p>
                </div>

                <div class="advantage">
                    <img src="/svg/icon4.svg" alt="">
                    <p>Опытные специалисты</p>
                </div>

            </div>

        </div>

        <div class="housePhoto">
            <img src="/images/house.svg" alt="Дом с металлической кровлей">
        </div>

    </section>
</template>

<style lang="scss" scoped>
.startPage {
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 0 0 auto;
    width: 100%;
    background-color: var(--color-background);

    .startDescription {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: clamp(1rem, 2vw, 2rem);
        padding: clamp(1rem, 4vw, 4rem) var(--section-padding);
        z-index: 1;

        .title {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.35rem;

            .subtitle {
                width: fit-content;
                padding: 0.5rem 1rem;
                border-radius: 2rem;
                background-color: var(--color-primary);
                color: var(--color-white);
                font-size: clamp(0.85rem, 1.2vw, 1.1rem);
            }
        }



        h1 {
            font-family: var(--font-heading);
            font-size: clamp(1.5rem, 4vw, 2.5rem);
            font-weight: 700;
            line-height: 1.3;

            br {
                display: none;
            }
        }

        p {
            font-size: clamp(1rem, 1.7vw, 1.5rem);
            font-weight: 500;
            max-width: 40rem;
        }

        .buttonBlock {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;

            .calculateButton {
                border-width: 2px;
                padding: 0.6rem 1.2rem;
                font-size: clamp(0.9rem, 1.2vw, 1.1rem);
            }

            .portfolioLink {
                color: var(--color-primary);
                font-size: clamp(0.8rem, 0.95vw, 1.5rem);
                font-weight: 600;
                text-decoration: underline;
            }
        }

        .advantages {
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            text-align: center;
            gap: 1rem;
            margin-top: 1rem;

            .advantage {
                display: flex;
                flex-direction: row;
                align-items: center;
                gap: 0.6rem;

                img {
                    width: clamp(1.5rem, 3vw, 2.4rem);
                    height: auto;
                    flex-shrink: 0;
                }

                p {
                    font-size: clamp(0.875rem, 1vw, 1rem);
                }
            }
        }
    }

    .housePhoto {
        width: 100%;

        img {
            display: block;
            width: 100%;
            height: auto;
            mask-image: linear-gradient(to bottom, transparent, black 20%);
        }
    }

    @media (min-width: 1100px) {
        flex-direction: row;
        min-height: calc(100svh - var(--desktop-header-height));

        .startDescription {
            width: 55%;
            justify-content: center;
            align-items: flex-start;
            text-align: left;

            .title {
                align-items: flex-start;
            }

            h1 {
                font-size: clamp(1.8rem, 3vw, 3.2rem);

                br {
                    display: block;
                }
            }

            .buttonBlock {
                align-items: flex-start;
            }

            .advantages {
                justify-content: flex-start;
            }
        }

        .housePhoto {
            position: absolute;
            right: 0;
            top: 0;
            bottom: 0;
            width: 65%;

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: right center;
                mask-image: linear-gradient(to right, transparent 22%, black 55%);
            }
        }
    }
}
</style>
