import type {GravityTheme} from '@gravity-ui/uikit-themer';
import Head from 'next/head';
import React from 'react';

import {useOnLeavePageConfirmation} from '../../../hooks/useOnLeavePageConfirmation';
import {BrandPreset} from '../lib/constants';
import {ThemeCreatorContext, ThemeCreatorMethodsContext} from '../lib/themeCreatorContext';
import type {ThemeCreatorMethodsContextType} from '../lib/themeCreatorContext';
import {clearSubmitReturn, submitReturnCleanupPath} from '../lib/themeCreatorPersistence';
import type {
    AddColorToThemeParams,
    AddFontFamilyTypeParams,
    ChangeIllustrationColorInThemeParams,
    ChangeRadiusPresetInThemeParams,
    ChangeUtilityColorInThemeParams,
    RenameColorInThemeParams,
    UpdateAdvancedTypographySettingsParams,
    UpdateColorInThemeParams,
    UpdateCustomRadiusPresetInThemeParams,
    UpdateFontFamilyParams,
    UpdateFontFamilyTypeTitleParams,
} from '../lib/themeCreatorUtils';
import {
    addColorToTheme,
    addFontFamilyTypeInTheme,
    applyBrandPresetToTheme,
    changeIllustrationColorInTheme,
    changeRadiusPresetInTheme,
    changeUtilityColorInTheme,
    initThemeCreator,
    removeColorFromTheme,
    removeFontFamilyTypeFromTheme,
    renameColorInTheme,
    updateAdvancedTypographyInTheme,
    updateAdvancedTypographySettingsInTheme,
    updateColorInTheme,
    updateCustomRadiusPresetInTheme,
    updateFontFamilyInTheme,
    updateFontFamilyTypeTitleInTheme,
} from '../lib/themeCreatorUtils';
import type {AdvancedColorType, ColorsSettingsType, ThemeCreatorState} from '../lib/types';

const isSubmitReturnCleanup = (url: string) =>
    url === submitReturnCleanupPath(window.location.href);

type ThemeCreatorAction =
    | {
          type: 'addColor';
          payload?: AddColorToThemeParams;
      }
    | {
          type: 'updateColor';
          payload: UpdateColorInThemeParams;
      }
    | {
          type: 'removeColor';
          payload: string;
      }
    | {
          type: 'renameColor';
          payload: RenameColorInThemeParams;
      }
    | {
          type: 'changeUtilityColor';
          payload: ChangeUtilityColorInThemeParams;
      }
    | {
          type: 'changeIllustrationColor';
          payload: ChangeIllustrationColorInThemeParams;
      }
    | {
          type: 'applyBrandPreset';
          payload: BrandPreset;
      }
    | {
          type: 'changeRadiusPreset';
          payload: ChangeRadiusPresetInThemeParams;
      }
    | {
          type: 'updateCustomRadiusPreset';
          payload: UpdateCustomRadiusPresetInThemeParams;
      }
    | {
          type: 'updateFontFamily';
          payload: UpdateFontFamilyParams;
      }
    | {
          type: 'addFontFamilyType';
          payload: AddFontFamilyTypeParams;
      }
    | {
          type: 'removeFontFamilyType';
          payload: {fontType: string};
      }
    | {
          type: 'updateFontFamilyTypeTitle';
          payload: UpdateFontFamilyTypeTitleParams;
      }
    | {
          type: 'updateAdvancedTypographySettings';
          payload: UpdateAdvancedTypographySettingsParams;
      }
    | {
          type: 'updateAdvancedTypography';
      }
    | {
          type: 'reinitialize';
          payload: GravityTheme;
      }
    | {
          type: 'restore';
          payload: ThemeCreatorState;
      }
    | {
          type: 'openMainSettings';
      }
    | {
          type: 'setAdvancedMode';
          payload: boolean;
      }
    | {
          type: 'setAdvancedColorType';
          payload: AdvancedColorType;
      }
    | {
          type: 'setColorsSettingsType';
          payload: ColorsSettingsType;
      };

const applyUiAction = (
    newState: ThemeCreatorState,
    action: ThemeCreatorAction,
): ThemeCreatorState | null => {
    switch (action.type) {
        case 'openMainSettings':
            return {...newState, showMainSettings: true};
        case 'setAdvancedMode':
            return {...newState, advancedModeEnabled: action.payload};
        case 'setAdvancedColorType':
            return {...newState, advancedColorType: action.payload};
        case 'setColorsSettingsType':
            return {...newState, colorsSettingsType: action.payload};
        case 'reinitialize':
            return initThemeCreator(action.payload);
        case 'restore':
            return action.payload;
        default:
            return null;
    }
};

