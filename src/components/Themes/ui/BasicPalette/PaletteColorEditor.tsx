import {TrashBin} from '@gravity-ui/icons';
import {Button, Icon, Text, TextInput} from '@gravity-ui/uikit';
import {useTranslation} from 'next-i18next';
import React from 'react';

import {block} from '../../../../utils';
import {Palette} from '../../lib/types';

import './PaletteColorEditor.scss';

const b = block('theme-palette-color-editor');

interface PaletteColorEditorProps {
    paletteColorData: Palette[0];
    onUpdateTitle: (params: {oldTitle: string; newTitle: string}) => void;
    onDelete: (title: string) => void;
}

export const PaletteColorEditor: React.FC<PaletteColorEditorProps> = ({
    onDelete,
    onUpdateTitle,
    paletteColorData,
}) => {
    const {t} = useTranslation('themes');

    const {title, isCustom} = paletteColorData;

    const [localTitle, setLocalTitle] = React.useState(title);

    React.useEffect(() => {
        setLocalTitle(title);
    }, [title]);

    const handleDelete = React.useCallback(() => onDelete(title), [onDelete, title]);

    const handleBlur = () => {
        if (localTitle !== title) {
            onUpdateTitle({oldTitle: title, newTitle: localTitle});
            setLocalTitle(title);
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
            event.currentTarget.blur();
        }
    };

    if (!isCustom) {
        return (
            <div className={b('default-title')}>
                <Text variant="body-2">{title}</Text>
            </div>
        );
    }

    return (
        <div className={b()}>
            <TextInput
                controlProps={{
                    className: b('input'),
                }}
                size="l"
                view="normal"
                value={localTitle}
                onUpdate={setLocalTitle}
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
                startContent={
                    <Text variant="subheader-1" className={b('input-title')}>
                        {t('label_name')}:
                    </Text>
                }
            />
            <div className={b('header')}>
                <Text className={b('title')} variant="subheader-2">
                    {t('label_new-color')}
                </Text>
                <Button
                    size="l"
                    // Blurring the input would remount the row before the delete click.
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={handleDelete}
                >
                    <Icon data={TrashBin} size={16} />
                </Button>
            </div>
        </div>
    );
};
