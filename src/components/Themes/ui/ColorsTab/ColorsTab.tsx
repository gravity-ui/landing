import {Flex} from '@gravity-ui/uikit';

import {block} from '../../../../utils';
import {useThemeCreator} from '../../hooks';
import {BrandColors} from '../BrandColors/BrandColors';
import {ComponentPreview} from '../ComponentPreview/ComponentPreview';
import {ExportThemeSection} from '../ExportThemeSection/ExportThemeSection';

import {AdvancedSettings} from './AdvancedSettings/AdvancedSettings';
import {BasicSettings} from './BasicSettings/BasicSettings';
import './ColorsTab.scss';

const b = block('colors-tab');

export const ColorsTab = () => {
    const {colorsSettingsType} = useThemeCreator();

    return (
        <Flex direction="column" className={b()}>
            <BrandColors />
            {colorsSettingsType === 'basic' && <BasicSettings />}
            {colorsSettingsType === 'advanced' && <AdvancedSettings />}
            <ComponentPreview />
            <ExportThemeSection />
        </Flex>
    );
};