const themeCreatorReducer = (
    prevState: ThemeCreatorState,
    action: ThemeCreatorAction,
): ThemeCreatorState => {
    const newState = {
        ...prevState,
        changesExist: true,
    };

    const uiState = applyUiAction(newState, action);
    if (uiState) {
        return uiState;
    }

    switch (action.type) {
        case 'addColor':
            return addColorToTheme(newState, action.payload);
        case 'removeColor':
            return removeColorFromTheme(newState, action.payload);
        case 'renameColor':
            return renameColorInTheme(newState, action.payload);
        case 'updateColor':
            return updateColorInTheme(newState, action.payload);
        case 'changeUtilityColor':
            return changeUtilityColorInTheme(newState, action.payload);
        case 'changeIllustrationColor':
            return changeIllustrationColorInTheme(newState, action.payload);
        case 'applyBrandPreset':
            // Applying a preset loads a baseline, it isn't a manual edit — keep
            // it "clean" (like importTheme/reinitialize) so switching between
            // presets doesn't trigger the unsaved-changes confirmation.
            return {...applyBrandPresetToTheme(newState, action.payload), changesExist: false};
        case 'changeRadiusPreset':
            return changeRadiusPresetInTheme(newState, action.payload);
        case 'updateCustomRadiusPreset':
            return updateCustomRadiusPresetInTheme(newState, action.payload);
        case 'addFontFamilyType':
            return addFontFamilyTypeInTheme(newState, action.payload);
        case 'removeFontFamilyType':
            return removeFontFamilyTypeFromTheme(newState, action.payload);
        case 'updateFontFamilyTypeTitle':
            return updateFontFamilyTypeTitleInTheme(newState, action.payload);
        case 'updateFontFamily':
            return updateFontFamilyInTheme(newState, action.payload);
        case 'updateAdvancedTypographySettings':
            return updateAdvancedTypographySettingsInTheme(newState, action.payload);
        case 'updateAdvancedTypography':
            return updateAdvancedTypographyInTheme(newState);
        default:
            return prevState;
    }
};

interface ThemeCreatorProps extends React.PropsWithChildren {
    initialTheme: GravityTheme;
}

