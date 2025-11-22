# 🎨 Настройка Preloader под себя

Полное руководство по кастомизации preload страницы "Пишется будущее"

---

## 📝 Изменение текстовых фраз

### Расположение: `main.js`

```javascript
this.phrases = [
    'Сбор вдохновения…',
    'Завершающие штрихи…'
];
```

**Как настроить:**
- Можете добавить сколько угодно фраз в массив
- Каждая фраза должна быть в кавычках
- Разделяйте фразы запятыми
- Последняя фраза останется на экране до завершения загрузки

**Пример с 4 фразами:**
```javascript
this.phrases = [
    'Загружаем ресурсы…',
    'Подготавливаем интерфейс…',
    'Оптимизируем производительность…',
    'Почти готово…'
];
```

---

## ⚡ Настройка скорости анимаций

### Расположение: `main.js`

```javascript
this.typingSpeed = 80;        // Скорость печати (мс на символ)
this.deletingSpeed = 30;      // Скорость удаления (мс на символ)
this.pauseBetweenPhrases = 1000;  // Пауза между фразами (мс)
this.pauseBeforeComplete = 1500;  // Пауза перед завершением (мс)
```

**Рекомендации:**
- **Быстрая печать:** `typingSpeed = 50`
- **Медленная печать:** `typingSpeed = 120`
- **Быстрое удаление:** `deletingSpeed = 20`
- **Медленное удаление:** `deletingSpeed = 60`

---

## 🎭 Эффект стирания текста

По умолчанию используется **простое и плавное** удаление текста без эффектов.

### Расположение: `main.js`

```javascript
this.textElement.textContent = currentPhrase.substring(0, this.currentCharIndex - 1);
this.currentCharIndex--;
setTimeout(() => this.type(), this.deletingSpeed);
```

**Добавить glitch-эффект (опционально):**

Если хотите добавить эффект "помех" при стирании, замените код удаления на:

```javascript
// Добавьте в constructor
this.glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';

// Замените блок удаления на:
else if (this.isDeleting && this.currentCharIndex > 0) {
    if (Math.random() < 0.3) {
        const randomChar = this.glitchChars[Math.floor(Math.random() * this.glitchChars.length)];
        const text = currentPhrase.substring(0, this.currentCharIndex - 1) + randomChar;
        this.textElement.textContent = text;
        this.textElement.style.opacity = '0.7';
        setTimeout(() => {
            this.textElement.style.opacity = '1';
            this.textElement.textContent = currentPhrase.substring(0, this.currentCharIndex - 1);
            this.currentCharIndex--;
            setTimeout(() => this.type(), this.deletingSpeed);
        }, 30);
    } else {
        this.textElement.textContent = currentPhrase.substring(0, this.currentCharIndex - 1);
        this.currentCharIndex--;
        setTimeout(() => this.type(), this.deletingSpeed);
    }
}
```

---

## 🎨 Цветовая схема

### Расположение: `style.css`

```css
:root {
    --bg-color: #0a0a0a;           /* Цвет фона */
    --text-color: #e0e0e0;         /* Цвет текста */
    --accent-color: #00d4ff;       /* Акцентный цвет (курсор, прогресс) */
    --progress-bg: rgba(255, 255, 255, 0.1);  /* Фон полосы прогресса */
}
```

### Готовые цветовые схемы:

**🌊 Синяя (по умолчанию):**
```css
--accent-color: #00d4ff;
```

**💜 Фиолетовая:**
```css
--accent-color: #a855f7;
```

**🔥 Огненная:**
```css
--accent-color: #ff6b35;
```

**🌿 Зелёная:**
```css
--accent-color: #10b981;
```

**🌸 Розовая:**
```css
--accent-color: #ec4899;
```

**⚡ Жёлтая:**
```css
--accent-color: #fbbf24;
```

---

## 🔄 Настройка Spinner (круглого загрузчика)

### Расположение: `style.css`

