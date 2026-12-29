<img src="icon-192.png" width="96" alt="IbrGym logo">

# IbrGym

**Know what to lift on your next set.** IbrGym is a phone-first workout, food and progress app. It suggests the weight, reps and rest for every set, works out your calorie and protein target, and shows what is holding back your progress.

[![Open the app](https://img.shields.io/badge/Open_the_app-2447f0?style=for-the-badge)](https://ibryew.github.io/ibrgym/)
![Free](https://img.shields.io/badge/price-free-0b6b3a?style=for-the-badge)
![Languages](https://img.shields.io/badge/languages-EN_·_RU_·_AZ-32373e?style=for-the-badge)
![Users](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fqzgsszfqnccidrcvjpea.supabase.co%2Frest%2Fv1%2Frpc%2Fuser_count%3Fapikey%3Dsb_publishable_xarl7RqqwG5Hu2RejKG0Yg_Op1mvFza&query=%24.users&label=users&style=for-the-badge&color=2447f0)

English · [Русский](#русский)

<p>
  <img src="docs/en/today.png" width="24%" alt="Today screen: the day's workout and food target">
  <img src="docs/en/workout.png" width="24%" alt="Workout: green hint for the next set and a rest timer">
  <img src="docs/en/program.png" width="24%" alt="Program: training days and a map of the working muscles">
  <img src="docs/en/technique.png" width="24%" alt="Technique film: a 3D figure with the working muscles in red">
</p>
<p>
  <img src="docs/en/friends.png" width="24%" alt="Friends: a shared weekly goal and a table of who keeps to their plan">
  <img src="docs/en/growth.png" width="24%" alt="Muscle growth: weekly check">
</p>

Screenshots show sample data.

## Features

**Training**
- A program built around your goal, level, training days and equipment, covering every major muscle, including shoulders and arms.
- A green hint for each set: weight, reps, reps in reserve and rest. It adapts to how the last set went.
- A 3D technique film for all 74 exercises from two sides: every muscle is visible and the working ones are red.
- A rest timer that also records how long you actually rested.
- Swap, add or remove exercises in the middle of a workout.
- After the workout: records, a short review and the weights to start with next time.
- Sets are saved offline and sent when the connection returns.

**Friends**
- Compete in keeping to your own plan, not in kilograms: weights are never compared and extra workouts bring nothing.
- A shared weekly goal, support for a friend, and rest weeks that do not break your series.
- Optional. Friends see only the name you chose, your workout count, your series and a rest mark.
- A picture of a finished workout for your stories, without weights or body data.

**Food**
- Calorie and protein targets from the Mifflin–St Jeor formula, with the calculation shown.
- 121 foods with [USDA FoodData Central](https://fdc.nal.usda.gov/) data, your own foods and saved meals.
- A sample day with portions scaled to your target.
- A weight-loss program: a moderate deficit, a weekly walking plan, a step goal that grows slowly and a first milestone. No deficit is planned under 18 or at a low weight.

**Progress**
- Charts for body weight, measurements and strength.
- Private progress photos that only you can open.
- A weekly check of consistency, volume, load, protein, calories and sleep.

## Get started

1. Open [ibryew.github.io/ibrgym](https://ibryew.github.io/ibrgym/) and create an account with your email and a password.
2. Answer a few questions. Your program and food target are ready.
3. To install it on your phone, open [ibryew.github.io/ibrgym/#install](https://ibryew.github.io/ibrgym/#install). On Android it is one button; on iPhone the page shows three steps for Safari. It is free and needs no app store.

## Built with safety limits

- At most 8 exercises and 22 sets a day, and no more than one heavy lower-back exercise.
- A gentle start for beginners and after a break, and lower volume for people under 18 or from 60.
- Weight goes up only after every set reaches the top of its range with reps to spare and steady technique, and only when you confirm it.
- The films show an example of the technique; they do not know your body.
- If you report pain, the app suggests no weight for that exercise until you have done it again without pain.
- The rules draw on research into [training volume](https://doi.org/10.1080/02640414.2016.1210197), [rest between sets](https://doi.org/10.1519/JSC.0000000000001272) and [protein](https://doi.org/10.1136/bjsports-2017-097608). The exact daily limits are our own cautious choice.

## Privacy

Access rules in the database and file storage keep each person's records and photos closed to other users. If you join Friends, the friends you accept see your chosen name, workout count, series and rest mark. There are no ads, trackers or advertising cookies. You can download your data or delete your account with everything in it from your profile. Read the [privacy policy](https://ibryew.github.io/ibrgym/#privacy) and the [terms of use](https://ibryew.github.io/ibrgym/#terms). The app is for people aged 16 and over.

## Contact

Questions, ideas and problem reports: [ibrgym.app@gmail.com](mailto:ibrgym.app@gmail.com) or "Write to the author" in your profile in the app.

## Status

AI food photo recognition and AI explanations are not connected yet. The app says so where they would appear. Everything else works without AI.

## Technology

React, TypeScript, Vite and Supabase. This repository holds the built site, not the source code.

## Important

Strength training carries a risk of injury. The program is created automatically and is general in nature. It is not medical care and does not replace a doctor or a coach. You train by your own decision and at your own risk. To the extent the law allows, the creators of IbrGym are not liable for injury or harm to health.

---

## Русский

**Тренировки, питание и прогресс в одном приложении для телефона.** Подсказывает вес, повторения и отдых для каждого подхода, считает норму еды и показывает, что мешает расти.

**[Открыть приложение](https://ibryew.github.io/ibrgym/)**

![Число пользователей](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fqzgsszfqnccidrcvjpea.supabase.co%2Frest%2Fv1%2Frpc%2Fuser_count%3Fapikey%3Dsb_publishable_xarl7RqqwG5Hu2RejKG0Yg_Op1mvFza&query=%24.users&label=%D0%BF%D0%BE%D0%BB%D1%8C%D0%B7%D0%BE%D0%B2%D0%B0%D1%82%D0%B5%D0%BB%D0%B8&style=for-the-badge&color=2447f0)

<p>
  <img src="docs/today.png" width="260" alt="Главный экран: тренировка на сегодня и норма еды">
  <img src="docs/workout.png" width="260" alt="Тренировка: зелёная подсказка к следующему подходу">
  <img src="docs/program.png" width="260" alt="Программа: дни недели и схема работающих мышц">
  <img src="docs/technique.png" width="260" alt="Ролик техники: объёмная фигура, работающие мышцы красные">
  <img src="docs/friends.png" width="260" alt="Друзья: общая цель недели и таблица">
  <img src="docs/growth.png" width="260" alt="Раздел «Рост мышц»: проверка недели">
</p>

На снимках данные для примера.

### Что умеет

**Тренировки**
- Программа под цель, уровень, дни и оборудование. Плечи, бицепс и трицепс входят в неё наравне с базовыми упражнениями.
- Зелёная подсказка к каждому подходу: вес, повторения, сколько оставить в запасе и сколько отдыхать. Она меняется по результату прошлого подхода.
- Пределы безопасности: до 8 упражнений и 22 подходов в день, не больше одного тяжёлого упражнения на поясницу, мягкий старт для новичков и после перерыва.
- Объёмный ролик техники для всех 74 упражнений с двух сторон: видна каждая мышца, работающие выделены красным.
- Таймер и подсчёт отдыха между подходами.
- Упражнения можно заменять, добавлять и убирать прямо во время тренировки.
- После тренировки: рекорды, разбор и веса, с которых начать в следующий раз.
- Подходы сохраняются без интернета и отправляются, когда связь появится.

**Друзья**
- Соревнование в регулярности, а не в килограммах: веса не сравниваются, лишние тренировки ничего не дают.
- Общая цель на неделю, поддержка друга и недели отдыха, которые не прерывают серию.
- По желанию. Друзья видят только выбранное имя, число тренировок, серию и отметку отдыха.
- Картинка о тренировке для сторис, без весов и данных о теле.

**Питание**
- Норма калорий и белка по формуле Миффлина — Сан-Жеора, с объяснением расчёта.
- 121 продукт с данными [USDA FoodData Central](https://fdc.nal.usda.gov/), свои продукты и сохранённые блюда.
- Пример дня, где порции посчитаны под вашу норму.
- Программа похудения: умеренный дефицит, план ходьбы на неделю, цель по шагам, которая растёт постепенно, и первая цель по весу. До 18 лет и при низком весе дефицит не назначается.

**Прогресс**
- Графики веса, замеров и силы.
- Закрытые фото прогресса: их видит только владелец.
- Проверка недели: регулярность, объём, рост нагрузки, белок, калории и сон.

Интерфейс есть на русском, азербайджанском и английском.

### Как начать

1. Откройте [ibryew.github.io/ibrgym](https://ibryew.github.io/ibrgym/) и создайте аккаунт: почта и пароль.
2. Ответьте на вопросы, и программа с нормой еды будут готовы.
3. Чтобы установить на телефон, откройте [ibryew.github.io/ibrgym/#install](https://ibryew.github.io/ibrgym/#install). На Android это одна кнопка, для iPhone там три шага в Safari. Бесплатно и без магазина приложений.

### Как принимаются решения

- Вес растёт, когда все подходы дошли до верха диапазона с запасом и ровной техникой. Прибавку подтверждаете вы.
- Ролики показывают пример техники и не учитывают особенности вашего тела.
- После отметки о боли приложение не предлагает вес в этом упражнении, пока вы не сделаете его снова без боли.
- Правила опираются на исследования об [объёме нагрузки](https://doi.org/10.1080/02640414.2016.1210197), [отдыхе между подходами](https://doi.org/10.1519/JSC.0000000000001272) и [белке](https://doi.org/10.1136/bjsports-2017-097608).
- Распознавание еды по фото и пояснения ИИ готовятся: сейчас приложение пишет, что ИИ ещё не подключён.

### Данные и безопасность

Доступ к записям и фотографиям ограничен на уровне базы и хранилища: другие пользователи их не видят. Если вы участвуете в «Друзьях», принятые вами друзья видят имя, число тренировок, серию и отдых. Рекламы и слежки нет. Данные можно скачать, а аккаунт со всеми записями удалить в профиле. Есть [политика конфиденциальности](https://ibryew.github.io/ibrgym/#privacy) и [условия использования](https://ibryew.github.io/ibrgym/#terms). Приложение для людей от 16 лет. IbrGym не ставит диагнозов и не заменяет врача или тренера.

### Связь

Вопросы, идеи и сообщения об ошибках: [ibrgym.app@gmail.com](mailto:ibrgym.app@gmail.com) или «Написать автору» в профиле приложения.

### Технологии

React, TypeScript, Vite, Supabase. В этом репозитории лежит собранная версия сайта.

© 2026 IbrGym. Все права защищены: текст, ролики и код нельзя копировать без разрешения автора. Лицензии чужих работ: [licenses.txt](licenses.txt).

### Важно

Силовые тренировки связаны с риском травм. Программа составляется автоматически и носит общий характер: занимайтесь по своему решению и под свою ответственность. Создатели IbrGym не отвечают за травмы и вред здоровью в пределах, допустимых законом.
