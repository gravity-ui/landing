/* eslint-disable testing-library/prefer-screen-queries */
import {expect, test} from '@playwright/test';

test.use({locale: 'ru', extraHTTPHeaders: {'Accept-Language': 'ru'}});

test('component search accepts export names, separators and Russian names', async ({page}) => {
    await page.goto('/ru/components/uikit/button', {waitUntil: 'domcontentloaded'});
    const search = page.getByPlaceholder('Поиск по названию');
    for (const [query, id] of [
        ['List.ItemView', 'list-item-view'],
        ['ListItemView', 'list-item-view'],
        ['Text Input', 'text-input'],
        ['Text Area', 'text-area'],
        ['Radio Group', 'radio-group'],
        ['Segmented Radio Group', 'segmented-radio-group'],
        ['Clipboard Button', 'clipboard-button'],
        ['Dropdown Menu', 'dropdown-menu'],
        ['Action Tooltip', 'action-tooltip'],
        ['User Label', 'user-label'],
        ['radio-group', 'radio-group'],
        ['Хлебные крошки', 'breadcrumbs'],
    ]) {
        await search.fill(query);
        await expect(page.locator(`a[href="/ru/components/uikit/${id}"]`).first()).toBeVisible();
    }
});

test('Russian README links target localized component pages and tagged source', async ({page}) => {
    await page.goto('/ru/components/uikit/toaster', {waitUntil: 'domcontentloaded'});
    const article = page.locator('.markdown-body');
    await expect(article.getByRole('link', {name: 'действий', exact: true})).toHaveAttribute(
        'href',
        /^https:\/\/github\.com\/gravity-ui\/uikit\/blob\/[^/]+\/src\/components\/Toaster\/types\.ts#L12$/,
    );
    const link = article.getByRole('link', {name: 'ButtonView'});
    expect(decodeURI((await link.getAttribute('href')) ?? '')).toBe(
        '/ru/components/uikit/button#свойства',
    );
    await link.click({noWaitAfter: true});
    await expect(page.locator('h2#свойства')).toBeInViewport();
});

test('pagination keeps the selected page in sync when compact changes', async ({page}) => {
    await page.goto('/ru/components/uikit/pagination', {waitUntil: 'domcontentloaded'});
    const preview = page.frameLocator('iframe[src*="/sandbox/uikit/pagination"]');
    const third = preview.getByRole('button', {name: '3', exact: true});
    const pageField = page.getByPlaceholder('page', {exact: true});
    await expect(pageField).toBeEnabled();
    await third.click();
    await expect(pageField).toHaveValue('3');
    await page
        .locator('[class$="sandbox-block__prop"]')
        .filter({hasText: 'compact'})
        .locator('label')
        .click();
    await expect(third).toHaveAttribute('aria-pressed', 'true');
});

test('Select preserves user selection when switching preview state', async ({page}) => {
    await page.goto('/ru/components/uikit/select', {waitUntil: 'domcontentloaded'});
    const preview = page.frameLocator('iframe[src*="/sandbox/uikit/select"]');
    const state = page
        .locator('[class$="sandbox-block__prop"]')
        .filter({hasText: 'state'})
        .locator('button')
        .first();
    await expect(state).toBeEnabled();
    const control = preview.locator('.g-select-control__button').first();
    await control.click();
    await preview.getByText('Значение 3', {exact: true}).first().click();
    await page.keyboard.press('Escape');
    await expect(control).toContainText('Значение 3');
    await state.click();
    await page.getByRole('option', {name: 'Hover', exact: true}).click();
    await expect(control).toContainText('Значение 3');
});

test('the fullscreen sandbox can be closed with a mouse above the site menu', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 720});
    await page.goto('/ru/components/uikit/action-tooltip', {waitUntil: 'domcontentloaded'});
    await expect(page.getByTitle('Предпросмотр компонента action-tooltip')).toBeVisible();
    const expand = page.getByRole('button', {name: 'Развернуть на весь экран', exact: true});
    await expand.click();
    await page.getByRole('button', {name: 'Выйти из полноэкранного режима'}).click();
    await expect(expand).toBeVisible();
});

test('sandbox actions work from the keyboard and restore focus from the iframe', async ({page}) => {
    await page.goto('/ru/components/uikit/button', {waitUntil: 'domcontentloaded'});
    const preview = page.getByTitle('Предпросмотр компонента button', {exact: true});
    const expand = page.getByRole('button', {name: 'Развернуть на весь экран', exact: true});
    const collapse = page.getByRole('button', {name: 'Выйти из полноэкранного режима'});
    const onlyIcon = page.getByRole('switch', {name: 'onlyIcon'});
    await expect(onlyIcon).toBeEnabled();
    await onlyIcon.press('Space');
    const settings = preview.contentFrame().getByRole('button', {name: 'Настройки'});
    await expect(settings).toBeVisible();
    for (const key of ['Enter', 'Space']) {
        await expand.press(key);
        await expect(collapse).toBeVisible();
        await settings.press('Escape');
        await expect(expand).toBeFocused();
    }
});

test('Checkbox size options match the documented sizes', async ({page}) => {
    await page.goto('/ru/components/uikit/checkbox', {waitUntil: 'domcontentloaded'});
    const sizes = page.getByRole('radiogroup', {name: 'size', exact: true});
    const row = page
        .locator('.markdown-body tr')
        .filter({has: page.getByText('size', {exact: true})})
        .first();
    await expect(row.locator('td').nth(2)).toHaveText('m l xl');
    await sizes.getByRole('radio', {name: 'xl', exact: true}).check();
    await expect(
        page.frameLocator('iframe[src*="/sandbox/uikit/checkbox"]').locator('.g-checkbox_size_xl'),
    ).toBeVisible();
});

test('wide pagination controls fit the mobile preview', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto('/ru/components/uikit/pagination', {waitUntil: 'domcontentloaded'});
    const compact = page.getByRole('switch', {name: 'compact', exact: true});
    await expect(compact).toBeEnabled();
    await compact.press('Space');
    const preview = page.frameLocator('iframe[src*="/sandbox/uikit/pagination"]');
    await expect(preview.getByRole('button', {name: 'First', exact: true})).toBeVisible();
    const bounds = await preview.locator('.g-pagination').evaluate((pagination) =>
        Array.from(pagination.querySelectorAll('button, input, [role="combobox"]')).every(
            (control) => {
                const rect = control.getBoundingClientRect();
                return rect.left >= 0 && rect.right <= window.innerWidth;
            },
        ),
    );
    expect(bounds).toBe(true);
});
