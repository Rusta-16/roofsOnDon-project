<script setup>
import { ref } from 'vue'
import BaseButton from './BaseButton.vue'

const showPrivacy = ref(false)
const year = new Date().getFullYear()
</script>

<template>
    <div class="footerContainer">
        <div class="footerContent">

            <div class="footerGrid">

                <div class="footerBrand">
                    <a href="#home" class="logo">
                        <img src="/images/logo.svg" alt="DON">
                    </a>
                    <p>Кровельные материалы<br>и монтаж под ключ</p>
                </div>

                <nav class="footerColumn" aria-label="Навигация в футере">
                    <h3>Навигация</h3>
                    <a href="#home">Главная</a>
                    <a href="#catalog">Каталог</a>
                    <a href="#services">Услуги</a>
                    <a href="#contacts">Контакты</a>
                </nav>

                <div class="footerColumn">
                    <h3>Услуги</h3>
                    <a href="#service-installation">Монтаж кровли</a>
                    <a href="#service-supervision">Шеф-монтаж</a>
                    <a href="#service-materials">Продажа кровельных материалов</a>
                    <a href="#service-trim">Продажа доборных материалов</a>
                    <a href="#service-estimate">Расчёт стоимости по проекту</a>
                </div>

                <div class="footerColumn footerContacts">
                    <h3>Контакты</h3>
                    <a class="phone" href="tel:+79515016378">8-951-501-63-78</a>
                    <p>Ответим на ваши вопросы</p>
                    <BaseButton href="#contacts" class="callbackButton">
                        Заказать звонок
                    </BaseButton>
                </div>

            </div>

            <div class="footerBottom">
                <p>© Roofsondon, {{ year }}</p>

                <button class="privacyButton" type="button" :aria-expanded="showPrivacy"
                    @click="showPrivacy = !showPrivacy">
                    Политика конфиденциальности
                </button>
            </div>

            <p v-if="showPrivacy" class="privacyNote" role="status">
                Сайт находится в учебном режиме. Форма обратной связи не отправляет и не сохраняет
                введённые данные. Используйте вымышленные контакты.
            </p>

        </div>
    </div>
</template>

<style lang="scss" scoped>
.footerContainer {
    width: 100%;
    background-color: var(--color-primary);
    color: var(--color-white);

    .footerContent {
        max-width: var(--section-max-width);
        width: 100%;
        margin: 0 auto;
        padding: clamp(1.5rem, 3vw, 3rem) var(--section-padding);

        .footerGrid {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 1.5rem;

            .footerBrand {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                gap: 0.75rem;

                .logo {
                    display: block;
                    width: clamp(6rem, 11vw, 9rem);

                    img {
                        display: block;
                        width: 100%;
                        height: auto;
                    }
                }

                p {
                    font-size: 0.95rem;
                    line-height: 1.5;
                }
            }

            .footerColumn {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                gap: 0.55rem;
                min-width: 0;

                h3 {
                    font-family: var(--font-heading);
                    font-size: 1.1rem;
                    font-weight: 600;
                    margin-bottom: 0.2rem;
                }

                a,
                p {
                    color: var(--color-white);
                    font-size: 0.9rem;
                    line-height: 1.5;
                }

                a:hover {
                    text-decoration: underline;
                }
            }

            .footerContacts {
                .phone {
                    font-family: var(--font-heading);
                    font-weight: 700;
                    font-size: clamp(1.1rem, 1.5vw, 1.5rem);
                    white-space: nowrap;
                }

                .callbackButton {
                    border-color: var(--color-white);
                    color: var(--color-white);
                    width: 100%;
                    max-width: 15rem;

                    &:hover {
                        background-color: var(--color-white);
                        color: var(--color-primary);
                        text-decoration: none;
                    }
                }
            }
        }

        .footerBottom {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 0.75rem;
            border-top: solid 1px rgba(255, 255, 255, 0.35);
            margin-top: 1.75rem;
            padding-top: 1rem;
            font-size: 0.85rem;

            .privacyButton {
                border: none;
                background-color: transparent;
                color: var(--color-white);
                font-family: var(--font-main);
                font-size: inherit;
                cursor: pointer;
                text-align: left;

                &:hover {
                    text-decoration: underline;
                }
            }
        }

        .privacyNote {
            margin-top: 1rem;
            font-size: 0.9rem;
            line-height: 1.5;
        }
    }

    @media (min-width: 600px) {
        .footerContent {
            .footerGrid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }
    }

    @media (min-width: 1100px) {
        .footerContent {
            .footerGrid {
                grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr) minmax(0, 1.5fr) minmax(0, 1.2fr);
                gap: clamp(1rem, 2vw, 2rem);

                .footerColumn {
                    padding-left: clamp(1rem, 2vw, 2rem);
                    border-left: solid 1px rgba(255, 255, 255, 0.35);
                }
            }
        }
    }
}
</style>
