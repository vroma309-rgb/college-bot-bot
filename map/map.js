function setupMap(bot) {
    bot.on('callback_query', (query) => {
        const chatId = query.message.chat.id;
        
        if (query.data === 'map') {
            bot.sendMessage(chatId, 
                '📍 *Ми на мапі*\n\n' +
                'Знайди нас за адресою:\n\n' +
                '📍 *вул. Шахтарська, 16*\n' +
                '*м. Нововолинськ, Волинська область*',
                {
                    parse_mode: 'Markdown',
                    reply_markup: {
                        inline_keyboard: [
                            [{ 
                                text: '🗺️ Відкрити в Google Maps', 
                                url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2523.807415136123!2d24.1626916!3d50.5999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4724f7e0c1a5b555%3A0x9e5c1f9b1c1e3e0f!2z0KjQsNGF0YLQsNGA0YHRjNC60LAsIDE2LCDQndC-0LLQvtCy0L7Qu9C40L3RgdGM0LosINCS0L7Qu9C40L3RgdGM0LrQsCDQvtCx0LvQsNGB0YLRjA!5e0!3m2!1suk!2sua!4v1710000000000',
                                style: 'primary'
                            }],
                            [{ text: '⬅️ Назад', callback_data: 'back' }]
                        ]
                    }
                }
            );
            bot.answerCallbackQuery(query.id);
        }
    });
}

module.exports = setupMap;