export const ThemeCreatorContextProvider: React.FC<ThemeCreatorProps> = ({
    initialTheme,
    children,
}) => {
    const prevInitialTheme = React.useRef(initialTheme);

    const [themeCreator, dispatchThemeCreator] = React.useReducer(
        themeCreatorReducer,
        undefined,
        () => initThemeCreator(initialTheme),
    );

    React.useEffect(() => {
        if (prevInitialTheme.current !== initialTheme) {
            prevInitialTheme.current = initialTheme;
            clearSubmitReturn();
            dispatchThemeCreator({
                type: 'reinitialize',
                payload: initialTheme,
            });
        }
    }, [initialTheme]);

    const addColor = React.useCallback<ThemeCreatorMethodsContextType['addColor']>((payload) => {
        dispatchThemeCreator({
            type: 'addColor',
            payload,
        });
    }, []);

    const renameColor = React.useCallback<ThemeCreatorMethodsContextType['renameColor']>(
        (payload) => {
            dispatchThemeCreator({
                type: 'renameColor',
                payload,
            });
        },
        [],
    );

    const removeColor = React.useCallback<ThemeCreatorMethodsContextType['removeColor']>(
        (payload) => {
            dispatchThemeCreator({
                type: 'removeColor',
                payload,
            });
        },
        [],
    );

    const updateColor = React.useCallback<ThemeCreatorMethodsContextType['updateColor']>(
        (payload) => {
            dispatchThemeCreator({
                type: 'updateColor',
                payload,
            });
        },
        [],
    );

    const changeUtilityColor = React.useCallback<
        ThemeCreatorMethodsContextType['changeUtilityColor']
    >((payload) => {
        dispatchThemeCreator({
            type: 'changeUtilityColor',
            payload,
        });
    }, []);

    const changeIllustrationColor = React.useCallback<
        ThemeCreatorMethodsContextType['changeIllustrationColor']
    >((payload) => {
        dispatchThemeCreator({
            type: 'changeIllustrationColor',
            payload,
        });
    }, []);

    const applyBrandPreset = React.useCallback<ThemeCreatorMethodsContextType['applyBrandPreset']>(
        (payload) => {
            clearSubmitReturn();
            dispatchThemeCreator({
                type: 'applyBrandPreset',
                payload,
            });
        },
        [],
    );

    const changeRadiusPreset = React.useCallback<
        ThemeCreatorMethodsContextType['changeRadiusPreset']
    >((payload) => {
        dispatchThemeCreator({
            type: 'changeRadiusPreset',
            payload,
        });
    }, []);

    const updateCustomRadiusPreset = React.useCallback<
        ThemeCreatorMethodsContextType['updateCustomRadiusPreset']
    >((payload) => {
        dispatchThemeCreator({
            type: 'updateCustomRadiusPreset',
            payload,
        });
    }, []);

    const updateFontFamily = React.useCallback<ThemeCreatorMethodsContextType['updateFontFamily']>(
        (payload) => {
            dispatchThemeCreator({
                type: 'updateFontFamily',
                payload,
            });
        },
        [],
    );

    const addFontFamilyType = React.useCallback<
        ThemeCreatorMethodsContextType['addFontFamilyType']
    >((payload) => {
        dispatchThemeCreator({
            type: 'addFontFamilyType',
            payload,
        });
    }, []);

    const updateFontFamilyTypeTitle = React.useCallback<
        ThemeCreatorMethodsContextType['updateFontFamilyTypeTitle']
    >((payload) => {
        dispatchThemeCreator({
            type: 'updateFontFamilyTypeTitle',
            payload,
        });
    }, []);

    const removeFontFamilyType = React.useCallback<
        ThemeCreatorMethodsContextType['removeFontFamilyType']
    >((payload) => {
        dispatchThemeCreator({
            type: 'removeFontFamilyType',
            payload,
        });
    }, []);

    const updateAdvancedTypographySettings = React.useCallback<
        ThemeCreatorMethodsContextType['updateAdvancedTypographySettings']
    >((payload) => {
        dispatchThemeCreator({
            type: 'updateAdvancedTypographySettings',
            payload,
        });
    }, []);

    const updateAdvancedTypography = React.useCallback<
        ThemeCreatorMethodsContextType['updateAdvancedTypography']
    >(() => {
        dispatchThemeCreator({
            type: 'updateAdvancedTypography',
        });
    }, []);

    const openMainSettings = React.useCallback(() => {
        dispatchThemeCreator({
            type: 'openMainSettings',
        });
    }, []);

    const setAdvancedMode = React.useCallback((enabled: boolean) => {
        dispatchThemeCreator({
            type: 'setAdvancedMode',
            payload: enabled,
        });
    }, []);

    const setAdvancedColorType = React.useCallback((type: AdvancedColorType) => {
        dispatchThemeCreator({
            type: 'setAdvancedColorType',
            payload: type,
        });
    }, []);

    const importTheme = React.useCallback((gravityTheme: GravityTheme) => {
        clearSubmitReturn();
        dispatchThemeCreator({
            type: 'reinitialize',
            payload: gravityTheme,
        });
    }, []);

    const restoreState = React.useCallback((state: ThemeCreatorState) => {
        dispatchThemeCreator({
            type: 'restore',
            payload: state,
        });
    }, []);

    const setColorsSettingsType = React.useCallback<
        ThemeCreatorMethodsContextType['setColorsSettingsType']
    >((payload) => {
        dispatchThemeCreator({
            type: 'setColorsSettingsType',
            payload,
        });
    }, []);

    const methods = React.useMemo(
        () => ({
            addColor,
            renameColor,
            removeColor,
            updateColor,
            changeUtilityColor,
            changeIllustrationColor,
            applyBrandPreset,
            changeRadiusPreset,
            updateCustomRadiusPreset,
            addFontFamilyType,
            removeFontFamilyType,
            updateAdvancedTypographySettings,
            updateFontFamilyTypeTitle,
            updateAdvancedTypography,
            updateFontFamily,
            openMainSettings,
            setAdvancedMode,
            setAdvancedColorType,
            importTheme,
            restoreState,
            setColorsSettingsType,
        }),
        [
            addColor,
            renameColor,
            removeColor,
            updateColor,
            changeUtilityColor,
            applyBrandPreset,
            changeRadiusPreset,
            updateCustomRadiusPreset,
            addFontFamilyType,
            removeFontFamilyType,
            updateAdvancedTypographySettings,
            updateAdvancedTypography,
            updateFontFamily,
            updateFontFamilyTypeTitle,
            openMainSettings,
            setAdvancedMode,
            setAdvancedColorType,
            importTheme,
            restoreState,
            setColorsSettingsType,
        ],
    );

    useOnLeavePageConfirmation(themeCreator.changesExist, isSubmitReturnCleanup);

    return (
        <ThemeCreatorContext.Provider value={themeCreator}>
            <Head>
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;1,100;1,200;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@100..900&family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700;1,900&family=Roboto+Mono:ital,wght@0,100..700;1,100..700&family=Titillium+Web:ital,wght@0,200;0,300;0,400;0,600;0,700;0,900;1,200;1,300;1,400;1,600;1,700&family=Ubuntu+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap"
                />
            </Head>

            <ThemeCreatorMethodsContext.Provider value={methods}>
                {children}
            </ThemeCreatorMethodsContext.Provider>
        </ThemeCreatorContext.Provider>
    );
};
