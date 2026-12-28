# IbrGym

**Тренировки, питание и прогресс в одном приложении для телефона.** Подсказывает вес, повторения и отдых для каждого подхода, считает норму еды и показывает, что мешает расти.

### [Открыть приложение](https://ibryew.github.io/ibrgym/)

Русский · [English](#english)

<p>
  <img src="docs/today.png" width="260" alt="Главный экран: тренировка на сегодня и норма еды">
  <img src="docs/workout.png" width="260" alt="Тренировка: зелёная подсказка к следующему подходу">
  <img src="docs/program.png" width="260" alt="Программа: дни недели и схема работающих мышц">
  <img src="docs/growth.png" width="260" alt="Раздел «Рост мышц»: проверка недели">
</p>

На снимках данные для примера.

## Что умеет

**Тренировки**
- Программа под цель, уровень, дни и оборудование. Плечи, бицепс и трицепс входят в неё наравне с базовыми упражнениями.
- Зелёная подсказка к каждому подходу: вес, повторения, сколько оставить в запасе и сколько отдыхать. Она меняется по результату прошлого подхода.
- Пределы безопасности: до 8 упражнений и 22 подходов в день, не больше одного тяжёлого упражнения на поясницу, мягкий старт для новичков и после перерыва.
- Схема тела у каждого упражнения: какие мышцы работают, а какие помогают.
- Таймер и подсчёт отдыха между подходами.
- Упражнения можно заменять, добавлять и убирать прямо во время тренировки.
- После тренировки: рекорды, разбор и веса, с которых начать в следующий раз.
- Подходы сохраняются без интернета и отправляются, когда связь появится.

**Питание**
- Норма калорий и белка по формуле Миффлина — Сан-Жеора, с объяснением расчёта.
- 121 продукт с данными [USDA FoodData Central](https://fdc.nal.usda.gov/), свои продукты и сохранённые блюда.
- Пример дня, где порции посчитаны под вашу норму.

**Прогресс**
- Графики веса, замеров и силы.
- Закрытые фото прогресса: их видит только владелец.
- Проверка недели: регулярность, объём, рост нагрузки, белок, калории и сон.

Интерфейс есть на русском, азербайджанском и английском.

## Как начать

1. Откройте [ibryew.github.io/ibrgym](https://ibryew.github.io/ibrgym/) и создайте аккаунт.
2. Подтвердите почту по ссылке из письма.
3. Ответьте на вопросы, и программа с нормой еды будут готовы.
4. Чтобы открывать как приложение, на iPhone в Safari выберите «Поделиться» → «На экран „Домой“», на Android в Chrome — меню → «Установить приложение».

## Как принимаются решения

- Вес растёт, когда все подходы дошли до верха диапазона с запасом и ровной техникой. Прибавку подтверждаете вы.
- После отметки о боли приложение не предлагает повышать вес.
- Правила опираются на исследования об [объёме нагрузки](https://doi.org/10.1080/02640414.2016.1210197), [отдыхе между подходами](https://doi.org/10.1519/JSC.0000000000001272) и [белке](https://doi.org/10.1136/bjsports-2017-097608).
- Распознавание еды по фото и пояснения ИИ готовятся: сейчас приложение пишет, что ИИ ещё не подключён.

## Данные и безопасность

Доступ к записям и фотографиям ограничен на уровне базы и хранилища: каждый видит только своё. IbrGym не ставит диагнозов и не заменяет врача или тренера.

## Технологии

React, TypeScript, Vite, Supabase. В этом репозитории лежит собранная версия сайта.

---

## English

**Workouts, food and progress in one phone app.** IbrGym suggests the weight, reps and rest for every set, works out your food target and shows what is holding back your progress.

**[Open the app](https://ibryew.github.io/ibrgym/)**, create an account, confirm your email and answer a few questions.

- A program for your goal, level, schedule and equipment, with direct shoulder and arm work.
- Green hints for each set, based on how the last one went. Load increases need your approval, and pain never leads to a heavier suggestion.
- A body map on every exercise shows the main and helper muscles.
- Measured rest between sets. Swap, add or remove exercises mid-workout, and log sets offline.
- Calorie and protein targets with the formula shown, 121 foods from USDA data and a sample day scaled to your target.
- Charts, private progress photos and a weekly check of training, food and sleep.
- Available in Russian, Azerbaijani and English.

AI photo recognition is not connected yet. This repository holds the built site. IbrGym does not diagnose and does not replace a doctor or a coach.

## Важно

Силовые тренировки связаны с риском травм. Программа составляется автоматически и носит общий характер: занимайтесь по своему решению и под свою ответственность. Создатели IbrGym не отвечают за травмы и вред здоровью в пределах, допустимых законом.
