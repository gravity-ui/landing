import {BREAKPOINTS} from '@gravity-ui/page-constructor';
import {TextInput} from '@gravity-ui/uikit';
import React from 'react';
import {useWindowBreakpoint} from 'src/hooks/useWindowBreakpoint';

import {block} from '../../../utils';
import {SectionBlock} from '../SectionBlock/SectionBlock';
import {Section} from '../types';

import './Navigation.scss';

const b = block('navigation-layout-navigation');

function normalizeSearch(value: string) {
    return value
        .toLowerCase()
        .replace(/[\s._-]+/g, '')
        .replace(/ё/g, 'е');
}

export type NavigationProps = {
    sections: Section[];
    sectionId: string;
    subSectionId?: string;
    searchAutoFocus?: boolean;
    searchPlaceholder?: string;
    emptySearchPlaceholder?: string;
    onClickOnLink: () => void;
};

export const Navigation = React.memo<NavigationProps>(
    ({
        sections,
        sectionId,
        subSectionId,
        searchAutoFocus,
        searchPlaceholder,
        emptySearchPlaceholder,
        onClickOnLink,
    }) => {
        const [filterString, setFilterString] = React.useState('');

        const [openState, setOpenState] = React.useState<Record<string, boolean>>({});

        const windowBreakpoint = useWindowBreakpoint();
        const isMobile = windowBreakpoint < BREAKPOINTS.lg;

        const filteredSections = React.useMemo(() => {
            const query = normalizeSearch(filterString);
            if (!query) return sections;

            const matches = (value: string) => normalizeSearch(value).includes(query);
            return sections.flatMap((section) => {
                if (matches(section.title)) return [section];
                const subSections = section.subSections?.filter(
                    (item) =>
                        matches(item.title) ||
                        matches(item.id) ||
                        item.searchAliases?.some(matches),
                );
                return subSections?.length ? [{...section, subSections}] : [];
            });
        }, [filterString, sections]);

        const filterStringUpdateHandle = (value: string) => {
            setFilterString(value);
            if (value) {
                setOpenState({});
            }
        };

        return (
            <div className={b()}>
                <div className={b('search-input')}>
                    <TextInput
                        value={filterString}
                        onUpdate={filterStringUpdateHandle}
                        size={isMobile ? 'xl' : 'l'}
                        autoFocus={searchAutoFocus}
                        placeholder={searchPlaceholder}
                        hasClear
                    />
                </div>
                <div className={b('items')}>
                    {filteredSections.length > 0 ? (
                        filteredSections.map((section) => {
                            return (
                                <SectionBlock
                                    key={section.id}
                                    data={section}
                                    isOpen={openState[section.id] ?? true}
                                    setIsOpen={(val) => {
                                        setOpenState({...openState, [section.id]: val});
                                    }}
                                    curSectionId={sectionId}
                                    curSubSectionId={subSectionId}
                                    onClickOnLink={onClickOnLink}
                                />
                            );
                        })
                    ) : (
                        <div className={b('empty')}>{emptySearchPlaceholder}</div>
                    )}
                </div>
            </div>
        );
    },
);

Navigation.displayName = 'Navigation';
