export type Lang = 'en' | 'sw'

export interface AudienceTab {
  heading: string
  items:   string[]
}

export interface I18nData {
  tabs:   string[]
  panels: AudienceTab[]
}

export const I18N: Record<Lang, I18nData> = {
  en: {
    tabs: ['Parents', 'Drivers', 'Schools'],
    panels: [
      {
        heading: 'For parents',
        items: [
          'Book in minutes and set up recurring school runs once',
          "See each driver's verification before you book",
          'Get pickup and drop-off alerts on your phone',
        ],
      },
      {
        heading: 'For drivers',
        items: [
          'Get steady, recurring routes',
          'Complete verification once',
          'Track your bookings and earnings',
        ],
      },
      {
        heading: 'For schools',
        items: [
          'Partner with verified drivers',
          'Know who serves your students',
          'Work with fleet operators and vehicle owners',
        ],
      },
    ],
  },
  sw: {
    tabs: ['Wazazi', 'Madereva', 'Shule'],
    panels: [
      {
        heading: 'Kwa wazazi',
        items: [
          'Weka nafasi kwa dakika chache na upange safari za kila siku',
          'Ona uhakiki wa kila dereva kabla ya kuweka nafasi',
          'Pata arifa za kupanda na kushuka kwenye simu yako',
        ],
      },
      {
        heading: 'Kwa madereva',
        items: [
          'Pata njia za kila siku zinazorudiwa',
          'Kamilisha uhakiki mara moja',
          'Fuatilia kazi na mapato yako',
        ],
      },
      {
        heading: 'Kwa shule',
        items: [
          'Shirikiana na madereva waliohakikiwa',
          'Jua nani anahudumia wanafunzi wako',
          'Fanya kazi na wamiliki wa magari',
        ],
      },
    ],
  },
}
