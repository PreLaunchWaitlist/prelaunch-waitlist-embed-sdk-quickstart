export default function (eleventyConfig) {
  // Pass static assets through unchanged
  eleventyConfig.addPassthroughCopy('src/assets');

  return {
    dir: {
      input: 'src',
      output: '_site',
    },
  };
}
