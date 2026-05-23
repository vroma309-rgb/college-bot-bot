function setupTrustBox(bot) {
    bot.on('callback_query', (query) => {
        const chatId = query.message.chat.id;
        
        if (query.data === 'trust_box') {
            bot.sendMessage(chatId, 
                '📬 Скринька довіри\n\n' +
                'Твоя думка важлива для нас 💙\n' +
                'Поділись пропозиціями або розкажи, що тебе турбує — ми обов\'язково розглянемо.',
                {
                    reply_markup: {
                        inline_keyboard: [
                            [{ 
                                text: '📝 Заповнити форму', 
                                url: 'https://docs.google.com/forms/d/e/1FAIpQLSeocU_K-A5vja8T069Xz-kRJiGjUlG0Lr6SRHUNNrZwY7_VMw/viewform',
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

module.exports = setupTrustBox;