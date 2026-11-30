// Paper palette: the accent shades used across Talks are remapped to muted
// inks, so `text-blue-600` and friends read like printed ink instead of
// screen neons. Slidev deep-merges this theme with its default config.
export default {
  theme: {
    colors: {
      blue: { 500: '#3d6b96', 600: '#2e5a87' },
      sky: { 600: '#3a7286' },
      teal: { 600: '#3c7a70' },
      lime: { 600: '#5a7634' },
      amber: { 500: '#bb8a34', 600: '#a2701d' },
      orange: { 600: '#b0602c' },
      rose: { 600: '#b2442f' },
      red: { 700: '#953325' },
      purple: { 600: '#6a4d82' },
    },
  },
}
