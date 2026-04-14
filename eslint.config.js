import js from '@eslint/js';

export default [
  js.configs.recommended,
  {
    // Lint only JavaScript files — HTML/Nunjucks templates are excluded
    files: ['**/*.js'],
    ignores: ['node_modules/**', '_site/**'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        // Browser globals available in inline scripts and the SDK
        window: 'readonly',
        document: 'readonly',
        console: 'readonly',
        PLW: 'readonly',
      },
    },
    rules: {
      'no-unused-vars': 'warn',
      'no-console': 'off',
    },
  },
];
