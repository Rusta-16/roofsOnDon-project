<script setup>
import { ref } from 'vue'
import BaseButton from './BaseButton.vue'

const menuOpen = ref(false)
</script>

<template>
    <div class="headerContainer">

        <a href="#home" class="logo">
            <img src="/images/logo.svg" alt="DON">
        </a>

        <nav id="headerNav" :class="{ showNavMobile: menuOpen }">
            <a href="#home" @click="menuOpen = false">Главная</a>
            <a href="#catalog" @click="menuOpen = false">Каталог</a>
            <a href="#services" @click="menuOpen = false">Услуги</a>
            <a href="#contacts" @click="menuOpen = false">Контакты</a>
        </nav>

        <div class="phoneWithBut">
            <a class="phone" href="tel:+79515016378">
                8-951-501-63-78
            </a>

            <BaseButton href="#contacts" class="callbackButton" @click="menuOpen = false">
                Заказать звонок
            </BaseButton>
        </div>

        <button class="burgerButton" type="button" :aria-label="menuOpen ? 'Закрыть меню' : 'Меню навигации'" aria-controls="headerNav"
            :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
            <span></span>
            <span></span>
            <span></span>
        </button>

    </div>
</template>

<style lang="scss" scoped>
.headerContainer {
    position: relative;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: clamp(0.5rem, 2vw, 1rem);
    gap: clamp(0.5rem, 1.5vw, 1.5rem);
    background-color: var(--color-header);

    .logo {
        img {
            width: clamp(5rem, 10vw, 8rem);
            height: auto;
            display: block;
        }
    }

    nav {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100vh;
        height: 100dvh;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1.5rem;
        padding: 2rem 1rem;
        z-index: 100;
        background-color: var(--color-background);
        overflow-y: auto;

        a {
            font-size: clamp(1.2rem, 3vw, 1.5rem);
            font-weight: 500;
            color: var(--color-text);

            &:hover {
                color: var(--color-accent);
                transition: color 0.3s ease-in-out;
            }
        }

        &.showNavMobile {
            display: flex;
        }
    }

    .phoneWithBut {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;

        .phone {
            font-size: clamp(0.85rem, 1.2vw, 1.1rem);
            font-weight: 600;
            color: var(--color-text);
            white-space: nowrap;
        }

        .callbackButton {
            border: solid 1px var(--color-white);
            border-radius: 2rem;
            background-color: transparent;
            color: var(--color-white);
            padding: 0.5rem 0.8rem;
            font-size: clamp(0.75rem, 1vw, 0.9rem);
            white-space: nowrap;
            cursor: pointer;

            &:hover {
                background-color: var(--color-primary);
                transition: background-color 0.3s ease-in-out;
            }
        }
    }

    .burgerButton {
        position: relative;
        z-index: 101;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        gap: 0.3rem;
        width: 2.75rem;
        height: 2.75rem;
        background-color: transparent;
        border: none;
        cursor: pointer;

        span {
            width: 1.5rem;
            height: 2px;
            background-color: var(--color-text);
        }
    }

    @media (min-width: 600px) {
        .phoneWithBut {
            flex-direction: row;
            gap: 1rem;
        }
    }

    @media (min-width: 1100px) {
        padding: 0.5rem var(--section-padding);
        min-height: var(--desktop-header-height);

        nav {
            position: static;
            display: flex;
            flex-direction: row;
            width: auto;
            height: auto;
            padding: 0;
            gap: clamp(1rem, 2vw, 2rem);
            background-color: transparent;
            overflow: visible;

            a {
                font-size: clamp(1rem, 1.2vw, 1.1rem);
            }
        }

        .burgerButton {
            display: none;
        }
    }
}
</style>
<style>
@media (max-width: 1099px) {

    html:has(#headerNav.showNavMobile),
    body:has(#headerNav.showNavMobile) {
        overflow: hidden;
    }
}
</style>