import localFont from 'next/font/local';

export const tamilFont = localFont({
  src: [
    {
      path: '../fonts/NotoSansTamil-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/NotoSansTamil-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/NotoSansTamil-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../fonts/NotoSansTamil-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-tamil',
  display: 'swap',
});

export const interFont = localFont({
  src: [
    {
      path: '../fonts/Inter-Variable.woff2',
      weight: '400 700',
      style: 'normal',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
});
