import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

export default defineConfig(
	{
		ignores: ['.svelte-kit/', 'build/', 'node_modules/', 'package-lock.json', 'slides-md/']
	},
	js.configs.recommended,
	ts.configs.recommended,
	svelte.configs.recommended,
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node
			}
		},
		rules: {
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.js', '**/*.svelte.ts'],
		languageOptions: {
			parserOptions: {
				extraFileExtensions: ['.svelte'],
				parser: ts.parser
			}
		}
	},
	{
		rules: {
			'svelte/no-navigation-without-resolve': 'off',
			'svelte/no-at-html-tags': 'off',
			'svelte/prefer-svelte-reactivity': 'off',
			'svelte/require-each-key': 'off',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }
			]
		}
	},
	{
		files: ['src/**/*.{js,ts,svelte}'],
		ignores: ['src/**/*.test.*'],
		rules: {
			'no-restricted-globals': [
				'error',
				{
					name: 'localStorage',
					message: 'Use the namespaced facade from #lib/services/storage.js.'
				},
				{
					name: 'sessionStorage',
					message: 'Use the namespaced facade from #lib/services/storage.js.'
				}
			],
			'no-restricted-properties': [
				'error',
				{
					object: 'window',
					property: 'localStorage',
					message: 'Use the namespaced storage facade.'
				},
				{
					object: 'window',
					property: 'sessionStorage',
					message: 'Use the namespaced storage facade.'
				},
				{
					object: 'globalThis',
					property: 'localStorage',
					message: 'Use the namespaced storage facade.'
				},
				{
					object: 'globalThis',
					property: 'sessionStorage',
					message: 'Use the namespaced storage facade.'
				},
				{ object: 'self', property: 'localStorage', message: 'Use the namespaced storage facade.' },
				{
					object: 'self',
					property: 'sessionStorage',
					message: 'Use the namespaced storage facade.'
				}
			]
		}
	},
	{
		files: ['src/lib/services/storage.ts'],
		rules: {
			'no-restricted-globals': 'off',
			'no-restricted-properties': 'off'
		}
	}
);
