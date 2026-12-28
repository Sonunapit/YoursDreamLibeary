import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
export default [js.configs.recommended, react.configs.flat.recommended, react.configs.flat['jsx-runtime'],
  { files: ['src/**/*.{js,jsx}'], languageOptions: { globals: globals.browser }, settings: { react: { version: '19' } }, rules: { 'react/prop-types': 'off' } }];
