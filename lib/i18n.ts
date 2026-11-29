export type Lang = 'en' | 'sw'
export type WaitlistRole = 'parent' | 'driver' | 'school'

export interface ProblemCardCopy {
  kicker: string
  worry: string
  answer: string
  accent: 'yel' | 'teal'
}

export interface JourneyCopy {
  kicker: string
  headingBefore: string
  headingEmphasis: string
  headingAfter: string
  subtitle: string
  jumpAria: string
  goToStep: string
}

export interface SafetyStatCopy {
  target: number
  suffix?: string
  label: string
}

export interface AudienceTabPanel {
  role: WaitlistRole
  heading: string
  summary: string
  items: string[]
  ctaLabel: string
}

export interface FaqItemCopy {
  q: string
  a: string
  open?: boolean
}

export interface SiteCopy {
  header: {
    skipToContent: string
    navAria: string
    brandAria: string
    nav: Array<{ href: string; label: string }>
    cta: string
    menuOpen: string
    menuClose: string
    langToggleAria: string
  }
  hero: {
    badge: string
    titleBefore: string
    titleEmphasis: string
    subtitle: string
    phoneLabel: string
    phonePlaceholder: string
    cta: string
    offer: string
    driverLink: string
    scrollAria: string
    scrollLabel: string
    trustCards: [
      { title: string; body: string },
      { title: string; body: string },
    ]
  }
  strip: {
    items: string[]
  }
  problem: {
    kicker: string
    headingBefore: string
    headingEmphasis: string
    headingAfter: string
    subtitle: string
    answerPrefix: string
    cards: ProblemCardCopy[]
  }
  safety: {
    kicker: string
    headingBefore: string
    headingEmphasis: string
    headingAfter: string
    subtitle: string
    pilotNotice: string
    facts: string[]
    pipelineOverline: string
    pipelineHeading: string
    pipelineSubtitle: string
    pipelineAria: string
    stages: string[]
  }
  audience: {
    kicker: string
    heading: string
    subtitle: string
    tablistAria: string
    langToggleAria: string
    tabs: string[]
    panels: AudienceTabPanel[]
  }
  faq: {
    kicker: string
    heading: string
    subtitle: string
    ctaPrompt: string
    ctaLabel: string
    items: FaqItemCopy[]
  }
  waitlist: {
    kicker: string
    headingBefore: string
    headingEmphasis: string
    headingAfter: string
    subtitle: string
    offerNote: string
    minimisationNote: string
    phoneLabel: string
    phonePlaceholder: string
    phoneHint: string
    estateLabel: string
    estatePlaceholder: string
    schoolLabel: string
    schoolPlaceholder: string
    roleLabel: string
    roles: Record<WaitlistRole, string>
    consentBefore: string
    privacyLinkText: string
    consentAfter: string
    submit: string
    submitting: string
    successTitle: string
    successBody: string
    submitAnother: string
    errors: {
      requiredPhone: string
      invalidPhone: string
      requiredConsent: string
      network: string
      generic: string
      duplicate: string
      rateLimit: string
      invalidRole: string
      serverError: string
    }
  }
  journey: JourneyCopy
  footer: {
    tagline: string
    navHeading: string
    legalHeading: string
    navAria: string
    joinLabel: string
    privacyLink: string
    backHome: string
    disclaimer: string
  }
  privacy: PrivacyCopy
}

export interface PrivacySection {
  heading: string
  body: string
}

export interface PrivacyCopy {
  title: string
  metaTitle: string
  metaDescription: string
  backHome: string
  overline: string
  lastUpdated: string
  sections: PrivacySection[]
}

/**
 * Bilingual English / Kiswahili copy dictionary.
 * Note: Kiswahili strings are a working draft and require native review before launch (AGENTS.md §8).
 */
