export type JourneyStepKind = 'profile' | 'driver' | 'pickup' | 'arrived' | 'pay'

export interface JourneyStep {
  kind:          JourneyStepKind
  label:         string
  time:          string
  heading:       string
  body:          string
  phoneTitle:    string
  phoneLabel:    string
  phoneSubtitle: string
  phoneRows:     string[]
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    kind:          'profile',
    label:         'Join',
    time:          'Before term',
    heading:       'Create a profile and add your child',
    body:          "Add your child\u2019s school and pickup point. It takes about two minutes.",
    phoneTitle:    'Add Amani',
    phoneLabel:    'Create profile',
    phoneSubtitle: 'Boda boda or school van',
    phoneRows:     ['Amani, age 8', 'School: [Your school]', 'Pickup: Nyali Estate gate'],
  },
  {
    kind:          'driver',
    label:         'Driver',
    time:          'Verified match',
    heading:       'Meet your verified driver or rider',
    body:          'See every check a driver or boda rider passed and save the ones you trust as preferred.',
    phoneTitle:    'Juma M.',
    phoneLabel:    'Meet your rider / driver',
    phoneSubtitle: 'Preferred driver · 4 of 4 checks',
    phoneRows:     [
      'Identity (Smile ID) \u2713',
      'Licence & insurance \u2713',
      'Good conduct \u2713',
      'Bike or vehicle check \u2713',
    ],
  },
  {
    kind:          'pickup',
    label:         'Pickup',
    time:          '6:52 AM',
    heading:       'You know the moment they\u2019re picked up',
    body:          'A notification arrives as your child sets off, so the morning rush stops being a guessing game.',
    phoneTitle:    'Picked up, 6:52 AM',
    phoneLabel:    'Live trip update',
    phoneSubtitle: 'Nyali Estate gate \u2192 [Your school]',
    phoneRows:     ['Nyali Estate gate', 'On the way, arriving about 7:20 AM'],
  },
  {
    kind:          'arrived',
    label:         'School',
    time:          '7:18 AM',
    heading:       'Arrived safely, confirmed',
    body:          'A drop-off alert shows the time your child reached the school gate.',
    phoneTitle:    'Dropped off, 7:18 AM',
    phoneLabel:    'Arrived safely',
    phoneSubtitle: 'Reached [Your school] gate',
    phoneRows:     ['Trip complete \u2713', 'Rate Juma\u2019s ride'],
  },
  {
    kind:          'pay',
    label:         'Pay',
    time:          'Every Friday',
    heading:       'Pay with M-Pesa',
    body:          'Settle the week in one payment. Drivers and riders are paid on a weekly cycle.',
    phoneTitle:    'KES [AMOUNT]',
    phoneLabel:    'This week\u2019s rides',
    phoneSubtitle: 'Mon to Fri \u00b7 10 trips',
    phoneRows:     ['Mon to Fri \u00b7 10 trips', 'Pay securely with M-Pesa'],
  },
]