```css
.spinner {
    width: 60px;                   /* Размер spinner */
    height: 60px;
    border: 4px solid var(--progress-bg);  /* Толщина рамки */
    border-top: 4px solid rgba(128, 128, 128, 0.3);  /* Начальный серый цвет */
    border-radius: 50%;
    animation: spin 1s linear infinite;  /* Скорость вращения */
    transition: border-top-color 0.3s ease;  /* Плавная смена цвета */
}
```

**Динамическое окрашивание:**
Spinner автоматически меняет цвет от серого (0%) до яркого RGB (100%) по мере загрузки. Это реализовано через JavaScript в `main.js`:

```javascript
const hue1 = 189;  // Голубой оттенок
const saturation = Math.floor(this.progress);
const lightness = 50 + (this.progress / 2);

this.spinner.style.borderTopColor = `hsl(${hue1}, ${saturation}%, ${lightness}%)`;
```

**Изменить размер:**
```css
/* Маленький spinner */
.spinner {
    width: 40px;
    height: 40px;
    border-width: 3px;
}

/* Большой spinner */
.spinner {
    width: 80px;
    height: 80px;
    border-width: 5px;
}
```

**Изменить скорость вращения:**
```css
/* Быстрое вращение */
animation: spin 0.5s linear infinite;

/* Медленное вращение */
animation: spin 2s linear infinite;
```

**Убрать spinner полностью:**

В `index.html` удалите:
```html
<div class="spinner-container">
    <div class="spinner"></div>
</div>
```

---

## ⏱️ Общее время загрузки

### Расположение: `main.js`

```javascript
const totalDuration = 7500;  // Общая длительность в миллисекундах
```

**Настройка:**
- `5000` = 5 секунд
- `7500` = 7.5 секунд (по умолчанию)
- `10000` = 10 секунд

⚠️ **Важно:** Убедитесь, что `totalDuration` достаточно для отображения всех фраз!

---

## 📊 Полоса прогресса

### Расположение: `style.css`

```css
.progress-container {
    width: 100%;
    height: 4px;              /* Высота полосы */
    background: var(--progress-bg);
    border-radius: 10px;      /* Скругление углов */
}
```

**Настройки:**

**Толстая полоса:**
```css
height: 8px;
```

**Тонкая полоса:**
```css
height: 2px;
```

**Квадратная полоса (без скругления):**
```css
border-radius: 0;
```

**Градиент на полосе прогресса:**
```css
.progress-bar {
    background: linear-gradient(90deg, 
        #ff6b35 0%,     /* Начальный цвет */
        #f7b731 50%,    /* Средний цвет */
        #5f27cd 100%    /* Конечный цвет */
    );
}
```

---

## 💫 Эффекты свечения

### Курсор

```css
.cursor {
    box-shadow: 
        0 0 15px var(--accent-color),           /* Ближнее свечение */
        0 0 30px rgba(0, 212, 255, 0.5);       /* Дальнее свечение */
}
```

**Усилить свечение:**
```css
box-shadow: 
    0 0 30px var(--accent-color),
    0 0 60px var(--accent-color),
    0 0 90px var(--accent-color);
```

**Убрать свечение:**
```css
box-shadow: none;
```

### Spinner

```css
.spinner {
    box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
}
```

---

## 🎭 Светлая тема

Автоматически активируется, если в системе установлена светлая тема.

### Расположение: `style.css`

```css
@media (prefers-color-scheme: light) {
    :root {
        --bg-color: #ffffff;
        --text-color: #1a1a1a;
        --accent-color: #0066ff;
        --progress-bg: rgba(0, 0, 0, 0.08);
    }
}
```

**Принудительно использовать светлую тему:**

Замените основные переменные в `:root` на значения из светлой темы.

---

## 📱 Адаптивность

Дизайн автоматически адаптируется под разные размеры экранов.

### Брейкпоинты:
- **Desktop:** > 768px
- **Tablet:** 480px - 768px
- **Mobile:** < 480px

