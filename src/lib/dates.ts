import type { Locale } from '../config/locales';

export function formatDate(date: Date, locale: Locale) {
	return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
		year: 'numeric', month: 'short', day: 'numeric',
	}).format(date);
}
