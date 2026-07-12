import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
    {
        ignores: ['out/**', 'dist/**', 'node_modules/**', '**/*.d.ts', '__tests__/**', 'src/test-servers.ts'],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        files: ['src/**/*.ts'],
        languageOptions: {
            ecmaVersion: 2020,
            sourceType: 'module',
        },
        rules: {
            // The codebase leans on dynamic config shapes; tighten incrementally rather than block CI.
            '@typescript-eslint/no-explicit-any': 'off',
            // Lazy `require()` of node built-ins is idiomatic in this CommonJS extension.
            '@typescript-eslint/no-require-imports': 'off',
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none' }],
            'no-empty': ['warn', { allowEmptyCatch: true }],
            'no-useless-catch': 'warn',
            'no-case-declarations': 'warn',
            'prefer-const': 'warn',
        },
    },
);
