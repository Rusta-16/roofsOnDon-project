export const categories = [
    { id: 'all', name: 'Все виды' },
    { id: 'metal', name: 'Металлическая кровля' },
    { id: 'soft', name: 'Мягкая кровля' },
    { id: 'ceramic', name: 'Керамическая черепица' },
    { id: 'trim', name: 'Доборные элементы' },
    {id: 'parts', name: 'Расходные материалы'}
]

export const products = [
    {
        id: 'metal',
        category: 'metal',
        name: 'Металлочерепица',
        description: 'Лёгкое и практичное покрытие',
        image: '/images/metal.png',
        price: 'от 750 ₽/м²'
    },
    {
        id: 'profile',
        category: 'metal',
        name: 'Металлопрофиль',
        description: 'Надёжное профилированное покрытие',
        image: '/images/profile.png',
        price: 'от 550 ₽/м²'
    },
    {
        id: 'soft',
        category: 'soft',
        name: 'Гибкая черепица',
        description: 'Для крыш сложной формы',
        image: '/images/soft.png',
        price: 'от 950 ₽/м²'
    },
    {
        id: 'falz',
        category: 'metal',
        name: 'Клик-фальц',
        description: 'Лаконичный внешний вид',
        image: '/images/falz.png',
        price: 'от 1 100 ₽/м²'
    },
    {
        id: 'ceramic',
        category: 'ceramic',
        name: 'Керамическая черепица',
        description: 'Натуральное покрытие',
        image: '/images/ceramic.png',
        price: 'от 2 500 ₽/м²'
    },
    {
        id: 'underlay',
        category: 'soft',
        name: 'Подкладочные ковры',
        description: 'Дополнительная защита основания',
        image: '/images/underlay.png',
        price: 'По запросу'
    },
    {
        id: 'mastic',
        category: 'parts',
        name: 'Мастика',
        description: 'Герметизация и фиксация элементов',
        image: '/images/mastic.png',
        price: 'По запросу'
    },
    {
        id: 'valley',
        category: 'soft',
        name: 'Ендовные ковры',
        description: 'Защита внутренних углов кровли',
        image: '/images/valley.png',
        price: 'По запросу'
    },
    {
        id: 'aerator',
        category: 'parts',
        name: 'Коньковый аэратор',
        description: 'Организация вентиляции кровли',
        image: '/images/aerator.png',
        price: 'По запросу'
    },
    {
        id: 'osb',
        category: 'parts',
        name: 'ОСП-плиты',
        description: 'Сплошное основание под покрытие',
        image: '/images/osb.png',
        price: 'По запросу'
    },
    {
        id: 'trim',
        category: 'trim',
        name: 'Металлические доборные элементы',
        description: 'Коньки, планки и примыкания',
        image: '/images/trim.png',
        price: 'По запросу'
    }
]
