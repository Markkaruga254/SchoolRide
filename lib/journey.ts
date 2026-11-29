export interface JourneyStep {
  label:      string
  heading:    string
  body:       string
  phoneTitle: string
  phoneLabel: string
  phoneRows:  string[]
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    label:      'Join',
    heading:    'Create a profile and add your child',
    body:       "Add your child\u2019s school and pickup point. It takes about two minutes.",
    phoneTitle: 'Add Amani',
    phoneLabel: 'Create profile',
    phoneRows:  ['Amani, age 8', 'School: [Your school]', 'Pickup: Nyali Estate gate'],
  },
  {
    label:      'Driver',
    heading:    'Meet your verified driver',
    body:       'See every check a driver passed and save the ones you trust as preferred drivers.',
    phoneTitle: 'Juma M.',
    phoneLabel: 'Meet your driver',
    phoneRows:  [
      'Identity (Smile ID) \u2713',
      'Licence and insurance \u2713',
      'Good conduct \u2713',
      'Vehicle inspection \u2713',
    ],
  },
  {
    label:      'Pickup',
    heading:    'You know the moment they\u2019re picked up',
    body:       'A notification arrives as your child boards, so the morning rush stops being a guessing game.',
    phoneTitle: 'Picked up, 6:52 AM',
    phoneLabel: 'Pickup confirmed',
    phoneRows:  ['Nyali Estate gate', 'On the way, arriving about 7:20 AM'],
  },
  {
    label:      'School',
    heading:    'Arrived safely, confirmed',
    body:       'A drop-off alert shows the time your child reached the school gate.',
    phoneTitle: 'Dropped off, 7:18 AM',
    phoneLabel: 'Arrived safely',
    phoneRows:  ['Trip complete \u2713', 'Rate Juma\u2019s ride'],
  },
  {
    label:      'Pay',
    heading:    'Pay with M-Pesa',
    body:       'Settle the week in one payment. Drivers are paid on a weekly cycle.',
    phoneTitle: 'KES [AMOUNT]',
    phoneLabel: 'This week\u2019s rides',
    phoneRows:  ['Mon to Fri \u00b7 10 trips', 'Pay securely with M-Pesa'],
  },
]
