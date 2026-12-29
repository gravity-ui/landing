// TextInput and TextArea share the control API and most of the examples.
export const fieldText: Record<string, string> = {
    '## Appearance': '## Внешний вид',
    '### View': '### Вид',
    '### Pin': '### Скругление углов',
    '### Disabled': '### Недоступное поле',
    '### Error': '### Ошибка',
    '## Size': '## Размер',
    '## Label': '## Подпись',
    '## Additional content': '## Дополнительное содержимое',
    '### Start content': '### В начале поля',
    '### End content': '### В конце поля',
    '## Row management': '## Количество строк',
    '## Resizable TextArea': '## Изменение размера поля',
    'The appearance of `TextInput` is controlled by the `view` and `pin` properties.':
        'Внешний вид `TextInput` задают свойства `view` и `pin`.',
    "The `TextArea`'s appearance is controlled by the `view` and `pin` properties.":
        'Внешний вид `TextArea` задают свойства `view` и `pin`.',
    '`normal` - the main view of `TextInput` (used by default).':
        '`normal` — стандартное поле с обводкой. Используется по умолчанию.',
    '`normal` - is the main view of the `TextArea` (used by default).':
        '`normal` — стандартное поле с обводкой. Используется по умолчанию.',
    '`clear` - can be used with a custom wrapper for `TextInput`.':
        '`clear` — поле без обводки для использования в собственной обёртке.',
    '`clear` - can be used when using a custom wrapper for the `TextArea`.':
        '`clear` — поле без обводки для использования в собственной обёртке.',
    "Allows you to control view of right and left edges of `TextInput`'s border.":
        'Свойство `pin` задаёт форму левого и правого краёв поля.',
    "Allows you to control the appearance of the right and left edges of the `TextArea`'s border.":
        'Свойство `pin` задаёт форму левого и правого краёв поля.',
    "The state of the `TextInput` where you don't want the user to be able to interact with the component.":
        'Свойство `disabled` блокирует взаимодействие с полем.',
    "The state of the `TextArea` where you don't want the user to be able to interact with the component.":
        'Свойство `disabled` блокирует взаимодействие с полем.',
    'The state of the `TextInput` in which you want to indicate incorrect user input. To change `TextInput` appearance, use the `validationState` property with the `"invalid"` value. An optional message text can be added via the `errorMessage` property. By default, message text is rendered outside the component.':
        'Чтобы показать ошибку, задайте `validationState="invalid"`. Текст из `errorMessage` по умолчанию появляется под полем.',
    'This behaviour can be changed with the `errorPlacement` property.':
        'При `errorPlacement="inside"` сообщение появляется при наведении на иконку внутри поля.',
    'The state of the `TextArea` where you want to show incorrect user input. To change the appearance of the `TextArea`, use the `validationState` property with the "invalid" value.':
        'Чтобы показать ошибку, задайте `validationState="invalid"`.',
    'An optional message text can be added via the `errorMessage` property.':
        'В свойстве `errorMessage` можно передать текст ошибки. Он появится под полем.',
    '`s` – Used when standard controls are too big (tables, small cards).':
        '`s` — для таблиц и небольших карточек, где стандартное поле занимает слишком много места.',
    '`m` – Basic size, used in most components.': '`m` — основной размер для большинства форм.',
    '`m` – The basic size, used in most components.': '`m` — основной размер для большинства форм.',
    "`l` – Basic controls performed in a page's header, modal windows, or pop-ups.":
        '`l` — для шапок страниц, модальных и всплывающих окон.',
    "`l` – Used for basic controls in a page's header, modal windows, or pop-ups.":
        '`l` — для шапок страниц, модальных и всплывающих окон.',
    '`xl` – Used on promo and landing pages.': '`xl` — для промостраниц и лендингов.',
    'Allows you to set the label to the left of control.':
        'Свойство `label` добавляет подпись перед вводимым значением.',
    '- label occupies the leftmost position relative to the control. That is, the elements added via `startContent` property will be located to the right.':
        '- Если задано свойство `startContent`, подпись располагается после его содержимого.',
    "- label can take up no more than half the width of the entire TextInput's space.":
        '- Подпись занимает не больше половины ширины поля.',
    'Allows you to add content to the left of the control (or to the right in case of using [rtl](https://developer.mozilla.org/en-US/docs/Glossary/RTL)). Located to the left (or to the right in case of using rtl) of the label added via `label` property.':
        'Свойство `startContent` добавляет содержимое перед подписью `label` — слева от неё или справа в режиме [RTL](https://developer.mozilla.org/en-US/docs/Glossary/RTL).',
    'Allows you to add content to the right (or to the left in case of using [rtl](https://developer.mozilla.org/en-US/docs/Glossary/RTL)) of the control. Located to the right (or to the left in case of using rtl) of the clear button added via `hasClear` property.':
        'Свойство `endContent` добавляет содержимое после кнопки очистки `hasClear` — справа от неё или слева в режиме [RTL](https://developer.mozilla.org/en-US/docs/Glossary/RTL).',
    'The row count of the `TextArea` is controlled by the `rows`, `minRows` and `maxRows` properties. The `rows` property disables automatic height calculation.':
        'Свойство `rows` фиксирует число видимых строк и отключает автоматический расчёт высоты. Для автоматической высоты задайте границы через `minRows` и `maxRows`.',
    'To set the desired height of the `TextArea`, use the `className` or `style` property with the `rows` property set to 1.':
        'Чтобы задать высоту через `className` или `style`, укажите `rows={1}`.',
    'You can get resizable behaviour by providing `resize` style to `controlProps` property. Be sure to specify the `rows` property if you allow the text area height to be resized, otherwise resizing will conflict with the automatic height calculation.':
        'Чтобы пользователь мог менять размер поля, передайте CSS-свойство `resize` через `controlProps.style`. Если можно менять высоту, задайте `rows`, чтобы отключить её автоматический расчёт.',
};