export const I18N: Record<Lang, SiteCopy> = {
  en: {
    header: {
      skipToContent: 'Skip to main content',
      navAria: 'Main navigation',
      brandAria: 'SchoolRide – go to top',
      nav: [
        { href: '#journey', label: 'How it works' },
        { href: '#safety', label: 'Safety' },
        { href: '#who', label: "Who it's for" },
        { href: '#faq', label: 'FAQ' },
      ],
      cta: 'Join waitlist',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      langToggleAria: 'Switch language between English and Kiswahili',
    },
    hero: {
      badge: 'Pilot waitlist open · Mombasa County',
      titleBefore: "School runs shouldn't be a daily ",
      titleEmphasis: 'struggle.',
      subtitle:
        'Verified boda riders and school vans, live trip updates and simple booking for Mombasa families.',
      phoneLabel: 'WhatsApp number',
      phonePlaceholder: 'Your WhatsApp number (e.g. 07XX XXX XXX)',
      cta: 'Join the waitlist',
      offer: 'Founding families get priority routes (offer to be confirmed).',
      driverLink: "I'm a driver or rider",
      scrollAria: 'Scroll to learn how SchoolRide works',
      scrollLabel: 'Scroll',
      trustCards: [
        {
          title: 'Four checks before onboarding',
          body: 'Identity (Smile ID), licence & insurance, good conduct, and bike or vehicle safety — required before any ride.',
        },
        {
          title: 'Clear pickup & drop-off updates',
          body: 'Morning pickup and school-gate confirmation. Pilot status is shown honestly; nothing is billed before launch.',
        },
      ],
    },
    strip: {
      items: [
        'Verified drivers & riders',
        'Boda bodas & school vans',
        'Live pickup updates',
        'Preferred drivers',
        'Flexible scheduling',
        'Pay with M-Pesa',
        'Mombasa County',
      ],
    },
    problem: {
      kicker: '01 · The problem',
      headingBefore: 'Why is the school run still a ',
      headingEmphasis: 'gamble',
      headingAfter: '?',
      subtitle:
        "Mombasa parents shouldn't have to cross their fingers every morning between home and the school gate.",
      answerPrefix: 'SchoolRide:',
      cards: [
        {
          kicker: 'Unknown drivers & riders',
          worry: '\u201cWho is actually taking my child to school?\u201d',
          answer:
            'Every driver and boda rider completes identity and background checks before their first ride.',
          accent: 'yel',
        },
        {
          kicker: 'No updates',
          worry: '\u201cDid they get there yet?\u201d',
          answer:
            'Pickup and school-gate drop-off alerts arrive straight on your phone.',
          accent: 'teal',
        },
        {
          kicker: 'Rigid plans',
          worry: '\u201cOne late driver wrecks the week.\u201d',
          answer:
            'Save preferred drivers and adjust recurring school runs when family plans shift.',
          accent: 'yel',
        },
      ],
    },
    safety: {
      kicker: '03 · Safety first',
      headingBefore: 'Every driver and rider verified, ',
      headingEmphasis: 'before',
      headingAfter: ' the first ride.',
      subtitle:
        'Planned Mombasa pilot onboarding standard: every driver and boda rider must clear the full pipeline before carrying a student.',
      pilotNotice: 'Pre-launch safety standard · No live rides operating yet',
      facts: [
        'Four onboarding checks required per driver or rider: identity (Smile ID), licence and insurance, good conduct, and bike or vehicle safety.',
        'Policy: no driver or rider carries a child until every check is cleared. These are planned requirements, not measured results.',
        'Planned weekly M-Pesa payment cycle for parents and weekly payouts for drivers and riders.',
      ],
      pipelineOverline: 'THE VERIFICATION PIPELINE',
      pipelineHeading: 'A clear process. No skipped steps.',
      pipelineSubtitle:
        'Planned five-stage onboarding flow from registration through to pilot approval.',
      pipelineAria: 'Driver and rider verification stages',
      stages: [
        'Sign up',
        'Identity (Smile ID)',
        'Licence, insurance & good conduct',
        'Bike or vehicle check',
        'Approved',
      ],
    },
    audience: {
      kicker: '04 · Built for everyone on the school run',
      heading: 'One platform, three journeys.',
      subtitle:
        'See how SchoolRide is designed to work for families, riders and drivers, and partner schools.',
      tablistAria: 'Audience',
      langToggleAria: 'Toggle language between English and Kiswahili',
      tabs: ['Parents', 'Drivers', 'Schools'],
      panels: [
        {
          role: 'parent',
          heading: 'For parents',
          summary: 'Predictable morning pickups and calm confirmation at the school gate.',
          items: [
            'Book in minutes and set up recurring school runs on boda bodas, vans or school cars',
            "See each driver or rider's verification before you book",
            'Get pickup and drop-off alerts on your phone',
          ],
          ctaLabel: 'Join as a parent',
        },
        {
          role: 'driver',
          heading: 'For drivers & boda riders',
          summary: 'Steady term-time routes with clear weekly M-Pesa payouts.',
          items: [
            'Get steady, recurring school routes',
            'Complete verification once',
            'Track your bookings and earnings',
          ],
          ctaLabel: 'Apply as a driver or rider',
        },
        {
          role: 'school',
          heading: 'For schools',
          summary: 'Visibility over vetted operators serving your school gates.',
          items: [
            'Partner with verified drivers and boda riders',
            'Know who serves your students',
            'Work with riders, fleet operators and vehicle owners',
          ],
          ctaLabel: 'Register school interest',
        },
      ],
    },
    faq: {
      kicker: '05 · Questions',
      heading: 'Good questions, straight answers.',
      subtitle:
        'What is confirmed for the Mombasa County pilot today, and what remains to be finalised before launch.',
      ctaPrompt: 'Want routes in your Mombasa estate prioritised?',
      ctaLabel: 'Join the waitlist',
      items: [
        {
          q: 'How are drivers and riders verified?',
          a: 'Identity and liveness checks with Smile ID, then licence and insurance documents (plus PSV where required), police clearance (good conduct), and a bike or vehicle safety inspection.',
          open: true,
        },
        {
          q: 'Where does SchoolRide run?',
          a: "We're starting with a pilot in Mombasa County. Waitlist families hear first when routes open in their estate.",
        },
        {
          q: 'How do payments work?',
          a: 'Parents pay through M-Pesa. Drivers and riders are paid weekly. [Pricing to be confirmed before launch.]',
        },
        {
          q: "I'm a driver, boda rider, or school. How do I join?",
          a: "Use the same waitlist form and tell us your role. We'll be in touch about onboarding and partnerships.",
        },
      ],
    },
    waitlist: {
      kicker: 'Karibu, Mombasa families',
      headingBefore: 'Be a founding ',
      headingEmphasis: 'Mombasa',
      headingAfter: ' family.',
      subtitle:
        "Tell us your area and school so we know where to open pilot routes first.",
      offerNote: 'Founding families get priority routes (offer to be confirmed).',
      minimisationNote:
        'Data minimisation: please do not enter children\u2019s names or ages here.',
      phoneLabel: 'WhatsApp number',
      phonePlaceholder: '07XX XXX XXX',
      phoneHint: 'Kenyan mobile formats accepted: 07XX…, 01XX…, or +254…',
      estateLabel: 'Estate / area',
      estatePlaceholder: 'e.g. Nyali, Bamburi, Likoni',
      schoolLabel: 'School (optional)',
      schoolPlaceholder: '[Your school]',
      roleLabel: 'I am a',
      roles: {
        parent: 'Parent / guardian',
        driver: 'Driver / boda rider',
        school: 'School / institution',
      },
      consentBefore:
        "I agree to SchoolRide storing my details to manage the waitlist. We collect only what's needed and will never sell your data. See our ",
      privacyLinkText: 'privacy notice',
      consentAfter: '.',
      submit: 'Join the waitlist',
      submitting: 'Sending…',
      successTitle: "Asante! You're on the list.",
      successBody: "We'll be in touch when pilot routes open near you.",
      submitAnother: 'Add another contact',
      errors: {
        requiredPhone: 'WhatsApp number is required.',
        invalidPhone: 'Please enter a valid Kenyan phone number (e.g. 07XX XXX XXX).',
        requiredConsent: 'Please accept the data consent before joining.',
        network: 'Network error. Check your connection and try again.',
        generic: 'Something went wrong. Please try again.',
        duplicate: "You're already on the list! We'll be in touch soon.",
        rateLimit: 'Too many attempts. Please wait a few minutes and try again.',
        invalidRole: 'Please choose a valid role.',
        serverError: 'Something went wrong. Please try again.',
      },
    },
    journey: {
      kicker: '02 · The journey',
      headingBefore: 'How does one school day ',
      headingEmphasis: 'unfold',
      headingAfter: '?',
      subtitle:
        'Scroll to follow Amani’s ride. The phone shows what a parent sees at each step.',
      jumpAria: 'Jump to journey step',
      goToStep: 'Go to step',
    },
    footer: {
      tagline:
        'Safer, accountable school transport built for Mombasa County families, riders, and schools.',
      navHeading: 'Sections',
      legalHeading: 'Pilot & Privacy',
      navAria: 'Footer navigation',
      joinLabel: 'Join waitlist',
      privacyLink: 'Privacy notice (Kenya DPA 2019)',
      backHome: 'Back to SchoolRide',
      disclaimer:
        'Pilot: Mombasa County · SchoolRide is a placeholder name · Illustrative screens, no real data',
    },
    privacy: {
      metaTitle: 'Privacy notice | SchoolRide',
      metaDescription: 'How SchoolRide handles information submitted to its waitlist.',
      title: 'Privacy notice',
      backHome: 'Back to SchoolRide',
      overline: 'Your information matters',
      lastUpdated: 'Last updated: 29 November 2026',
      sections: [
        {
          heading: 'Who is responsible for your information?',
          body: 'SchoolRide is responsible for the information submitted through this waitlist. Before public launch, this notice must be updated with the operating entity’s full legal name and a working privacy contact.',
        },
        {
          heading: 'What we collect',
          body: 'When you join the waitlist, we collect your WhatsApp phone number, estate or area, school (if supplied), your role (parent or guardian, driver, or school), and the date and time of your consent and submission. Please do not submit children’s names, ages, health information, or other sensitive information through this form.',
        },
        {
          heading: 'Why we use it',
          body: 'We use these details to manage the SchoolRide waitlist, understand interest in areas around Mombasa, and contact you about pilot routes and service availability. We do not sell waitlist information.',
        },
        {
          heading: 'Storage and sharing',
          body: 'Waitlist records are stored in a hosted database provided by Supabase. Access is restricted to SchoolRide’s authorised server-side systems and personnel who need it to operate the waitlist. We do not make the waitlist publicly browsable.',
        },
        {
          heading: 'Retention and your choices',
          body: 'We intend to keep waitlist information only for as long as it is needed for the purposes above, or as required by law. You may ask about your information, request correction or deletion, or withdraw consent. A working privacy contact must be published here before launch so you can exercise these rights.',
        },
        {
          heading: 'Kenyan data protection rights',
          body: 'We aim to handle personal data in line with applicable Kenyan data protection law, including the Data Protection Act, 2019. This short notice is not a substitute for a final legal review. The operating entity, lawful basis, retention period, contact details, and any cross-border processing arrangements must be confirmed before the waitlist is publicly launched.',
        },
      ],
    },
  },
  sw: {
    header: {
      skipToContent: 'Ruka hadi maudhui makuu',
      navAria: 'Urambazaji mkuu',
      brandAria: 'SchoolRide – rudi juu',
      nav: [
        { href: '#journey', label: 'Jinsi inavyofanya kazi' },
        { href: '#safety', label: 'Usalama' },
        { href: '#who', label: 'Kwa nani' },
        { href: '#faq', label: 'Maswali' },
      ],
      cta: 'Jiunge na orodha',
      menuOpen: 'Fungua menyu ya urambazaji',
      menuClose: 'Funga menyu ya urambazaji',
      langToggleAria: 'Badili lugha kati ya Kiingereza na Kiswahili',
    },
    hero: {
      badge: 'Orodha ya majaribio imefunguliwa · Kaunti ya Mombasa',
      titleBefore: 'Safari za shule zisiwe ',
      titleEmphasis: 'mahangaiko ya kila siku.',
      subtitle:
        'Waendeshaji wa bodaboda na magari ya shule waliohakikiwa, arifa za moja kwa moja na kuweka nafasi kwa urahisi kwa familia za Mombasa.',
      phoneLabel: 'Nambari ya WhatsApp',
      phonePlaceholder: 'Nambari yako ya WhatsApp (mf. 07XX XXX XXX)',
      cta: 'Jiunge na orodha',
      offer: 'Familia za kwanza zitapata kipaumbele cha njia (ofa itathibitishwa).',
      driverLink: 'Mimi ni dereva au mwendeshaji',
      scrollAria: 'Sogeza chini kuona jinsi SchoolRide inavyofanya kazi',
      scrollLabel: 'Sogeza',
      trustCards: [
        {
          title: 'Ukaguzi mnne kabla ya kuanza',
          body: 'Utambulisho (Smile ID), leseni na bima, maadili mema, na usalama wa pikipiki au gari — zinahitajika kabla ya safari yoyote.',
        },
        {
          title: 'Taarifa wazi za kupanda na kufika',
          body: 'Uthibitisho wa kupanda na langoni pa shule. Hali ya majaribio inaonyeshwa kwa uwazi; hakuna malipo kabla ya uzinduzi.',
        },
      ],
    },
    strip: {
      items: [
        'Madereva na waendeshaji waliohakikiwa',
        'Bodaboda na magari ya shule',
        'Arifa za moja kwa moja',
        'Madereva unaowaamini',
        'Ratiba inayobadilika',
        'Lipa kwa M-Pesa',
        'Kaunti ya Mombasa',
      ],
    },
    problem: {
      kicker: '01 · Changamoto',
      headingBefore: 'Kwa nini safari ya shule bado ni ',
      headingEmphasis: 'kubahatisha',
      headingAfter: '?',
      subtitle:
        'Wazazi wa Mombasa hawapaswi kuwa na wasiwasi kila asubuhi kati ya nyumbani na lango la shule.',
      answerPrefix: 'SchoolRide:',
      cards: [
        {
          kicker: 'Madereva wasiojulikana',
          worry: '\u201cNani hasa anampeleka mtoto wangu shuleni?\u201d',
          answer:
            'Kila dereva na mwendeshaji wa bodaboda hukamilisha uhakiki wa utambulisho na rekodi kabla ya safari ya kwanza.',
          accent: 'yel',
        },
        {
          kicker: 'Hakuna taarifa',
          worry: '\u201cJe, wameshafika shuleni?\u201d',
          answer:
            'Arifa za kupanda na kufika langoni pa shule hufika moja kwa moja kwenye simu yako.',
          accent: 'teal',
        },
        {
          kicker: 'Ratiba ngumu',
          worry: '\u201cDereva mmoja akichelewa wiki nzima huharibika.\u201d',
          answer:
            'Hifadhi madereva unaowaamini na urekebishe safari za kila siku mipango ya familia inapobadilika.',
          accent: 'yel',
        },
      ],
    },
    safety: {
      kicker: '03 · Usalama kwanza',
      headingBefore: 'Kila dereva na mwendeshaji huhakikiwa, ',
      headingEmphasis: 'kabla',
      headingAfter: ' ya safari ya kwanza.',
      subtitle:
        'Kiwango chetu kilichopangwa cha majaribio ya Mombasa: kila dereva na mwendeshaji hukamilisha ukaguzi wote kabla ya kubeba mwanafunzi.',
      pilotNotice: 'Kiwango cha usalama cha kabla ya uzinduzi · Safari bado hazijaanza',
      facts: [
        'Hatua nne za uhakiki zinazohitajika kwa kila dereva au mwendeshaji: utambulisho (Smile ID), leseni na bima, maadili mema, na usalama wa pikipiki au gari.',
        'Sera: hakuna dereva au mwendeshaji anayembeba mtoto kabla ya uhakiki wote kukamilika. Hizi ni mahitaji yaliyopangwa, si matokeo yaliyopimwa.',
        'Mzunguko wa malipo kwa wiki kupitia M-Pesa kwa wazazi na malipo ya kila wiki kwa madereva na waendeshaji, uliopangwa.',
      ],
      pipelineOverline: 'MFUMO WA UHAKIKI',
      pipelineHeading: 'Mchakato ulio wazi. Hakuna hatua inayorukwa.',
      pipelineSubtitle:
        'Hatua tano zilizopangwa kuanzia usajili hadi idhini ya majaribio.',
      pipelineAria: 'Hatua za uhakiki wa dereva na mwendeshaji',
      stages: [
        'Jisajili',
        'Utambulisho (Smile ID)',
        'Leseni, bima na maadili mema',
        'Ukaguzi wa pikipiki au gari',
        'Ameidhinishwa',
      ],
    },
    audience: {
      kicker: '04 · Imejengwa kwa kila mtu kwenye safari ya shule',
      heading: 'Mfumo mmoja, safari tatu.',
      subtitle:
        'Ona jinsi SchoolRide inavyopangwa kusaidia familia, waendeshaji na madereva, na shule.',
      tablistAria: 'Walengwa',
      langToggleAria: 'Badili lugha kati ya Kiingereza na Kiswahili',
      tabs: ['Wazazi', 'Madereva', 'Shule'],
      panels: [
        {
          role: 'parent',
          heading: 'Kwa wazazi',
          summary: 'Safari za asubuhi zenye uhakika na uthibitisho mtulivu langoni pa shule.',
          items: [
            'Weka nafasi kwa dakika chache na upange safari za kila siku kwa bodaboda au magari ya shule',
            'Ona uhakiki wa kila dereva au mwendeshaji kabla ya kuweka nafasi',
            'Pata arifa za kupanda na kushuka kwenye simu yako',
          ],
          ctaLabel: 'Jiunge kama mzazi',
        },
        {
          role: 'driver',
          heading: 'Kwa madereva na waendeshaji',
          summary: 'Njia za uhakika za muhula na malipo wazi ya kila wiki kwa M-Pesa.',
          items: [
            'Pata njia za kila siku zinazorudiwa',
            'Kamilisha uhakiki mara moja',
            'Fuatilia kazi na mapato yako',
          ],
          ctaLabel: 'Omba kama dereva au mwendeshaji',
        },
        {
          role: 'school',
          heading: 'Kwa shule',
          summary: 'Uwazi kamili kuhusu watoa huduma waliohakikiwa wanaohudumia shule yako.',
          items: [
            'Shirikiana na madereva na waendeshaji waliohakikiwa',
            'Jua nani anahudumia wanafunzi wako',
            'Fanya kazi na waendeshaji na wamiliki wa magari',
          ],
          ctaLabel: 'Sajili nia ya shule',
        },
      ],
    },
    faq: {
      kicker: '05 · Maswali',
      heading: 'Maswali mazuri, majibu ya wazi.',
      subtitle:
        'Yaliyothibitishwa kwa majaribio ya Kaunti ya Mombasa leo, na mambo yanayosubiri uthibitisho kabla ya uzinduzi.',
      ctaPrompt: 'Ungependa njia za mtaa wako Mombasa zipewe kipaumbele?',
      ctaLabel: 'Jiunge na orodha',
      items: [
        {
          q: 'Madereva na waendeshaji wanahakikiwaje?',
          a: 'Uhakiki wa utambulisho kupitia Smile ID, kisha leseni na nyaraka za bima (pamoja na PSV inapohitajika), cheti cha maadili mema kutoka polisi, na ukaguzi wa usalama wa pikipiki au gari.',
          open: true,
        },
        {
          q: 'SchoolRide inafanya kazi wapi?',
          a: 'Tunaanza na majaribio katika Kaunti ya Mombasa. Familia zilizo kwenye orodha zitasikia kwanza njia zikifunguliwa katika mitaa yao.',
        },
        {
          q: 'Malipo hufanyikaje?',
          a: 'Wazazi hulipa kupitia M-Pesa. Madereva na waendeshaji hulipwa kila wiki. [Bei itathibitishwa kabla ya uzinduzi.]',
        },
        {
          q: 'Mimi ni dereva, mwendeshaji wa bodaboda au shule. Ninajiungaje?',
          a: 'Tumia fomu hiyohiyo ya orodha na uchague nafasi yako. Tutawasiliana nawe kuhusu usajili na ushirikiano.',
        },
      ],
    },
    waitlist: {
      kicker: 'Karibu, familia za Mombasa',
      headingBefore: 'Kuwa familia ya kwanza ',
      headingEmphasis: 'Mombasa',
      headingAfter: '.',
      subtitle:
        'Tuambie eneo lako na shule ili tujue wapi pa kufungua njia za majaribio kwanza.',
      offerNote: 'Familia za kwanza zitapata kipaumbele cha njia (ofa itathibitishwa).',
      minimisationNote:
        'Ukusanyaji mdogo wa data: tafadhali usiweke majina au umri wa watoto hapa.',
      phoneLabel: 'Nambari ya WhatsApp',
      phonePlaceholder: '07XX XXX XXX',
      phoneHint: 'Nambari za Kenya zinakubaliwa: 07XX…, 01XX…, au +254…',
      estateLabel: 'Mtaa / eneo',
      estatePlaceholder: 'mf. Nyali, Bamburi, Likoni',
      schoolLabel: 'Shule (si lazima)',
      schoolPlaceholder: '[Shule yako]',
      roleLabel: 'Mimi ni',
      roles: {
        parent: 'Mzazi / mlezi',
        driver: 'Dereva / mwendeshaji bodaboda',
        school: 'Shule / taasisi',
      },
      consentBefore:
        'Ninakubali SchoolRide kuhifadhi taarifa zangu kwa ajili ya kusimamia orodha hii. Tunakusanya tu yanayohitajika na hatutawahi kuuza data yako. Soma ',
      privacyLinkText: 'ilani yetu ya faragha',
      consentAfter: '.',
      submit: 'Jiunge na orodha',
      submitting: 'Inatuma…',
      successTitle: 'Asante! Umeorodheshwa.',
      successBody: 'Tutawasiliana nawe njia za majaribio zikifunguliwa karibu nawe.',
      submitAnother: 'Ongeza mwasiliani mwingine',
      errors: {
        requiredPhone: 'Nambari ya WhatsApp inahitajika.',
        invalidPhone: 'Tafadhali weka nambari sahihi ya simu ya Kenya (mf. 07XX XXX XXX).',
        requiredConsent: 'Tafadhali kubali ruhusa ya data kabla ya kujiunga.',
        network: 'Hitilafu ya mtandao. Angalia muunganisho wako na ujaribu tena.',
        generic: 'Kuna hitilafu imetokea. Tafadhali jaribu tena.',
        duplicate: 'Tayari uko kwenye orodha! Tutawasiliana nawe hivi karibuni.',
        rateLimit: 'Majaribio mengi. Tafadhali subiri dakika chache na ujaribu tena.',
        invalidRole: 'Tafadhali chagua nafasi sahihi.',
        serverError: 'Kuna hitilafu imetokea. Tafadhali jaribu tena.',
      },
    },
    journey: {
      kicker: '02 · Safari',
      headingBefore: 'Je, siku moja ya shule hufanyika ',
      headingEmphasis: 'vipi',
      headingAfter: '?',
      subtitle:
        'Sogeza ili kufuata safari ya Amani. Simu inaonyesha kile mzazi anachokiona kila hatua.',
      jumpAria: 'Nenda kwenye hatua ya safari',
      goToStep: 'Nenda kwenye hatua',
    },
    footer: {
      tagline:
        'Usafiri salama na wa kuaminika wa shule kwa familia, waendeshaji, na shule za Kaunti ya Mombasa.',
      navHeading: 'Sehemu',
      legalHeading: 'Majaribio na Faragha',
      navAria: 'Urambazaji wa chini',
      joinLabel: 'Jiunge na orodha',
      privacyLink: 'Ilani ya faragha (Kenya DPA 2019)',
      backHome: 'Rudi SchoolRide',
      disclaimer:
        'Majaribio: Kaunti ya Mombasa · SchoolRide ni jina la muda · Picha za mfano tu, hakuna data halisi',
    },
    privacy: {
      metaTitle: 'Ilani ya faragha | SchoolRide',
      metaDescription: 'Jinsi SchoolRide inavyoshughulikia taarifa zinazowasilishwa kwenye orodha ya wanaosubiri.',
      title: 'Ilani ya faragha',
      backHome: 'Rudi SchoolRide',
      overline: 'Taarifa zako ni muhimu',
      lastUpdated: 'Ilisasishwa mwisho: 29 Novemba 2026',
      sections: [
        {
          heading: 'Nani anayewajibika kwa taarifa zako?',
          body: 'SchoolRide inawajibika kwa taarifa zinazowasilishwa kupitia orodha hii. Kabla ya uzinduzi wa umma, ilani hii lazima isasishwe na jina kamili la kisheria la muhusika anayeendesha na anwani ya faragha inayofanya kazi.',
        },
        {
          heading: 'Tunakusanya nini',
          body: 'Unapojiunga na orodha, tunakusanya nambari yako ya simu ya WhatsApp, mtaa au eneo, shule (ikiwa umetoa), nafasi yako (mzazi au mlezi, dereva, au shule), na tarehe na saa ya ridhaa yako na uwasilishaji. Tafadhali usitume majina ya watoto, umri, taarifa za afya, au taarifa nyeti nyingine kupitia fomu hii.',
        },
        {
          heading: 'Kwa nini tunatumia taarifa hizo',
          body: 'Tunatumia taarifa hizi kusimamia orodha ya SchoolRide, kuelewa nia katika maeneo karibu na Mombasa, na kuwasiliana nawe kuhusu njia za majaribio na upatikanaji wa huduma. Hatuuzi taarifa za orodha.',
        },
        {
          heading: 'Uhifadhi na kushiriki',
          body: 'Rekodi za orodha zinahifadhiwa katika hifadhidata iliyopangishwa inayotolewa na Supabase. Ufikiaji umezuiliwa kwa mifumo na wafanyakazi wa SchoolRide walioidhinishwa wa upande wa seva wanaohitaji kuisimamia orodha. Hatuifanyi orodha iwe wazi kwa umma.',
        },
        {
          heading: 'Uhifadhi na chaguo zako',
          body: 'Tunakusudia kuhifadhi taarifa za orodha kwa muda unaohitajika kwa madhumuni hayo hapo juu, au inavyohitajika na sheria. Unaweza kuuliza kuhusu taarifa zako, kuomba marekebisho au kufutwa, au kutoa ridhaa yako. Anwani ya faragha inayofanya kazi lazima itangazwe hapa kabla ya uzinduzi ili uweze kutumia haki hizi.',
        },
        {
          heading: 'Haki za ulinzi wa data za Kenya',
          body: 'Tunajitahidi kushughulikia data binafsi kulingana na sheria za ulinzi wa data za Kenya zinazohusika, ikiwa ni pamoja na Sheria ya Ulinzi wa Data, 2019. Ilani hii fupi si mbadala wa ukaguzi wa kisheria wa mwisho. Muhusika anayeendesha, msingi halali wa kisheria, muda wa kuhifadhi, maelezo ya mawasiliano, na mipangilio yoyote ya usindikaji wa kimataifa lazima ithibitishwe kabla ya orodha kuzinduliwa hadharani.',
        },
      ],
    },
  },
}
