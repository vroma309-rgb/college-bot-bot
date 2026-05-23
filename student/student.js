function setupStudent(bot) {
  bot.on("callback_query", (query) => {
    const chatId = query.message.chat.id;

    // ============================================
    // ГОЛОВНЕ МЕНЮ СТУДЕНТА
    // ============================================
    if (query.data === "student") {
      bot.sendMessage(
        chatId,
        "*🧑‍🎓 Студенту*\n\n" +
          "Тут зібрана вся потрібна інформація для студентів",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📅 Розклад",
                  callback_data: "student_schedule",
                  style: "primary",
                },
              ],
              [
                { text: "📊 Журнал", callback_data: "student_journal" },
                {
                  text: "🎯 Моя спеціальність",
                  callback_data: "student_specialty",
                },
              ],
              [
                { text: "📝 Зразки заяв", callback_data: "student_docs" },
                { text: "🎉 Студентське життя", callback_data: "student_life" },
              ],
              [{ text: "⬅️ Назад", callback_data: "back" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }

    // ============================================
    // РОЗКЛАД
    // ============================================
    else if (query.data === "student_schedule") {
      bot.sendMessage(chatId, "*📅 Розклад*\n\n" + "Обери що показати", {
        parse_mode: "Markdown",
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: "📖 Пари",
                callback_data: "schedule_pairs",
                style: "primary",
              },
              { text: "🔔 Дзвінки", callback_data: "schedule_bells" },
            ],
            [{ text: "⬅️ Назад", callback_data: "student" }],
          ],
        },
      });
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // РОЗКЛАД > ПАРИ
    // ============================================
    else if (query.data === "schedule_pairs") {
      bot.sendDocument(
        chatId,
        "https://vroma309-rgb.github.io/college-bot/student/schedule/lessons/%D0%A0%D0%BE%D0%B7%D0%BA%D0%BB%D0%B0%D0%B4_2025_2026-2-%D1%81%D0%B5%D0%BC%D0%B5%D1%81%D1%82%D1%80.pdf",
        {
          caption: "*📖 Пари*\n\n*Розклад занять*",
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "⬅️ Назад",
                  callback_data: "student_schedule",
                  style: "primary",
                },
              ],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // РОЗКЛАД > ДЗВІНКИ
    // ============================================
    else if (query.data === "schedule_bells") {
      bot.sendMessage(
        chatId,
        "*🔔 Дзвінки*\n\n" +
          "*Пн, Вт, Ср, Чт*\n" +
          "1. 08:30-09:50\n" +
          "2. 10:05-11:25\n" +
          "3. 12:05-13:25\n" +
          "4. 13:40-15:00\n\n" +
          "*Пт, Сб*\n" +
          "1. 08:30-09:50\n" +
          "2. 10:05-11:25\n" +
          "3. 11:45-13:05\n" +
          "4. 13:20-14:40",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "⬅️ Назад",
                  callback_data: "student_schedule",
                  style: "primary",
                },
              ],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // ЖУРНАЛ
    // ============================================
    else if (query.data === "student_journal") {
      bot.sendMessage(
        chatId,
        "*📊 Журнал*\n\n" + "Перейти до електронного журналу",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📊 Відкрити журнал",
                  url: "https://journalelectro.com/",
                  style: "primary",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "student" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }

    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ
    // ============================================
    else if (query.data === "student_specialty") {
      bot.sendMessage(
        chatId,
        "*🎯 Моя спеціальність*\n\n" + "Обери свою спеціальність",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "💻 Комп'ютерна інженерія",
                  callback_data: "specialty_ci",
                  style: "primary",
                },
              ],
              [
                {
                  text: "📈 Підприємництво та торгівля",
                  callback_data: "specialty_pt",
                },
              ],
              [
                {
                  text: "⚡ Електрична інженерія",
                  callback_data: "specialty_ei",
                },
              ],
              [
                {
                  text: "🔧 Прикладна механіка",
                  callback_data: "specialty_pm",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "student" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > КОМП'ЮТЕРНА ІНЖЕНЕРІЯ
    // ============================================
    else if (query.data === "specialty_ci") {
      bot.sendMessage(
        chatId,
        "*💻 Комп'ютерна інженерія*\n\n" + "Оберіть потрібний розділ:",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📚 Навчальні ресурси",
                  callback_data: "ci_resources",
                  style: "primary",
                },
              ],
              [
                { text: "ℹ️ Про спеціальність", callback_data: "ci_info" },
                {
                  text: "📋 Дисципліни за вибором",
                  callback_data: "ci_disciplines",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "student_specialty" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }

    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > КОМП'ЮТЕРНА ІНЖЕНЕРІЯ > НАВЧАЛЬНІ РЕСУРСИ
    // ============================================
    else if (query.data === "ci_resources") {
      bot.sendMessage(
        chatId,
        "*📚 Навчальні ресурси*\n\n" +
          "Корисні матеріали для навчання\n\n" +
          "*📖 Загальноосвітня підготовка*\n" +
          "Матеріали зі шкільних предметів\n\n" +
          "*💻 Обслуговування комп'ютерних систем та мереж*",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📖 Матеріали зі шкільних предметів",
                  url: "https://nemk.com.ua/eschool/",
                  style: "primary",
                },
              ],
              [
                {
                  text: "💻 Перейти до Google Диску",
                  url: "https://drive.google.com/drive/folders/1Y5qijuUzzkq_waBM65XeWnwTpt8B6fpT?usp=share_link",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_ci" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > КОМП'ЮТЕРНА ІНЖЕНЕРІЯ > ПРО СПЕЦІАЛЬНІСТЬ
    // ============================================
    else if (query.data === "ci_info") {
      bot.sendMessage(
        chatId,
        "*ℹ️ Про спеціальність*\n\n" +
          "Комп'ютерна інженерія – це спеціальність, що об'єднує інформатику та комп'ютерні мережеві технології, частини електроніки та програмної інженерії, необхідні для проектування та створення комп'ютерних систем, тобто їх програмного та апаратного забезпечення.\n\n" +
          "Фахівці з комп'ютерної інженерії займаються багатьма аспектами комп'ютерних систем: проектування програмно-апаратних складових комп'ютерних систем, комп'ютерів і суперкомп'ютерів, створення програмного забезпечення, адміністрування та супровід комп'ютерних мережевих інфраструктур.",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "🌐 Сайт",
                  url: "https://kt.nemk.com.ua/",
                  style: "primary",
                },
                {
                  text: "📷 Instagram",
                  url: "https://www.instagram.com/nefk_kt?igsh=ZHlqM2N2amtoMG56",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_ci" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > КОМП'ЮТЕРНА ІНЖЕНЕРІЯ > ДИСЦИПЛІНИ ЗА ВИБОРОМ
    // ============================================
    else if (query.data === "ci_disciplines") {
      bot.sendMessage(
        chatId,
        "*📋 Дисципліни за вибором*\n\n" +
          "Ми зібрали для тебе всю потрібну інформацію, яка допоможе тобі зробити вибір дисципліни",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📋 Перейти до дисциплін",
                  url: "https://nemk.com.ua/main/main-student/disciplines-choice/#",
                  style: "primary",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_ci" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ПІДПРИЄМНИЦТВО ТА ТОРГІВЛЯ
    // ============================================
    else if (query.data === "specialty_pt") {
      bot.sendMessage(
        chatId,
        "*📈 Підприємництво та торгівля*\n\n" + "Оберіть потрібний розділ:",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📚 Навчальні ресурси",
                  callback_data: "pt_resources",
                  style: "primary",
                },
              ],
              [
                { text: "ℹ️ Про спеціальність", callback_data: "pt_info" },
                {
                  text: "📋 Дисципліни за вибором",
                  callback_data: "pt_disciplines",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "student_specialty" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ПІДПРИЄМНИЦТВО ТА ТОРГІВЛЯ > НАВЧАЛЬНІ РЕСУРСИ
    // ============================================
    else if (query.data === "pt_resources") {
      bot.sendMessage(
        chatId,
        "*📚 Навчальні ресурси*\n\n" +
          "Корисні матеріали для навчання\n\n" +
          "*📖 Загальноосвітня підготовка*\n" +
          "Матеріали зі шкільних предметів\n\n" +
          "*📈 Економіка та організація підприємницької діяльності*",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📖 Матеріали зі шкільних предметів",
                  url: "https://nemk.com.ua/eschool/",
                  style: "primary",
                },
              ],
              [
                {
                  text: "📈 Економіка та організація підприємницької діяльності",
                  url: "https://nemk.com.ua/eep/",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_pt" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ПІДПРИЄМНИЦТВО ТА ТОРГІВЛЯ > ПРО СПЕЦІАЛЬНІСТЬ
    // ============================================
    else if (query.data === "pt_info") {
      bot.sendMessage(
        chatId,
        "*ℹ️ Про спеціальність*\n\n" +
          "Нині навчання відбувається за ОПП «Економіка та організація підприємницької діяльності», об'єктом вивчення якої є діяльність з організації та функціонування підприємницьких, торговельних та біржових структур, що здійснюються для досягнення економічних і соціальних результатів.\n\n" +
          "Акцент робиться на здобутті знань з економічних та облікових дисциплін.\n\n" +
          "Особливістю програми є освоєння практичних навичок роботи із сучасним програмним забезпеченням бухгалтерського обліку на підприємствах різних сфер господарювання, установах та організаціях.",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "🌐 Сайт спеціальності",
                  url: "https://ek.nemk.com.ua/",
                  style: "primary",
                },
                {
                  text: "📷 Instagram",
                  url: "https://www.instagram.com/nemk_ep?igsh=MWNkYTg3M3BtNmk1NQ==",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_pt" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ПІДПРИЄМНИЦТВО ТА ТОРГІВЛЯ > ДИСЦИПЛІНИ ЗА ВИБОРОМ
    // ============================================
    else if (query.data === "pt_disciplines") {
      bot.sendMessage(
        chatId,
        "*📋 Дисципліни за вибором*\n\n" +
          "Ми зібрали для тебе всю потрібну інформацію, яка допоможе тобі зробити вибір дисципліни\n\n" +
          "*📊 Інформація для твоєї спеціальності*",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📊 Перейти до Google Диску",
                  url: "https://drive.google.com/drive/folders/1n8ZPDr5oBdEpK9DKhwS89iKZl2FDXCOh?usp=share_link",
                  style: "primary",
                },
              ],
              [
                {
                  text: "📋 Перейти до дисциплін",
                  url: "https://nemk.com.ua/main/main-student/disciplines-choice/#",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_pt" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }

    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ЕЛЕКТРИЧНА ІНЖЕНЕРІЯ
    // ============================================
    else if (query.data === "specialty_ei") {
      bot.sendMessage(
        chatId,
        "*⚡ Електрична інженерія*\n\n" + "Оберіть потрібний розділ:",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📚 Навчальні ресурси",
                  callback_data: "ei_resources",
                  style: "primary",
                },
              ],
              [
                { text: "ℹ️ Про спеціальність", callback_data: "ei_info" },
                {
                  text: "📋 Дисципліни за вибором",
                  callback_data: "ei_disciplines",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "student_specialty" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ЕЛЕКТРИЧНА ІНЖЕНЕРІЯ > НАВЧАЛЬНІ РЕСУРСИ
    // ============================================
    else if (query.data === "ei_resources") {
      bot.sendMessage(
        chatId,
        "*📚 Навчальні ресурси*\n\n" +
          "Корисні матеріали для навчання\n\n" +
          "*📖 Загальноосвітня підготовка*\n" +
          "Матеріали зі шкільних предметів\n\n" +
          "*⚡ Монтаж і експлуатація електроустаткування підприємств і цивільних споруд*",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📖 Матеріали зі шкільних предметів",
                  url: "https://nemk.com.ua/eschool/",
                  style: "primary",
                },
              ],
              [
                {
                  text: "⚡ Перейти до Google Диску",
                  url: "https://drive.google.com/drive/folders/18c_27NWhdFZUMdPeF6L14_tqCSDCVxUF",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_ei" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ЕЛЕКТРИЧНА ІНЖЕНЕРІЯ > ПРО СПЕЦІАЛЬНІСТЬ
    // ============================================
    else if (query.data === "ei_info") {
      bot.sendMessage(
        chatId,
        "*ℹ️ Про спеціальність*\n\n" +
          "Фахівці спеціальності «Електроенергетика, електротехніка та електромеханіка» отримують навики розрахунку, проектування та експлуатації електротехнічного устаткування.\n\n" +
          "Під час навчання використовуються новітні інформаційні технології, особлива увага приділяється проектуванню електричних систем і мереж, електротехнічного обладнання і машин, вивчаються засоби використання відновлювальних джерел енергії та впровадження енергоефективних технологій.",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "🌐 Сайт спеціальності",
                  url: "https://el.nemk.com.ua/",
                  style: "primary",
                },
                {
                  text: "📷 Instagram",
                  url: "https://www.instagram.com/nemk.elektryk?igsh=MTZ6aXdnb2lxeWoycA==",
                },
              ],
              [
                {
                  text: "🔧 Матеріальна база",
                  url: "https://el.nemk.com.ua/pages/mat-baza.html",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_ei" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ЕЛЕКТРИЧНА ІНЖЕНЕРІЯ > ДИСЦИПЛІНИ ЗА ВИБОРОМ
    // ============================================
    else if (query.data === "ei_disciplines") {
      bot.sendMessage(
        chatId,
        "*📋 Дисципліни за вибором*\n\n" +
          "Ми зібрали для тебе всю потрібну інформацію, яка допоможе тобі зробити вибір дисципліни\n\n" +
          "*⚡ Інформація для твоєї спеціальності*",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "⚡ Перейти до Google Диску",
                  url: "https://drive.google.com/drive/folders/1o7vs48r5ZIBwqFSkEXPU9c9lhU5K-uFz?usp=share_link",
                  style: "primary",
                },
              ],
              [
                {
                  text: "📋 Загальні дисципліни",
                  url: "https://nemk.com.ua/main/main-student/disciplines-choice/#",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_ei" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ПРИКЛАДНА МЕХАНІКА
    // ============================================
    else if (query.data === "specialty_pm") {
      bot.sendMessage(
        chatId,
        "*🔧 Прикладна механіка*\n\n" + "Оберіть потрібний розділ:",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📚 Навчальні ресурси",
                  callback_data: "pm_resources",
                  style: "primary",
                },
              ],
              [
                { text: "ℹ️ Про спеціальність", callback_data: "pm_info" },
                {
                  text: "📋 Дисципліни за вибором",
                  callback_data: "pm_disciplines",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "student_specialty" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ПРИКЛАДНА МЕХАНІКА > НАВЧАЛЬНІ РЕСУРСИ
    // ============================================
    else if (query.data === "pm_resources") {
      bot.sendMessage(
        chatId,
        "*📚 Навчальні ресурси*\n\n" +
          "Корисні матеріали для навчання\n\n" +
          "*📖 Загальноосвітня підготовка*\n" +
          "Матеріали зі шкільних предметів\n\n" +
          "*🔧 Обслуговування та ремонт електропобутової техніки*\n\n" +
          "*⚙️ Технічне обслуговування та ремонт устаткування підприємств машинобудування*",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📖 Матеріали зі шкільних предметів",
                  url: "https://nemk.com.ua/eschool/",
                  style: "primary",
                },
              ],
              [
                {
                  text: "🔧 Перейти до Google Диску",
                  url: "https://drive.google.com/drive/folders/1--dMeOwF7LIgr2STJfT7LgHiXtLpnlH0?usp=share_link",
                },
              ],
              [
                {
                  text: "⚙️ Перейти до Google Диску",
                  url: "https://drive.google.com/drive/folders/1krDTV7LbSAxJqxAVh7kpoxwMSi0GMZfF",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_pm" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ПРИКЛАДНА МЕХАНІКА > ПРО СПЕЦІАЛЬНІСТЬ
    // ============================================
    else if (query.data === "pm_info") {
      bot.sendMessage(
        chatId,
        "*ℹ️ Про спеціальність*\n\n" +
          'Спеціалізація „Технічне обслуговування і ремонт устаткування підприємств машинобудування" впроваджена у Нововолинському електромеханічному коледжі з 1997 року.\n\n' +
          "Спеціальність є основою для будь-якого машинобудівного виробництва.\n\n" +
          "Випускникам, яких готують для професійної діяльності в різних галузях машинобудування, присвоюється кваліфікація - технік з експлуатації і ремонту устаткування.",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "🌐 Блог",
                  url: "https://mechaniknemk.blogspot.com/",
                  style: "primary",
                },
                {
                  text: "📷 Instagram",
                  url: "https://www.instagram.com/stud.nefk/",
                },
              ],
              [
                {
                  text: "📖 Більше про спеціальність",
                  url: "https://docs.google.com/document/d/166M9YT401Qb1G0A3nS3dK8apDnRo8PCRlIZmyfIGrsA/edit",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_pm" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // МОЯ СПЕЦІАЛЬНІСТЬ > ПРИКЛАДНА МЕХАНІКА > ДИСЦИПЛІНИ ЗА ВИБОРОМ
    // ============================================
    else if (query.data === "pm_disciplines") {
      bot.sendMessage(
        chatId,
        "*📋 Дисципліни за вибором*\n\n" +
          "Ми зібрали для тебе всю потрібну інформацію, яка допоможе тобі зробити вибір дисципліни\n\n" +
          "*🔧 Інформація для твоєї спеціальності*",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "🔧 Перейти до Google Диску",
                  url: "https://drive.google.com/drive/folders/1TS_EW2V4WrIFV8Gah7f1PQkcFei942g2?usp=share_link",
                  style: "primary",
                },
              ],
              [
                {
                  text: "📋 Дисципліни за вибором",
                  url: "https://nemk.com.ua/main/main-student/disciplines-choice/#",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "specialty_pm" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
    // ============================================
    // ЗРАЗКИ ЗАЯВ
    // ============================================
    else if (query.data === "student_docs") {
      bot.sendMessage(
        chatId,
        "*📝 Зразки заяв*\n\n" +
          "За цим посиланням ти можеш знайти всі необхідні зразки заяв 😇",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📝 Перейти до заяв",
                  url: "https://drive.google.com/drive/folders/10EgClASjqkJFigzGdjEn3zOZpB7lzFIN",
                  style: "primary",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "student" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }

    // ============================================
    // СТУДЕНТСЬКЕ ЖИТТЯ
    // ============================================
    else if (query.data === "student_life") {
      bot.sendMessage(
        chatId,
        "*🎉 Студентське життя*\n\n" +
          "Про все із переліку ти можеш дізнатися тут 😇 ↓",
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "🎉 Перейти",
                  url: "https://nemk.com.ua/main/main-student/studentske-zhyttia/",
                  style: "primary",
                },
              ],
              [{ text: "⬅️ Назад", callback_data: "student" }],
            ],
          },
        },
      );
      bot.answerCallbackQuery(query.id);
    }
  });
}

module.exports = setupStudent;
