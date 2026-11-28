import { describe, expect, it } from 'vitest';
import { formatDate } from '../src/lib/dates';

describe('formatDate', () => {
	it('formats a Chinese date', () => expect(formatDate(new Date('2026-09-09T00:00:00Z'), 'zh')).toContain('2026'));
});
