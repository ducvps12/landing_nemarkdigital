import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';
import vi from '../messages/vi.json';
import en from '../messages/en.json';

const messagesMap: Record<string, any> = {
    vi,
    en,
};

export default getRequestConfig(async ({ requestLocale }) => {
    let locale = await requestLocale;

    // Validate that the incoming locale is valid
    if (!locale || !routing.locales.includes(locale as any)) {
        locale = routing.defaultLocale;
    }

    return {
        locale,
        messages: messagesMap[locale] || messagesMap[routing.defaultLocale] || vi,
    };
});
