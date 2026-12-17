<script setup>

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

                <a class="calculateButton" href="#contacts">
                    Рассчитать стоимость →
                </a>

                <a class="portfolioLink" href="#portfolio">
                    Посмотреть наши работы →
                </a>

            </div>

            <div class="advantages">

                <div class="advantage">
                    <img src="/public/svg/icon2.svg" alt="">
                    <p>Гарантия на работы</p>
                </div>

                <div class="advantage">
                    <img src="/public/svg/icon3.svg" alt="">
                    <p>Соблюдаем сроки</p>
                </div>

                <div class="advantage">
                    <img src="/public/svg/icon4.svg" alt="">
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
    flex: 1;
    width: 100%;
    height: 100vh;
    background-color: var(--color-background);

    .startDescription {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: clamp(1rem, 2vw, 2rem);
        padding: clamp(1rem, 4vw, 4rem);
        z-index: 1;

        .title {
            display: flex;
            flex-direction: column;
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
            font-size: clamp(1.3rem, 1.7vw, 1.6rem);
            font-weight: 500;
            max-width: 40rem;
        }

        .buttonBlock {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;

            .calculateButton {
                border: solid 2px var(--color-accent);
                border-radius: 2rem;
                padding: 0.6rem 1.2rem;
                color: var(--color-accent);
                font-size: clamp(0.9rem, 1.2vw, 1.1rem);
                font-weight: 600;
                transition: all 0.3s ease-in-out;

                &:hover {
                    background-color: var(--color-accent);
                    color: var(--color-white);
                }
            }

            .portfolioLink {
                color: var(--color-primary);
                padding-left: 2%;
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
                gap: 1rem;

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
        .title{
            justify-content: center;
        }
        .startDescription {
            width: 55%;
            justify-content: center;
            align-items: flex-start;
            text-align: left;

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
                mask-image: linear-gradient(to right, transparent 5%, black 35%);
            }
        }
    }
}
</style>
