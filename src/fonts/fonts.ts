import localFont from 'next/font/local'

export const alef = localFont({
  src: [
    {
      path: './Alef/Alef-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './Alef/Alef-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-alef'
})

export const leagueSpartan = localFont({
  src: [
    {
      path: './League_Spartan/LeagueSpartan-Thin.ttf',
      weight: '100',
      style: 'normal',
    },
    {
      path: './League_Spartan/LeagueSpartan-ExtraLight.ttf',
      weight: '200',
      style: 'normal',
    },
    {
      path: './League_Spartan/LeagueSpartan-Light.ttf',
      weight: '300',
      style: 'normal',
    },
    {
      path: './League_Spartan/LeagueSpartan-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './League_Spartan/LeagueSpartan-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: './League_Spartan/LeagueSpartan-SemiBold.ttf',
      weight: '600',
      style: 'normal',
    },
    {
      path: './League_Spartan/LeagueSpartan-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: './League_Spartan/LeagueSpartan-ExtraBold.ttf',
      weight: '800',
      style: 'normal',
    },
    {
      path: './League_Spartan/LeagueSpartan-Black.ttf',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-league-spartan'
})