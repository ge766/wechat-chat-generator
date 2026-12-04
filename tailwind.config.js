/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wechat: {
          green: '#07C160',
          bubble: '#95EC69',
          bubbleDark: '#3EB575',
          bg: '#EDEDED',
          bgDark: '#111111',
          redpacket: '#FA9D3B',
          redpacketOpened: '#FCE1C3',
        },
      },
      fontFamily: {
        wechat: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
