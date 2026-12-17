
export default async function handler(req, res) {

    if (req.method !== 'POST') {
        return res.status(405).json({
            ok: false,
            error: 'Method not allowed'
        })
    }

    try {
        const { fio, tel, comment } = req.body || {}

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
                (typeof comment !== 'string' ||
                    comment.length > 1000))
        ) {
            return res.status(400).json({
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

        const response = await fetch(
            `https://api.telegram.org/bot${TG_TOKEN}/sendMessage`,
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    chat_id: TG_CHAT_ID,
                    text: message
                })
            }
        )

        const data = await response.json()

        if (!response.ok || !data.ok) {
            throw new Error(data.description || 'TG API error')
        }

        return res.status(200).json({
            ok: true
        })

    } catch (error) {
        console.error('TG ERROR:', error.message)

        return res.status(500).json({
            ok: false,
            error: 'Ошибка отправки заявки'
        })
    }
}
