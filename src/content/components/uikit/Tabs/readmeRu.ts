export const tabsText: Record<string, string> = {
    '# Tabs components': '# Компоненты вкладок',
    '### Components': '### Компоненты',
    '### Size': '### Размер',
    '### Icon': '### Иконка',
    '### Counter': '### Счётчик',
    '### Label': '### Метка',
    '### Сontent overflow': '### Переполнение списка вкладок',
    '### Content overflow': '### Переполнение списка вкладок',
    'A component that provides the tab selection functionality':
        'Управляет выбором вкладки и связывает список вкладок с их панелями.',
    'Component that serves as the container for a set of `tabs`':
        'Контейнер для списка вкладок `Tab`.',
    'To control the size of the `tabs` use the `size` property. Default size is `m`.':
        'Размер вкладок задаётся свойством `size`. По умолчанию используется `m`.',
    '`TabList` accepts any valid `div` element props in addition to these:':
        'Помимо перечисленных свойств, `TabList` поддерживает все атрибуты элемента `div`.',
    'This component is used to render tab items.': 'Отображает отдельную вкладку.',
    'Used if you need to display an icon for a tab item.':
        'Свойство `icon` добавляет иконку перед названием вкладки.',
    'Used if you need to display a number for a tabs item.':
        'Используйте `counter`, чтобы показать количество объектов на вкладке.',
    'Used if you need to display a label for a tabs item.':
        'Свойство `label` добавляет метку после названия вкладки.',
    'Used if you need to collapse tabs item.':
        'Задайте `contentOverflow="collapse"`, чтобы убрать вкладки, которые не помещаются в строку, в меню «Ещё».',
    '`Tab` accepts any valid `button` or `a` element props in addition to these:':
        'Помимо перечисленных свойств, `Tab` поддерживает атрибуты элемента `button` или `a`.',
    'Is a container element for content associated with a tab':
        'Контейнер для содержимого выбранной вкладки.',
    '`TabPanel` accepts any valid `div` element props in addition to these:':
        'Помимо перечисленных свойств, `TabPanel` поддерживает все атрибуты элемента `div`.',
};

export const tabsDescriptions: Record<string, string> = {
    'List of tabs and tab panels, probably with some wrappers':
        'Вкладки и их панели, в том числе внутри обёрток',
    'Active tab value': 'Значение выбранной вкладки',
    'Update tab handler': 'Обработчик выбора вкладки',
    'List of tabs, probably with some wrappers': 'Список вкладок, в том числе внутри обёрток',
    'CSS-class of element': 'CSS-класс элемента',
    "Activate tab on focus. Use this only if panel's content can be displayed immediately":
        'Выбирать вкладку при получении фокуса. Используйте, если содержимое панели загружается мгновенно',
    'Element size': 'Размер вкладок',
    'How to deal with items that do not fit horizontally (wrap, scroll, or a **More** menu)':
        'Если вкладки не помещаются в строку, перенести их на новую строку, включить прокрутку или собрать в меню «Ещё»',
    'Label for the collapse overflow trigger when the active tab is visible in the list':
        'Подпись кнопки меню скрытых вкладок, когда выбранная вкладка видна в списке',
    'HTML `data-qa` attribute, used in tests': 'Атрибут `data-qa` для тестов',
    'Tab value': 'Значение вкладки',
    'Tab title': 'Заголовок вкладки',
    'Icon displayed at the start': 'Иконка перед названием',
    'Content displayed at the end': 'Счётчик после названия',
    'A URL to link to.': 'Адрес ссылки',
    '`<Label>` displayed at the end': 'Метка `Label` в конце вкладки',
    'Inactive state': 'Запрещает выбор вкладки',
    'Overrides the root component': 'Заменяет корневой компонент',
    "Tab's content": 'Содержимое вкладки',
    'Content of panel': 'Содержимое панели',
    'Tabs border width': 'Толщина границы списка вкладок',
    'Tabs item height': 'Высота вкладки',
    'Tabs item border width': 'Толщина границы вкладки',
    'Distance between tabs': 'Расстояние между вкладками',
};

export const tabsExamples: Record<string, string> = {
    'First Tab': 'Первая вкладка',
    'Second Tab': 'Вторая вкладка',
    'Third Tab': 'Третья вкладка',
    'Fourth Tab': 'Четвёртая вкладка',
    'Fifth Tab': 'Пятая вкладка',
    'Active Tab': 'Выбранная вкладка',
    'Disabled Tab': 'Недоступная вкладка',
    'First Panel': 'Первая панель',
    'Second Panel': 'Вторая панель',
    'Third Panel': 'Третья панель',
    'M Size first': 'Первая вкладка M',
    'M Size second': 'Вторая вкладка M',
    'XL Size first': 'Первая вкладка XL',
    'v Size second': 'Вторая вкладка XL',
    'XL Size second': 'Вторая вкладка XL',
    'L Size first': 'Первая вкладка L',
    'L Size second': 'Вторая вкладка L',
    'Tab with icon': 'Вкладка с иконкой',
    'Tab without icon': 'Вкладка без иконки',
    'Label 1': 'Метка 1',
    'Label 2': 'Метка 2',
};