export const fieldProperties: Record<string, string> = {
    autoComplete: 'Атрибут `autocomplete` поля',
    autoFocus: 'Атрибут `autofocus` поля',
    className: 'CSS-класс обёртки поля',
    controlProps: 'HTML-атрибуты поля',
    controlRef: 'React-ссылка на поле',
    defaultValue: 'Начальное значение неуправляемого поля',
    disabled: 'Блокирует взаимодействие с полем',
    endContent: 'Содержимое после поля, кнопки очистки и иконки ошибки',
    errorMessage: 'Текст ошибки',
    errorPlacement: 'Расположение сообщения об ошибке',
    hasClear: 'Показывает кнопку очистки поля',
    id: 'Атрибут `id` поля',
    label: 'Подпись перед вводимым значением',
    maxRows: 'Максимальное число видимых строк. Игнорируется, если задано `rows`',
    minRows: 'Минимальное число видимых строк. Игнорируется, если задано `rows`',
    name: 'Атрибут `name` поля. По умолчанию генерируется автоматически',
    note: 'Примечание справа под полем, в одной строке с сообщением об ошибке',
    onBlur: 'Получает событие потери фокуса',
    onChange: 'Получает событие изменения значения поля пользователем',
    onFocus: 'Получает событие получения фокуса',
    onKeyDown: 'Получает событие нажатия клавиши',
    onKeyUp: 'Получает событие отпускания клавиши',
    onUpdate: 'Получает новое значение поля при вводе',
    pin: 'Форма краёв поля',
    placeholder: 'Подсказка в пустом поле',
    qa: 'Атрибут `data-qa` для тестов',
    readOnly: 'Запрещает редактирование значения',
    rows: 'Число видимых строк. По умолчанию высота зависит от содержимого',
    size: 'Размер поля',
    startContent: 'Содержимое перед подписью и полем ввода',
    tabIndex: 'Атрибут `tabindex` поля',
    type: 'Тип поля',
    validationState: 'Результат проверки значения',
    value: 'Значение поля',
    view: 'Вид поля',
    'text-color': 'Цвет текста',
    'label-color': 'Цвет подписи',
    'placeholder-color': 'Цвет подсказки',
    'background-color': 'Цвет фона',
    'border-radius': 'Радиус скругления углов',
    'border-width': 'Толщина границы',
    'border-color': 'Цвет границы',
    'border-color-hover': 'Цвет границы при наведении',
    'border-color-active': 'Цвет границы активного поля',
    'focus-outline-color': 'Цвет обводки при фокусе. По умолчанию обводка отсутствует',
};

export const fieldExamples: Record<string, string> = {
    '"Placeholder"': '"Подсказка"',
    '"Error message"': '"Сообщение об ошибке"',
    '"Label"': '"Подпись"',
    '"Very long label with huge amount of symbols"':
        '"Очень длинная подпись с большим количеством символов"',
    '"Search"': '"Поиск"',
    '>Left<': '>Слева<',
    '>Right<': '>Справа<',
};
