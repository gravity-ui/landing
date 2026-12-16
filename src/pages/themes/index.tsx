import {GetServerSideProps} from 'next';
import {useTranslation} from 'next-i18next';
import React from 'react';

import {isThemeSubmissionConfigured} from '../../api/themes/config';
import {Layout} from '../../components/Layout/Layout';
import {Themes} from '../../components/Themes/Themes';
import {getI18nProps} from '../../utils/i18next';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
    const result = {
        props: {
            submissionEnabled: isThemeSubmissionConfigured(),
            ...(await getI18nProps(ctx, ['themes'], ['en', 'ru'])),
        },
    };
    return result;
};

export const ThemesPage = ({submissionEnabled}: {submissionEnabled: boolean}) => {
    const {t} = useTranslation();

    return (
        <Layout
            title={t('themes:title')}
            meta={{
                description: t('themes:meta_description'),
                name: `Gravity UI – ${t('themes:title')}`,
                image: 'https://gravity-ui.com/index-social.png',
            }}
        >
            <Themes submissionEnabled={submissionEnabled} />
        </Layout>
    );
};

export default ThemesPage;
