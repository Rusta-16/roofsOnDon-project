
import express from 'express'
import 'dotenv/config'

const app = express()

app.use(express.json({ limit: '10kb' }))

app.post('/api/send', async (req, response) => {
    try {
        const { fio, tel, comment } = req.body

        const TG_TOKEN = process.env.TG_TOKEN
        const TG_CHAT_ID = process.env.TG_CHAT_ID

        if (!TG_TOKEN) {
            throw new Error('TG_TOKEN is missing')
        }

        if (!TG_CHAT_ID) {
            throw new Error('TG_CHAT_ID is missing')
        }

        if (
            typeof fio !== 'string' ||
            typeof tel !== 'string' ||
            !fio.trim() ||
            !tel.trim() ||
            fio.length > 100 ||
            tel.length > 30 ||
            (comment != null &&
                (typeof comment !== 'string' || comment.length > 1000))
        ) {
            return response.status(400).json({
                ok: false,
                error: 'Некорректные данные формы'
            })
        }

        const message = `
🏠 Новая заявка RoofsOnDon:

👤 ФИО: ${fio}
📞 Телефон: ${tel}
💬 Комментарий: ${comment || 'нет'}
`

        const res = await fetch(
            `https://api.telegram.org/bot${TG_TOKEN}/sendMessage`,
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                },

                body: JSON.stringify({
                    chat_id: TG_CHAT_ID,
                    text: message,
                }),
            }
        )

        const data = await res.json()

        console.log('TG HTTP status:', res.status)
        console.log('TG response ok:', data.ok)

        if (!res.ok || !data.ok) {
            throw new Error(data.description || 'TG API error')
        }

        return response.json({
            ok: true,
        })

    } catch (error) {
        console.error('TG ERROR:', error.message)
        console.error('TG CAUSE:', error.cause)

        return response.status(500).json({
            ok: false,
            error: 'Ошибка отправки заявки',
        })
    }
})

app.listen(3001, '127.0.0.1', () => {
    console.log('Server started on port 3001')
})
