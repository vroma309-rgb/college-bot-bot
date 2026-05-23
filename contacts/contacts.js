function setupContacts(bot) {
    bot.on('callback_query', (query) => {
        const chatId = query.message.chat.id;
        
        if (query.data === 'contacts') {
            bot.sendMessage(chatId,
                '*📞 Контакти*\n\n' +
                '*📲 Телефон:*\n' +
                '+380 5645 885 55\n\n' +
                '*📍 Адреса:*\n' +
                'вул. Шахтарська, 16\n' +
                'м. Нововолинськ\n' +
                'Волинська область, 45400\n\n' +
                '*🔗 Тисни, щоб перейти на сайт ↓*',
                {
                    parse_mode: 'Markdown',
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: '🌐 Сайт коледжу', url: 'https://nemk.com.ua/', style: 'primary' }],
                            [{ text: '📷 Instagram', url: 'https://www.instagram.com/stud.nefk/' }, { text: '📘 Facebook', url: 'https://www.facebook.com/groups/695945527236874?locale=uk_UA' }],
                            [{ text: '⬅️ Назад', callback_data: 'back' }]
                        ]
                    }
                }
            );
            bot.answerCallbackQuery(query.id);
        }
    });
}

module.exports = setupContacts;