<script setup>
import { ref, watch } from 'vue'
import BaseButton from './ui/BaseButton.vue'

const props = defineProps({
    selectedMaterial: {
        type: String,
        default: ''
    }
})

const name = ref('')
const phone = ref('')
const comment = ref('')
const confirmed = ref(false)

const message = ref('')
const success = ref(false)
const loading = ref(false)

// Заполняем комментарий при выборе товара в каталоге.
watch(() => props.selectedMaterial, (material) => {
    if (material) {
        comment.value = 'Интересует: ' + material
        message.value = ''
        success.value = false
    }
})

// Проверка и отправка формы в Telegram.
async function sendForm() {
    if (loading.value) return

    success.value = false
    message.value = ''

    // Проверка имени.
    if (name.value.trim().length < 2) {
        message.value = 'Введите имя (не менее двух символов).'
        return
    }

    // Проверка телефона.
    if (!phone.value.trim()) {
        message.value = 'Введите номер телефона.'
        return
    }

    // Проверка подтверждения.
    if (!confirmed.value) {
        message.value = 'Подтвердите, что используете тестовые данные.'
        return
    }

    loading.value = true

    try {
        const res = await fetch('/api/send', {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                fio: name.value.trim(),
                tel: phone.value.trim(),
                comment: comment.value.trim()
            })
        })

        const data = await res.json()

        if (!res.ok || !data.ok) {
            throw new Error(data.error || 'Ошибка отправки')
        }

        success.value = true
        message.value = 'Спасибо! Ваша заявка успешно отправлена.'

        // Очищаем форму.
        name.value = ''
        phone.value = ''
        comment.value = ''
        confirmed.value = false

    } catch (error) {
        success.value = false
        message.value = 'Не удалось отправить заявку. Попробуйте ещё раз.'

        console.error('Ошибка отправки:', error)
        

    } finally {
        loading.value = false
    }
}
</script>

<template>
    <section class="contactsSection" id="contacts">

        <div class="contactDescription">
            <span class="subtitle">Обратная связь</span>

            <h2>Обсудим вашу кровлю?</h2>

            <p>
                Оставьте запрос на подбор материалов,
                расчёт по проекту или консультацию.
            </p>

            <p class="demoNote">
                Учебный режим: заявки отправляются в Telegram.
                Используйте только вымышленные данные.
            </p>
        </div>

        <form class="callbackForm" autocomplete="off" novalidate @submit.prevent="sendForm"
            @input="message = ''; success = false">

            <div class="formField">
                <label for="contactName">Ваше имя</label>

                <input id="contactName" v-model="name" type="text" placeholder="Иван" minlength="2" maxlength="100"
                    :disabled="loading" required>
            </div>

            <div class="formField">
                <label for="contactPhone">Телефон</label>

                <input id="contactPhone" v-model="phone" type="tel" placeholder="+7 (900) 000-00-00" maxlength="24"
                    :disabled="loading" required>
            </div>

            <div class="formField">
                <label for="contactComment">
                    Комментарий (необязательно)
                </label>

                <textarea id="contactComment" v-model="comment" rows="4" maxlength="500"
                    placeholder="Расскажите о вашем проекте" :disabled="loading"></textarea>
            </div>

            <label class="confirmField">
                <input v-model="confirmed" type="checkbox" :disabled="loading" required>

                <span>
                    Подтверждаю, что использую тестовые данные
                </span>
            </label>

            <BaseButton type="submit" class="submitButton" :disabled="loading">
                {{ loading ? 'Отправляем...' : 'Отправить заявку →' }}
            </BaseButton>

            <p v-if="message" class="formMessage" :class="{ success: success }" role="status">
                {{ message }}
            </p>

        </form>

    </section>
</template>


<style lang="scss" scoped>
.contactsSection {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
    width: 100%;
    max-width: var(--section-max-width);
    margin: 0 auto;
    padding: clamp(2rem, 6vw, 6rem) var(--section-padding);
    gap: clamp(1.5rem, 4vw, 4rem);
    background-color: var(--color-background);

    .contactDescription {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: clamp(1rem, 2vw, 1.5rem);

        .subtitle {
            width: fit-content;
            padding: 0.5rem 1rem;
            border-radius: 2rem;
            background-color: var(--color-primary);
            color: var(--color-white);
            font-size: 0.9rem;
            font-weight: 600;
        }

        h2 {
            font-family: var(--font-heading);
            font-size: clamp(1.8rem, 3vw, 2.7rem);
            font-weight: 700;
            line-height: 1.2;
        }

        p {
            font-size: clamp(1rem, 1.3vw, 1.2rem);
            line-height: 1.6;
            max-width: 38rem;
        }

        .demoNote {
            font-size: 0.9rem;
            color: var(--color-primary);
        }
    }

    .callbackForm {
        display: flex;
        flex-direction: column;
        min-width: 0;
        padding: clamp(1rem, 2.5vw, 2rem);
        gap: 1rem;
        border: solid 1px var(--color-border, #b5b4a1);
        border-radius: 1rem;
        background-color: var(--color-card, #f7f5ef);

        .formField {
            display: flex;
            flex-direction: column;
            gap: 0.6rem;

            label {
                font-weight: 600;
                font-size: 0.95rem;
            }

            input,
            textarea {
                display: block;
                width: 100%;
                border: solid 1px var(--color-border, #b5b4a1);
                border-radius: 0.6rem;
                padding: 0.85rem;
                background-color: var(--color-white);
                color: var(--color-text);
                font-family: var(--font-main);
                font-size: 1rem;
                line-height: 1.4;

                &:focus {
                    outline: solid 2px var(--color-primary);
                    outline-offset: 1px;
                }
            }

            textarea {
                min-height: 6rem;
                resize: vertical;
            }
        }

        .confirmField {
            display: flex;
            align-items: flex-start;
            gap: 0.6rem;
            font-size: 0.9rem;
            font-weight: 600;
            line-height: 1.4;
            cursor: pointer;

            input {
                flex-shrink: 0;
                width: 1.2rem;
                height: 1.2rem;
                accent-color: var(--color-primary);
                cursor: pointer;
            }
        }

        .submitButton {
            width: 100%;
            padding: 0.9rem 1rem;
            border-color: var(--color-primary);
            background-color: var(--color-primary);
            color: var(--color-white);

            &:hover {
                background-color: var(--color-text);
                border-color: var(--color-text);
            }
        }

        .formMessage {
            color: var(--color-accent);
            font-size: 0.9rem;
            font-weight: 600;
            line-height: 1.5;

            &.success {
                color: var(--color-primary);
            }
        }
    }

    @media (min-width: 900px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));

        .contactDescription {
            align-items: flex-start;
            text-align: left;
        }
    }
}
</style>