### Изменить размеры на мобильных:

```css
@media (max-width: 480px) {
    .spinner {
        width: 35px;    /* Ещё меньше spinner */
        height: 35px;
    }
    
    .text-container {
        font-size: 1rem;  /* Меньший текст */
    }
}
```

---

## 🔧 Процент загрузки

### Скрыть процент:

В `index.html` удалите или закомментируйте:
```html
<!-- <div class="percentage" id="percentage">0%</div> -->
```

### Изменить стиль процента:

```css
.percentage {
    font-size: 1.5rem;          /* Размер */
    color: var(--accent-color); /* Цвет акцента */
    font-weight: bold;          /* Жирный */
}
```

---

## 🎬 Анимация исчезновения preloader

### Эффект "Испарения" (по умолчанию)

Preloader плавно исчезает с эффектом испарения: размытие + увеличение масштаба + затухание.

### Расположение: `style.css`

```css
.preloader.evaporate {
    animation: evaporate 1.5s ease-out forwards;
}

@keyframes evaporate {
    0% {
        opacity: 1;
        filter: blur(0px);
        transform: scale(1);
    }
    50% {
        opacity: 0.5;
        filter: blur(5px);
        transform: scale(1.05);
    }
    100% {
        opacity: 0;
        filter: blur(20px);
        transform: scale(1.1);
        visibility: hidden;
    }
}
```

**Настройка скорости испарения:**
Измените `1.5s` на желаемое значение:
- Быстрое: `1s`
- Медленное: `2.5s`

**Настройка интенсивности размытия:**
Измените значения `blur()`:
- Слабое размытие: `blur(10px)` в конце
- Сильное размытие: `blur(30px)` в конце

**Вернуть простое исчезновение:**

В `main.js` замените:
```javascript
this.preloader.classList.add('evaporate');
```
на:
```javascript
this.preloader.classList.add('fade-out');
```

---

## 🚀 Контент после загрузки

### Расположение: `index.html`

```html
<div class="content" id="content">
    <h1>Добро пожаловать!</h1>
    <p>Контент загружен и готов к использованию.</p>
</div>
```

**Замените на свой контент:**
```html
<div class="content" id="content">
    <h1>Ваш заголовок</h1>
    <p>Ваше описание</p>
    <button>Начать работу</button>
</div>
```

---

## 💡 Полезные советы

### 1. Синхронизация времени

Если добавляете больше фраз, увеличьте `totalDuration`:
```
Примерная формула:
количество_фраз × (средняя_длина × typingSpeed + pauseBetweenPhrases)
```

### 2. Тестирование на устройствах

- Проверяйте на реальных мобильных устройствах
- Используйте Chrome DevTools для эмуляции

### 3. Производительность

- Не устанавливайте слишком малые значения `typingSpeed` и `deletingSpeed`
- Оптимально: 50-150ms для плавной анимации

### 4. Доступность

Если нужна поддержка screen readers, добавьте:
```html
<div class="preloader" aria-label="Загрузка контента" role="status">
```

---

## 🎯 Быстрый старт: готовые пресеты

### Минималистичный (быстрый)
```javascript
// main.js
this.typingSpeed = 50;
this.deletingSpeed = 20;
const totalDuration = 4000;
```

### Драматичный (медленный)
```javascript
// main.js
this.typingSpeed = 120;
this.deletingSpeed = 60;
const totalDuration = 12000;
```

### Корпоративный (умеренный)
```javascript
// main.js
this.typingSpeed = 70;
this.deletingSpeed = 35;
const totalDuration = 6000;
```

---

## 📞 Нужна помощь?

Если что-то не работает:
1. Проверьте консоль браузера (F12) на ошибки
2. Убедитесь, что все три файла находятся в одной папке
3. Проверьте синтаксис после изменений (запятые, скобки, кавычки)

---

**Создано с ❤️ для максимальной кастомизации**
