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
          'Book in minutes and set up recurring school runs on boda bodas, vans or school cars',
          "See each driver or rider's verification before you book",
          'Get pickup and drop-off alerts on your phone',
        ],
      },
      {
        heading: 'For drivers & boda riders',
        items: [
          'Get steady, recurring school routes',
          'Complete verification once',
          'Track your bookings and earnings',
        ],
      },
      {
        heading: 'For schools',
        items: [
          'Partner with verified drivers and boda riders',
          'Know who serves your students',
          'Work with riders, fleet operators and vehicle owners',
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
          'Weka nafasi kwa dakika chache na upange safari za kila siku kwa bodaboda au magari ya shule',
          'Ona uhakiki wa kila dereva au mwendeshaji kabla ya kuweka nafasi',
          'Pata arifa za kupanda na kushuka kwenye simu yako',
        ],
      },
      {
        heading: 'Kwa madereva na waendeshaji',
        items: [
          'Pata njia za kila siku zinazorudiwa',
          'Kamilisha uhakiki mara moja',
          'Fuatilia kazi na mapato yako',
        ],
      },
      {
        heading: 'Kwa shule',
        items: [
          'Shirikiana na madereva na waendeshaji waliohakikiwa',
          'Jua nani anahudumia wanafunzi wako',
          'Fanya kazi na waendeshaji na wamiliki wa magari',
        ],
      },
    ],
  },
}
