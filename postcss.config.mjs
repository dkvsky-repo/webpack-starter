import tailwindPostcss from '@tailwindcss/postcss';
import autoprefixer from 'autoprefixer';
import postcssPresetEnv from 'postcss-preset-env';

export default {
  plugins: [
    tailwindPostcss(),
    autoprefixer,
    postcssPresetEnv({
      browsers: 'last 2 versions'
    }),
  ],
};
