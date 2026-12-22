import {File, Folder, Star} from '@gravity-ui/icons';
import {Icon, Tab, TabList, TabListProps, TabProvider} from '@gravity-ui/uikit-v8';
import {useRouter} from 'next/router';
import React from 'react';

type TabsComponentProps = {
    size?: TabListProps['size'];
    disabled?: boolean;
    counter?: boolean;
    label?: boolean;
    icon?: boolean;
};

export const TabsComponent = ({size, disabled, counter, label, icon}: TabsComponentProps) => {
    const ru = useRouter().query.lang === 'ru';
    const [activeTab, setActiveTab] = React.useState('first');
    const items = [
        {id: 'first', title: ru ? 'Файлы' : 'Files', icon: File, count: 13},
        {id: 'second', title: ru ? 'Папки' : 'Folders', icon: Folder, count: 3},
        {id: 'third', title: ru ? 'Избранное' : 'Favorites', icon: Star, count: 5},
    ];

    return (
        <TabProvider value={activeTab} onUpdate={setActiveTab}>
            <TabList size={size}>
                {items.map((item) => (
                    <Tab
                        key={item.id}
                        value={item.id}
                        disabled={disabled}
                        counter={counter ? item.count : undefined}
                        label={
                            label && item.id === 'first'
                                ? {content: ru ? 'Новое' : 'New'}
                                : undefined
                        }
                        icon={icon ? <Icon data={item.icon} size={16} /> : undefined}
                    >
                        {item.title}
                    </Tab>
                ))}
            </TabList>
        </TabProvider>
    );
};
