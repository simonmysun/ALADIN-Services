import { describe, expect, it } from 'vitest';
import * as path from 'path';
import { resolveOutputPath } from '../../src/cli/index';

describe('resolveOutputPath', () => {
	it('resolves the short flag', () => {
		expect(resolveOutputPath(['query:execute', '-o', 'out/result.json'])).toBe(
			path.resolve('out/result.json'),
		);
	});

	it('resolves the long flag', () => {
		expect(
			resolveOutputPath(['query:execute', '--output', 'out/result.json']),
		).toBe(path.resolve('out/result.json'));
	});

	it('returns undefined when neither flag is present', () => {
		expect(resolveOutputPath(['query:execute'])).toBeUndefined();
	});

	it('throws when the flag has no value', () => {
		expect(() => resolveOutputPath(['query:execute', '-o'])).toThrow(
			'-o/--output requires a path argument.',
		);
		expect(() => resolveOutputPath(['query:execute', '--output', '-f'])).toThrow(
			'-o/--output requires a path argument.',
		);
	});
});
