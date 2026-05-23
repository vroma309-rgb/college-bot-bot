function setupEntrant(bot) {
  bot.on("callback_query", (query) => {
    const chatId = query.message.chat.id;

    // ============================================
    // ГОЛОВНЕ МЕНЮ ВСТУПНИКА
    // ============================================
    if (query.data === "entrant") {
      bot.sendMessage(
        chatId,
        "*🎓 Вступнику*\n\n" + "Вся необхідна інформація для вступу",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "ℹ️ Про коледж",
                  callback_data: "about_college",
                  style: "primary",
                },
              ],
              [
                { text: "📋 Вступ", callback_data: "entrant_admission" },
                { text: "📚 Форма навчання", callback_data: "study_form" },
              ],
              [
                {
                  text: "🎯 Спеціальності",
                  callback_data: "entrant_specialties",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "back" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }

    // ============================================
    // ПРО КОЛЕДЖ
    // ============================================
    else if (query.data === "about_college") {
      bot.sendMessage(
        chatId,
        "*ℹ️ Про коледж*\n\n" +
          "Нововолинський електромеханічний фаховий коледж 🎓 — заклад фахової передвищої освіти державної форми власності, заснований у 1958 році.",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📖 Детальніше про коледж",
                  url: "https://nemk.com.ua/",
                  style: "primary",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "entrant" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }

// ============================================
// ВСТУП
// ============================================
else if (query.data === 'entrant_admission') {
    bot.sendMessage(chatId,
        '*📋 Вступ*\n\n' +
        'Усе, що потрібно знати про прийом у наш навчальний заклад ✅',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '📖 Правила прийому', url: 'https://nemk.com.ua/main/main-enrollee/admission-rules/', style: 'primary' }],
                    [{ text: '🏫 На основі 9 класів', url: 'https://nemk.com.ua/main/main-enrollee/bzso-9-classes/' }, { text: '🏫 На основі 11 класів', url: 'https://nemk.com.ua/main/main-enrollee/pzso-11-classes/' }],
                    [{ text: '💰 Вартість навчання', url: 'https://nemk.com.ua/main/main-enrollee/cost-of-education/' }],
                    [{ text: '⬅️ Назад', callback_data: 'entrant' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ
// ============================================
else if (query.data === 'study_form') {
    bot.sendMessage(chatId,
        '*📚 Форма навчання*\n\n' +
        'На яку форму навчання плануєш вступати 🙃?',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '☀️ Денна', callback_data: 'study_full_time', style: 'primary' }, { text: '🌙 Заочна', callback_data: 'study_part_time' }],
                    [{ text: '⬅️ Назад', callback_data: 'entrant' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ДЕННА ФОРМА
// ============================================
else if (query.data === 'study_full_time') {
    bot.sendMessage(chatId,
        '*☀️ Денна форма*\n\n' +
        'Оберіть потрібний розділ:',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '📋 Вступ', callback_data: 'full_time_admission', style: 'primary' }, { text: '🎯 Спеціальності', callback_data: 'full_time_specialties' }],
                    [{ text: '⬅️ Назад', callback_data: 'study_form' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ДЕННА ФОРМА > ВСТУП
// ============================================
else if (query.data === 'full_time_admission') {
    bot.sendMessage(chatId,
        '*📋 Вступ*\n\n' +
        'Усе, що потрібно знати про прийом у наш навчальний заклад ✅',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '📖 Правила прийому', url: 'https://nemk.com.ua/main/main-enrollee/admission-rules/', style: 'primary' }],
                    [{ text: '🏫 На основі 9 класів', url: 'https://nemk.com.ua/main/main-enrollee/bzso-9-classes/' }, { text: '🏫 На основі 11 класів', url: 'https://nemk.com.ua/main/main-enrollee/pzso-11-classes/' }],
                    [{ text: '💰 Вартість навчання', url: 'https://nemk.com.ua/main/main-enrollee/cost-of-education/' }],
                    [{ text: '⬅️ Назад', callback_data: 'study_full_time' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ДЕННА ФОРМА > СПЕЦІАЛЬНОСТІ
// ============================================
else if (query.data === 'full_time_specialties') {
    bot.sendMessage(chatId,
        '*🎯 Спеціальності*\n\n' +
        'Обери спеціальність',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '💻 Комп\'ютерна інженерія', callback_data: 'full_time_ci', style: 'primary' }],
                    [{ text: '📈 Підприємництво та торгівля', callback_data: 'full_time_pt' }],
                    [{ text: '⚡ Електрична інженерія', callback_data: 'full_time_ei' }],
                    [{ text: '🔧 Прикладна механіка', callback_data: 'full_time_pm' }],
                    [{ text: '⬅️ Назад', callback_data: 'study_full_time' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ДЕННА ФОРМА > СПЕЦІАЛЬНОСТІ > КОМП'ЮТЕРНА ІНЖЕНЕРІЯ
// ============================================
else if (query.data === 'full_time_ci') {
    bot.sendMessage(chatId,
        '*💻 Комп\'ютерна інженерія*\n\n' +
        'Комп\'ютерна інженерія – це спеціальність, що об\'єднує інформатику та комп\'ютерні мережеві технології, частини електроніки та програмної інженерії, необхідні для проектування та створення комп\'ютерних систем, тобто їх програмного та апаратного забезпечення.\n\n' +
        'Фахівці з комп\'ютерної інженерії займаються багатьма аспектами комп\'ютерних систем: проектування програмно-апаратних складових комп\'ютерних систем, комп\'ютерів і суперкомп\'ютерів, створення програмного забезпечення, адміністрування та супровід комп\'ютерних мережевих інфраструктур.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://kt.nemk.com.ua/', style: 'primary' }, { text: '📷 Instagram', url: 'https://www.instagram.com/nefk_kt?igsh=ZHlqM2N2amtoMG56' }],
                    [{ text: '⬅️ Назад', callback_data: 'full_time_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ДЕННА ФОРМА > СПЕЦІАЛЬНОСТІ > ПІДПРИЄМНИЦТВО ТА ТОРГІВЛЯ
// ============================================
else if (query.data === 'full_time_pt') {
    bot.sendMessage(chatId,
        '*📈 Підприємництво та торгівля*\n\n' +
        'Нині навчання відбувається за ОПП «Економіка та організація підприємницької діяльності», об\'єктом вивчення якої є діяльність з організації та функціонування підприємницьких, торговельних та біржових структур, що здійснюються для досягнення економічних і соціальних результатів.\n\n' +
        'Акцент робиться на здобутті знань з економічних та облікових дисциплін.\n\n' +
        'Особливістю програми є освоєння практичних навичок роботи із сучасним програмним забезпеченням бухгалтерського обліку на підприємствах різних сфер господарювання, установах та організаціях.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://ek.nemk.com.ua/' }, { text: '📷 Instagram', url: 'https://www.instagram.com/nemk_ep?igsh=MWNkYTg3M3BtNmk1NQ==' }],
                    [{ text: '📖 Більше про спеціальність', url: 'https://ek.nemk.com.ua/pro-nas/istoriia/', style: 'primary' }],
                    [{ text: '💰 Вартість навчання', url: 'https://nemk.com.ua/main/main-enrollee/cost-of-education/' }],
                    [{ text: '⬅️ Назад', callback_data: 'full_time_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ДЕННА ФОРМА > СПЕЦІАЛЬНОСТІ > ЕЛЕКТРИЧНА ІНЖЕНЕРІЯ
// ============================================
else if (query.data === 'full_time_ei') {
    bot.sendMessage(chatId,
        '*⚡ Електрична інженерія*\n\n' +
        'Фахівці спеціальності «Електроенергетика, електротехніка та електромеханіка» отримують навики розрахунку, проектування та експлуатації електротехнічного устаткування.\n\n' +
        'Під час навчання використовуються новітні інформаційні технології, особлива увага приділяється проектуванню електричних систем і мереж, електротехнічного обладнання і машин, вивчаються засоби використання відновлювальних джерел енергії та впровадження енергоефективних технологій.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://el.nemk.com.ua/' }, { text: '📷 Instagram', url: 'https://www.instagram.com/nemk.elektryk?igsh=MTZ6aXdnb2lxeWoycA==' }],
                    [{ text: '🔧 Матеріальна база', url: 'https://el.nemk.com.ua/pages/mat-baza.html', style: 'primary' }],
                    [{ text: '💰 Вартість навчання', url: 'https://nemk.com.ua/main/main-enrollee/cost-of-education/' }],
                    [{ text: '⬅️ Назад', callback_data: 'full_time_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ДЕННА ФОРМА > СПЕЦІАЛЬНОСТІ > ПРИКЛАДНА МЕХАНІКА
// ============================================
else if (query.data === 'full_time_pm') {
    bot.sendMessage(chatId,
        '*🔧 Прикладна механіка*\n\n' +
        'Спеціалізація „Технічне обслуговування і ремонт устаткування підприємств машинобудування" впроваджена у Нововолинському електромеханічному коледжі з 1997 року.\n\n' +
        'Спеціальність є основою для будь-якого машинобудівного виробництва.\n\n' +
        'Випускникам, яких готують для професійної діяльності в різних галузях машинобудування, присвоюється кваліфікація - технік з експлуатації і ремонту устаткування.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://mechaniknemk.blogspot.com/' }, { text: '📷 Instagram', url: 'https://www.instagram.com/stud.nefk/' }],
                    [{ text: '📖 Більше про спеціальність', url: 'https://docs.google.com/document/d/166M9YT401Qb1G0A3nS3dK8apDnRo8PCRlIZmyfIGrsA/edit', style: 'primary' }],
                    [{ text: '💰 Вартість навчання', url: 'https://nemk.com.ua/main/main-enrollee/cost-of-education/' }],
                    [{ text: '⬅️ Назад', callback_data: 'full_time_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ЗАОЧНА ФОРМА
// ============================================
else if (query.data === 'study_part_time') {
    bot.sendMessage(chatId,
        '*🌙 Заочна форма*\n\n' +
        'Оберіть потрібний розділ:',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '📋 Вступ', callback_data: 'part_time_admission', style: 'primary' }, { text: '🎯 Спеціальності', callback_data: 'part_time_specialties' }],
                    [{ text: '⬅️ Назад', callback_data: 'study_form' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ЗАОЧНА ФОРМА > ВСТУП
// ============================================
else if (query.data === 'part_time_admission') {
    bot.sendMessage(chatId,
        '*📋 Вступ*\n\n' +
        'Щоб дізнатись усі деталі щодо вступу на основі 11 класів, переходь за посиланням 🏫',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🏫 На основі 11 класів', url: 'https://nemk.com.ua/main/main-enrollee/pzso-11-classes/', style: 'primary' }],
                    [{ text: '💰 Вартість навчання', url: 'https://nemk.com.ua/main/main-enrollee/cost-of-education/' }],
                    [{ text: '⬅️ Назад', callback_data: 'study_part_time' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ЗАОЧНА ФОРМА > СПЕЦІАЛЬНОСТІ
// ============================================
else if (query.data === 'part_time_specialties') {
    bot.sendMessage(chatId,
        '*🎯 Спеціальності*\n\n' +
        'Обери спеціальність',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '📈 Підприємництво та торгівля', callback_data: 'part_time_pt', style: 'primary' }],
                    [{ text: '⚡ Електрична інженерія', callback_data: 'part_time_ei' }],
                    [{ text: '🔧 Прикладна механіка', callback_data: 'part_time_pm' }],
                    [{ text: '⬅️ Назад', callback_data: 'study_part_time' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ЗАОЧНА ФОРМА > СПЕЦІАЛЬНОСТІ > ПІДПРИЄМНИЦТВО ТА ТОРГІВЛЯ
// ============================================
else if (query.data === 'part_time_pt') {
    bot.sendMessage(chatId,
        '*📈 Підприємництво та торгівля*\n\n' +
        'Нині навчання відбувається за ОПП «Економіка та організація підприємницької діяльності», об\'єктом вивчення якої є діяльність з організації та функціонування підприємницьких, торговельних та біржових структур, що здійснюються для досягнення економічних і соціальних результатів.\n\n' +
        'Акцент робиться на здобутті знань з економічних та облікових дисциплін.\n\n' +
        'Особливістю програми є освоєння практичних навичок роботи із сучасним програмним забезпеченням бухгалтерського обліку на підприємствах різних сфер господарювання, установах та організаціях.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://ek.nemk.com.ua/' }, { text: '📷 Instagram', url: 'https://www.instagram.com/nemk_ep?igsh=MWNkYTg3M3BtNmk1NQ==' }],
                    [{ text: '📖 Більше про спеціальність', url: 'https://ek.nemk.com.ua/pro-nas/istoriia/', style: 'primary' }],
                    [{ text: '💰 Вартість навчання', url: 'https://nemk.com.ua/main/main-enrollee/cost-of-education/' }],
                    [{ text: '⬅️ Назад', callback_data: 'part_time_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ЗАОЧНА ФОРМА > СПЕЦІАЛЬНОСТІ > ЕЛЕКТРИЧНА ІНЖЕНЕРІЯ
// ============================================
else if (query.data === 'part_time_ei') {
    bot.sendMessage(chatId,
        '*⚡ Електрична інженерія*\n\n' +
        'Фахівці спеціальності «Електроенергетика, електротехніка та електромеханіка» отримують навики розрахунку, проектування та експлуатації електротехнічного устаткування.\n\n' +
        'Під час навчання використовуються новітні інформаційні технології, особлива увага приділяється проектуванню електричних систем і мереж, електротехнічного обладнання і машин, вивчаються засоби використання відновлювальних джерел енергії та впровадження енергоефективних технологій.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://el.nemk.com.ua/' }, { text: '📷 Instagram', url: 'https://www.instagram.com/nemk.elektryk?igsh=MTZ6aXdnb2lxeWoycA==' }],
                    [{ text: '🔧 Матеріальна база', url: 'https://el.nemk.com.ua/pages/mat-baza.html', style: 'primary' }],
                    [{ text: '💰 Вартість навчання', url: 'https://nemk.com.ua/main/main-enrollee/cost-of-education/' }],
                    [{ text: '⬅️ Назад', callback_data: 'part_time_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// ФОРМА НАВЧАННЯ > ЗАОЧНА ФОРМА > СПЕЦІАЛЬНОСТІ > ПРИКЛАДНА МЕХАНІКА
// ============================================
else if (query.data === 'part_time_pm') {
    bot.sendMessage(chatId,
        '*🔧 Прикладна механіка*\n\n' +
        'Спеціалізація „Технічне обслуговування і ремонт устаткування підприємств машинобудування" впроваджена у Нововолинському електромеханічному коледжі з 1997 року.\n\n' +
        'Спеціальність є основою для будь-якого машинобудівного виробництва.\n\n' +
        'Випускникам, яких готують для професійної діяльності в різних галузях машинобудування, присвоюється кваліфікація - технік з експлуатації і ремонту устаткування.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://mechaniknemk.blogspot.com/' }, { text: '📷 Instagram', url: 'https://www.instagram.com/stud.nefk/' }],
                    [{ text: '📖 Більше про спеціальність', url: 'https://docs.google.com/document/d/166M9YT401Qb1G0A3nS3dK8apDnRo8PCRlIZmyfIGrsA/edit', style: 'primary' }],
                    [{ text: '💰 Вартість навчання', url: 'https://nemk.com.ua/main/main-enrollee/cost-of-education/' }],
                    [{ text: '⬅️ Назад', callback_data: 'part_time_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// СПЕЦІАЛЬНОСТІ
// ============================================
else if (query.data === 'entrant_specialties') {
    bot.sendMessage(chatId,
        '*🎯 Спеціальності*\n\n' +
        'Обери спеціальність',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '💻 Комп\'ютерна інженерія', callback_data: 'entrant_ci', style: 'primary' }],
                    [{ text: '📈 Підприємництво та торгівля', callback_data: 'entrant_pt' }],
                    [{ text: '⚡ Електрична інженерія', callback_data: 'entrant_ei' }],
                    [{ text: '🔧 Прикладна механіка', callback_data: 'entrant_pm' }],
                    [{ text: '⬅️ Назад', callback_data: 'entrant' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// СПЕЦІАЛЬНОСТІ > КОМП'ЮТЕРНА ІНЖЕНЕРІЯ
// ============================================
else if (query.data === 'entrant_ci') {
    bot.sendMessage(chatId,
        '*💻 Комп\'ютерна інженерія*\n\n' +
        'Комп\'ютерна інженерія – це спеціальність, що об\'єднує інформатику та комп\'ютерні мережеві технології, частини електроніки та програмної інженерії, необхідні для проектування та створення комп\'ютерних систем, тобто їх програмного та апаратного забезпечення.\n\n' +
        'Фахівці з комп\'ютерної інженерії займаються багатьма аспектами комп\'ютерних систем: проектування програмно-апаратних складових комп\'ютерних систем, комп\'ютерів і суперкомп\'ютерів, створення програмного забезпечення, адміністрування та супровід комп\'ютерних мережевих інфраструктур.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://kt.nemk.com.ua/', style: 'primary' }, { text: '📷 Instagram', url: 'https://www.instagram.com/nefk_kt?igsh=ZHlqM2N2amtoMG56' }],
                    [{ text: '⬅️ Назад', callback_data: 'entrant_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// СПЕЦІАЛЬНОСТІ > ПІДПРИЄМНИЦТВО ТА ТОРГІВЛЯ
// ============================================
else if (query.data === 'entrant_pt') {
    bot.sendMessage(chatId,
        '*📈 Підприємництво та торгівля*\n\n' +
        'Нині навчання відбувається за ОПП «Економіка та організація підприємницької діяльності», об\'єктом вивчення якої є діяльність з організації та функціонування підприємницьких, торговельних та біржових структур, що здійснюються для досягнення економічних і соціальних результатів.\n\n' +
        'Акцент робиться на здобутті знань з економічних та облікових дисциплін.\n\n' +
        'Особливістю програми є освоєння практичних навичок роботи із сучасним програмним забезпеченням бухгалтерського обліку на підприємствах різних сфер господарювання, установах та організаціях.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://ek.nemk.com.ua/' }, { text: '📷 Instagram', url: 'https://www.instagram.com/nemk_ep?igsh=MWNkYTg3M3BtNmk1NQ==' }],
                    [{ text: '📖 Більше про спеціальність', url: 'https://ek.nemk.com.ua/pro-nas/istoriia/', style: 'primary' }],
                    [{ text: '⬅️ Назад', callback_data: 'entrant_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// СПЕЦІАЛЬНОСТІ > ЕЛЕКТРИЧНА ІНЖЕНЕРІЯ
// ============================================
else if (query.data === 'entrant_ei') {
    bot.sendMessage(chatId,
        '*⚡ Електрична інженерія*\n\n' +
        'Фахівці спеціальності «Електроенергетика, електротехніка та електромеханіка» отримують навики розрахунку, проектування та експлуатації електротехнічного устаткування.\n\n' +
        'Під час навчання використовуються новітні інформаційні технології, особлива увага приділяється проектуванню електричних систем і мереж, електротехнічного обладнання і машин, вивчаються засоби використання відновлювальних джерел енергії та впровадження енергоефективних технологій.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://el.nemk.com.ua/' }, { text: '📷 Instagram', url: 'https://www.instagram.com/nemk.elektryk?igsh=MTZ6aXdnb2lxeWoycA==' }],
                    [{ text: '🔧 Матеріальна база', url: 'https://el.nemk.com.ua/pages/mat-baza.html', style: 'primary' }],
                    [{ text: '⬅️ Назад', callback_data: 'entrant_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}
// ============================================
// СПЕЦІАЛЬНОСТІ > ПРИКЛАДНА МЕХАНІКА
// ============================================
else if (query.data === 'entrant_pm') {
    bot.sendMessage(chatId,
        '*🔧 Прикладна механіка*\n\n' +
        'Спеціалізація „Технічне обслуговування і ремонт устаткування підприємств машинобудування" впроваджена у Нововолинському електромеханічному коледжі з 1997 року.\n\n' +
        'Спеціальність є основою для будь-якого машинобудівного виробництва.\n\n' +
        'Випускникам, яких готують для професійної діяльності в різних галузях машинобудування, присвоюється кваліфікація - технік з експлуатації і ремонту устаткування.',
        {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🌐 Сайт', url: 'https://mechaniknemk.blogspot.com/' }, { text: '📷 Instagram', url: 'https://www.instagram.com/stud.nefk/' }],
                    [{ text: '📖 Більше про спеціальність', url: 'https://docs.google.com/document/d/166M9YT401Qb1G0A3nS3dK8apDnRo8PCRlIZmyfIGrsA/edit', style: 'primary' }],
                    [{ text: '⬅️ Назад', callback_data: 'entrant_specialties' }]
                ]
            }
        }
    );
    bot.answerCallbackQuery(query.id);
}





  });
}

module.exports = setupEntrant;
