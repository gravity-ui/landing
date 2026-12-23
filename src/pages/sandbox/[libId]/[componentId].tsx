import {GetServerSideProps} from 'next';
import {serverSideTranslations} from 'next-i18next/serverSideTranslations';

import i18nextConfig from '../../../../next-i18next.config';
import {SandboxComponent} from '../../../components/SandboxComponent';
import type {ComponentProps} from '../../../components/SandboxComponent/SandboxComponent';

export const getServerSideProps: GetServerSideProps = async (context) => {
    const componentId = context.params?.componentId;
    const libId = context.params?.libId;
    const {lang} = context.query;
    const {locales, defaultLocale} = i18nextConfig.i18n;
    const locale = typeof lang === 'string' && locales.includes(lang) ? lang : defaultLocale;

    return {
        props: {
            ...(await serverSideTranslations(locale, ['component'])),
            componentId,
            libId,
        },
    };
};

export const SandboxPage = ({componentId, libId}: ComponentProps) => {
    return <SandboxComponent libId={libId} componentId={componentId} />;
};

export default SandboxPage;
