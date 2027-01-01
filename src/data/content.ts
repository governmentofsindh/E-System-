export type Language = 'en' | 'sd' | 'ur';

export interface VerificationStep {
  number: string;
  title: string;
  description: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  note: string;
}

export interface OfficeEntry {
  id: string;
  region: string;
  officeName: string;
  wing: string;
  address: string;
  hours: string;
  fridayBreak: string;
}

export interface LocalizedContent {
  dir: 'ltr' | 'rtl';
  langName: string;
  govTitle: string;
  portalLabel: string;
  nav: {
    download: string;
    instructions: string;
    documents: string;
    offices: string;
  };
  officeHoursCta: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  downloadSection: {
    heading: string;
    metaLine: string;
    employeeIdLabel: string;
    employeeIdPlaceholder: string;
    employeeIdHint: string;
    androidTitle: string;
    androidMeta: string;
    androidButton: string;
    iosTitle: string;
    iosMeta: string;
    iosButton: string;
    checkingLabel: string;
    preNotice: string;
  };
  errorPanel: {
    label: string;
    title: string;
    message: string;
    subMessage: string;
    refLabel: string;
    platformLabel: string;
    employeeLabel: string;
    notProvided: string;
    timeLabel: string;
    actionTaken: string;
    actionTakenValue: string;
    copyRef: string;
    copied: string;
    retryButton: string;
    printButton: string;
    jumpToSteps: string;
  };
  instructionsSection: {
    heading: string;
    subheading: string;
    steps: VerificationStep[];
  };
  documentsSection: {
    heading: string;
    subheading: string;
    progressLabel: (done: number, total: number) => string;
    allReadyMessage: string;
    clearButton: string;
    items: DocumentItem[];
  };
  officesSection: {
    heading: string;
    subheading: string;
    selectRegionLabel: string;
    deskLabel: string;
    addressLabel: string;
    hoursLabel: string;
    breakLabel: string;
    holidayNote: string;
  };
  footer: {
    copyright: string;
    department: string;
    notice: string;
  };
}

export const REGIONAL_OFFICES: OfficeEntry[] = [
  {
    id: 'karachi',
    region: 'Karachi Division',
    officeName: 'Sindh Secretariat — Central IT & Verification Wing',
    wing: 'Employee Digital Services Desk, Block A, Ground Floor',
    address: 'Kamal Ataturk Road, Saddar, Karachi, Sindh',
    hours: 'Monday – Friday · 9:00 AM – 5:00 PM',
    fridayBreak: '1:00 PM – 2:30 PM (Friday prayer break)',
  },
  {
    id: 'hyderabad',
    region: 'Hyderabad Division',
    officeName: 'Commissioner Office & Regional HR Directorate',
    wing: 'E-System Verification Counter, Main Secretariat Annex',
    address: 'Thandi Sarak, Hyderabad, Sindh',
    hours: 'Monday – Friday · 9:00 AM – 5:00 PM',
    fridayBreak: '1:00 PM – 2:30 PM (Friday prayer break)',
  },
  {
    id: 'sukkur',
    region: 'Sukkur Division',
    officeName: 'District Accounts & Regional IT Cell',
    wing: 'Biometric Enrollment Desk, Admin Block',
    address: 'Minara Road, Military Road Area, Sukkur, Sindh',
    hours: 'Monday – Friday · 9:00 AM – 5:00 PM',
    fridayBreak: '1:00 PM – 2:30 PM (Friday prayer break)',
  },
  {
    id: 'larkana',
    region: 'Larkana Division',
    officeName: 'Regional Services & General Administration Office',
    wing: 'E-System Helpdesk, Room 12',
    address: 'Commissioner Road, Larkana, Sindh',
    hours: 'Monday – Friday · 9:00 AM – 5:00 PM',
    fridayBreak: '1:00 PM – 2:30 PM (Friday prayer break)',
  },
  {
    id: 'mirpurkhas',
    region: 'Mirpurkhas Division',
    officeName: 'District Accounts Office — IT Facilitation Desk',
    wing: 'Employee Verification Counter, Ground Floor',
    address: 'Umerkot Road, Civil Lines, Mirpurkhas, Sindh',
    hours: 'Monday – Friday · 9:00 AM – 5:00 PM',
    fridayBreak: '1:00 PM – 2:30 PM (Friday prayer break)',
  },
  {
    id: 'nawabshah',
    region: 'Shaheed Benazirabad',
    officeName: 'Divisional Administration & Digital Services Cell',
    wing: 'Verification & Device Binding Desk',
    address: 'Sakrand Road, Nawabshah, Shaheed Benazirabad, Sindh',
    hours: 'Monday – Friday · 9:00 AM – 5:00 PM',
    fridayBreak: '1:00 PM – 2:30 PM (Friday prayer break)',
  },
];

export const CONTENT: Record<Language, LocalizedContent> = {
  en: {
    dir: 'ltr',
    langName: 'English',
    govTitle: 'Government of Sindh',
    portalLabel: 'E-System Application Portal',
    nav: {
      download: 'Download',
      instructions: 'Instructions',
      documents: 'Documents',
      offices: 'Offices',
    },
    officeHoursCta: 'Office Hours',
    heroKicker: 'Official Employee Portal · Information, Science & Technology Wing',
    heroTitle: 'E-System Mobile Application',
    heroSubtitle:
      'Authorized Government of Sindh employees may review application details and initiate installation below. Self-service downloads require active in-person office verification.',
    downloadSection: {
      heading: 'Application Download',
      metaLine: 'Government of Sindh Employees · Android & iOS · In-Person Verification Required',
      employeeIdLabel: 'CNIC or Personnel Number (optional)',
      employeeIdPlaceholder: 'e.g. 42101-1234567-1 or P-104829',
      employeeIdHint: 'Used only on your printed verification slip. No data is transmitted.',
      androidTitle: 'E-System for Android',
      androidMeta: 'Android 9.0 or later · Official Managed Release',
      androidButton: 'Download for Android',
      iosTitle: 'E-System for iOS',
      iosMeta: 'iOS 14.0 or later · Authorized Enterprise Build',
      iosButton: 'Download for iOS',
      checkingLabel: 'Checking verification status...',
      preNotice:
        'Please note: Direct online downloads are restricted for unverified devices. Employees must complete identity verification at their concerned office before installing the E-System application.',
    },
    errorPanel: {
      label: 'Download Blocked · Error ERR-ESYS-403',
      title: 'Office Verification Required to Download',
      message:
        'You cannot download the E-System application online at this time. Your employee profile and mobile device must be verified in person before installation access is granted.',
      subMessage:
        'Please visit your concerned Government of Sindh office (District Accounts Office, Directorate HR/IT Cell, or Sindh Secretariat Verification Wing) with your original documents to complete verification and receive an authorized download link.',
      refLabel: 'Reference Code',
      platformLabel: 'Requested Platform',
      employeeLabel: 'CNIC / Personnel No.',
      notProvided: 'Not entered',
      timeLabel: 'Attempt Time',
      actionTaken: 'Required Action',
      actionTakenValue: 'Visit concerned office in person',
      copyRef: 'Copy Code',
      copied: 'Copied',
      retryButton: 'Try Download Again',
      printButton: 'Print Verification Slip',
      jumpToSteps: 'View Instructions',
    },
    instructionsSection: {
      heading: 'How to Complete Verification',
      subheading:
        'Follow the four steps below to verify your service record and obtain authorized access to the E-System mobile application.',
      steps: [
        {
          number: '01.',
          title: 'Prepare your original documents',
          description:
            'Bring your valid original CNIC, official Department Service Card or Appointment Order, and your most recent computerized pay slip showing your Personnel Number.',
        },
        {
          number: '02.',
          title: 'Visit your concerned office during working hours',
          description:
            'Report to the IT & Verification Desk at your District Accounts Office, Divisional Directorate, or the Sindh Secretariat Central Wing between Monday and Friday.',
        },
        {
          number: '03.',
          title: 'Complete biometric and device confirmation',
          description:
            'The Verification Officer will confirm your employment credentials, verify your mobile number, and register your personal smartphone for E-System access.',
        },
        {
          number: '04.',
          title: 'Install using the official authorization link',
          description:
            'After verification is recorded, you will receive an authorized installation link or direct on-site assistance to activate the E-System application on your device.',
        },
      ],
    },
    documentsSection: {
      heading: 'Required Documents Checklist',
      subheading:
        'Carry the following original documents (along with one photocopy set) when visiting the office. Check off items as you prepare them.',
      progressLabel: (done, total) => `${done} of ${total} documents prepared`,
      allReadyMessage: 'All required documents are ready for your office visit.',
      clearButton: 'Reset Checklist',
      items: [
        {
          id: 'cnic',
          title: 'Original CNIC (Computerized National Identity Card)',
          note: 'Must be valid and not expired, plus one legible front-and-back photocopy.',
        },
        {
          id: 'service-card',
          title: 'Official Department Service Card or Appointment Order',
          note: 'Issued by your appointing authority or parent Government of Sindh department.',
        },
        {
          id: 'pay-slip',
          title: 'Latest Computerized Pay Slip / Personnel Number',
          note: 'Printed copy from the District Accounts Office or Accountant General Sindh.',
        },
        {
          id: 'mobile',
          title: 'Personal Smartphone & Registered Mobile Number',
          note: 'Bring the device on which E-System will be installed, with your CNIC-registered SIM active.',
        },
      ],
    },
    officesSection: {
      heading: 'Regional Verification Offices',
      subheading:
        'Select your division below to view the concerned verification counter and official visiting hours.',
      selectRegionLabel: 'Select Division',
      deskLabel: 'Counter / Wing',
      addressLabel: 'Office Location',
      hoursLabel: 'Visiting Hours',
      breakLabel: 'Break',
      holidayNote:
        'Offices remain closed on Saturdays, Sundays, and gazetted public holidays announced by the Government of Sindh.',
    },
    footer: {
      copyright: '© 2026 Government of Sindh. All rights reserved.',
      department: 'E-System Employee Verification & Digital Services Portal',
      notice:
        'Never share your CNIC, OTP, or service password with unauthorized individuals or third-party websites.',
    },
  },
  sd: {
    dir: 'rtl',
    langName: 'سنڌي',
    govTitle: 'حڪومت سنڌ',
    portalLabel: 'اي-سسٽم ايپليڪيشن پورٽل',
    nav: {
      download: 'ڊائون لوڊ',
      instructions: 'ھدايتون',
      documents: 'دستاويز',
      offices: 'آفيسون',
    },
    officeHoursCta: 'آفيس جا وقت',
    heroKicker: 'سرڪاري ملازم پورٽل · انفارميشن، سائنس اينڊ ٽيڪنالاجي ونگ',
    heroTitle: 'اي-سسٽم موبائيل ايپليڪيشن',
    heroSubtitle:
      'حڪومت سنڌ جا مجاز ملازم ھيٺ ايپليڪيشن جا تفصيل ڏسي سگھن ٿا۔ ڊائون لوڊ ڪرڻ کان اڳ لاڳاپيل آفيس ۾ ذاتي تصديق لازمي آھي۔',
    downloadSection: {
      heading: 'ايپليڪيشن ڊائون لوڊ',
      metaLine: 'حڪومت سنڌ جا ملازم · اينڊرائيڊ ۽ آءِ او ايس · ذاتي تصديق لازمي',
      employeeIdLabel: 'سڃاڻپ ڪارڊ يا پرسنل نمبر (اختياري)',
      employeeIdPlaceholder: 'مثال: 42101-1234567-1 يا P-104829',
      employeeIdHint: 'صرف پرنٽ ڪيل تصديقي پرچي لاءِ استعمال ٿيندو۔ ڪا به ڄاڻ محفوظ نٿي ٿئي۔',
      androidTitle: 'اينڊرائيڊ لاءِ اي-سسٽم',
      androidMeta: 'اينڊرائيڊ 9.0 يا ان کان مٿي · سرڪاري رليز',
      androidButton: 'اينڊرائيڊ ڊائون لوڊ',
      iosTitle: 'آءِ او ايس لاءِ اي-سسٽم',
      iosMeta: 'آءِ او ايس 14.0 يا ان کان مٿي · سرڪاري بلڊ',
      iosButton: 'آءِ او ايس ڊائون لوڊ',
      checkingLabel: 'تصديق جي صورتحال چيڪ ٿي رھي آھي...',
      preNotice:
        'مھرباني ڪري نوٽ ڪريو: غير تصديق ٿيل ڊوائيسز لاءِ آن لائن ڊائون لوڊ بند آھي۔ ايپ انسٽال ڪرڻ کان اڳ آفيس ۾ تصديق مڪمل ڪريو۔',
    },
    errorPanel: {
      label: 'ڊائون لوڊ روڪيو ويو · نقص ERR-ESYS-403',
      title: 'ڊائون لوڊ لاءِ آفيس مان تصديق لازمي آھي',
      message:
        'توهان ھن وقت اي-سسٽم ايپليڪيشن آن لائن ڊائون لوڊ نٿا ڪري سگھو۔ انسٽاليشن جي اجازت کان اڳ اوھان جي ملازم پروفائيل ۽ موبائيل ڊوائيس جي ذاتي تصديق لازمي آھي۔',
      subMessage:
        'مھرباني ڪري پنھنجن اصل دستاويزن سان لاڳاپيل حڪومت سنڌ جي آفيس (ضلعي اڪائونٽس آفيس، ڊائريڪٽوريٽ آءِ ٽي سيل يا سنڌ سيڪريٽريٽ تصديق ونگ) تشريف کڻي اچو۔',
      refLabel: 'ريفرنس ڪوڊ',
      platformLabel: 'گھربل پليٽ فارم',
      employeeLabel: 'سڃاڻپ ڪارڊ / پرسنل نمبر',
      notProvided: 'درج نه آھي',
      timeLabel: 'ڪوشش جو وقت',
      actionTaken: 'لازمي قدم',
      actionTakenValue: 'لاڳاپيل آفيس جو دورو ڪريو',
      copyRef: 'ڪوڊ ڪاپي ڪريو',
      copied: 'ڪاپي ٿي ويو',
      retryButton: 'ٻيھر ڪوشش ڪريو',
      printButton: 'تصديقي پرچي پرنٽ ڪريو',
      jumpToSteps: 'ھدايتون ڏسو',
    },
    instructionsSection: {
      heading: 'تصديق مڪمل ڪرڻ جو طريقو',
      subheading:
        'پنھنجي سروس رڪارڊ جي تصديق ۽ اي-سسٽم ايپ حاصل ڪرڻ لاءِ ھيٺين چئن قدمن تي عمل ڪريو۔',
      steps: [
        {
          number: '01.',
          title: 'پنھنجا اصل دستاويز تيار ڪريو',
          description:
            'اصل سڃاڻپ ڪارڊ، سرڪاري سروس ڪارڊ يا مقرري آرڊر، ۽ تازي ڪمپيوٽرائزڊ پگھار جي سلپ (پرسنل نمبر سان) گڏ رکو۔',
        },
        {
          number: '02.',
          title: 'آفيس جي وقتن دوران لاڳاپيل آفيس وڃو',
          description:
            'سومر کان جمعي تائين ضلعي اڪائونٽس آفيس، ڊويزنل ڊائريڪٽوريٽ، يا سنڌ سيڪريٽريٽ جي آءِ ٽي ۽ تصديق ڊيسڪ تي وڃو۔',
        },
        {
          number: '03.',
          title: 'بائيو ميٽرڪ ۽ ڊوائيس جي تصديق مڪمل ڪريو',
          description:
            'تصديقي آفيسر اوھان جي ملازمت جا تفصيل چيڪ ڪري اوھان جي موبائيل فون کي اي-سسٽم لاءِ رجسٽر ڪندو۔',
        },
        {
          number: '04.',
          title: 'سرڪاري لنڪ ذريعي ايپ انسٽال ڪريو',
          description:
            'تصديق مڪمل ٿيڻ بعد اوھان کي مجاز انسٽاليشن لنڪ يا موقعي تي ئي مدد فراهم ڪئي ويندي۔',
        },
      ],
    },
    documentsSection: {
      heading: 'گھربل دستاويزن جي فھرست',
      subheading:
        'آفيس اچڻ وقت ھيٺيان اصل دستاويز (۽ ھڪ فوٽو ڪاپي سيٽ) گڏ کڻي اچو۔',
      progressLabel: (done, total) => `${total} مان ${done} دستاويز تيار آھن`,
      allReadyMessage: 'آفيس جي دوري لاءِ سڀئي گھربل دستاويز تيار آھن۔',
      clearButton: 'فھرست ٻيھر سيٽ ڪريو',
      items: [
        {
          id: 'cnic',
          title: 'اصل سڃاڻپ ڪارڊ (CNIC)',
          note: 'مدت اندر ھجي، اڳيان ۽ پٺيان صاف فوٽو ڪاپي سان۔',
        },
        {
          id: 'service-card',
          title: 'سرڪاري سروس ڪارڊ يا مقرري آرڊر',
          note: 'حڪومت سنڌ جي لاڳاپيل کاتي طرفان جاري ڪيل۔',
        },
        {
          id: 'pay-slip',
          title: 'تازي پگھار سلپ / پرسنل نمبر',
          note: 'ضلعي اڪائونٽس آفيس يا اڪائونٽنٽ جنرل سنڌ مان پرنٽ ڪيل۔',
        },
        {
          id: 'mobile',
          title: 'ذاتي اسمارٽ فون ۽ رجسٽرڊ موبائيل نمبر',
          note: 'اھو فون آڻيو جنھن تي اي-سسٽم انسٽال ڪرڻي آھي۔',
        },
      ],
    },
    officesSection: {
      heading: 'علائقائي تصديقي آفيسون',
      subheading:
        'پنھنجي ڊويزن چونڊيو ۽ لاڳاپيل تصديقي ڪائونٽر ۽ آفيس جا وقت ڏسو۔',
      selectRegionLabel: 'ڊويزن چونڊيو',
      deskLabel: 'ڪائونٽر / ونگ',
      addressLabel: 'آفيس جو پتو',
      hoursLabel: 'ملاقات جا وقت',
      breakLabel: 'وقفو',
      holidayNote:
        'ڇنڇر، آچر ۽ حڪومت سنڌ طرفان اعلانيل عام موڪلن تي آفيسون بند رھنديون۔',
    },
    footer: {
      copyright: '© 2026 حڪومت سنڌ۔ سڀ حق محفوظ آھن۔',
      department: 'اي-سسٽم ملازم تصديق ۽ ڊجيٽل سروسز پورٽل',
      notice:
        'پنھنجو سڃاڻپ ڪارڊ نمبر، او ٽي پي يا پاسورڊ ڪنھن به غير مجاز شخص سان شيئر نه ڪريو۔',
    },
  },
  ur: {
    dir: 'rtl',
    langName: 'اردو',
    govTitle: 'حکومت سندھ',
    portalLabel: 'ای-سسٹم ایپلیکیشن پورٹل',
    nav: {
      download: 'ڈاؤن لوڈ',
      instructions: 'ہدایات',
      documents: 'دستاویزات',
      offices: 'دفاتر',
    },
    officeHoursCta: 'دفتری اوقات',
    heroKicker: 'سرکاری ملازمین پورٹل · انفارمیشن، سائنس اینڈ ٹیکنالوجی ونگ',
    heroTitle: 'ای-سسٹم موبائل ایپلیکیشن',
    heroSubtitle:
      'حکومت سندھ کے مجاز ملازمین ذیل میں ایپلیکیشن کی تفصیلات دیکھ سکتے ہیں۔ ڈاؤن لوڈ کے لیے متعلقہ دفتر میں ذاتی تصدیق لازمی ہے۔',
    downloadSection: {
      heading: 'ایپلیکیشن ڈاؤن لوڈ',
      metaLine: 'حکومت سندھ کے ملازمین · اینڈرائیڈ اور آئی او ایس · ذاتی تصدیق لازمی',
      employeeIdLabel: 'شناختی کارڈ یا پرسنل نمبر (اختیاری)',
      employeeIdPlaceholder: 'مثال: 42101-1234567-1 یا P-104829',
      employeeIdHint: 'صرف پرنٹ شدہ تصدیقی سلپ کے لیے استعمال ہوگا۔ کوئی ڈیٹا محفوظ نہیں ہوتا۔',
      androidTitle: 'اینڈرائیڈ کے لیے ای-سسٹم',
      androidMeta: 'اینڈرائیڈ 9.0 یا جدید · سرکاری ریلیز',
      androidButton: 'اینڈرائیڈ ڈاؤن لوڈ',
      iosTitle: 'آئی او ایس کے لیے ای-سسٹم',
      iosMeta: 'آئی او ایس 14.0 یا جدید · سرکاری بلڈ',
      iosButton: 'آئی او ایس ڈاؤن لوڈ',
      checkingLabel: 'تصدیق کی حیثیت چیک کی جا رہی ہے...',
      preNotice:
        'براہ کرم نوٹ کریں: غیر تصدیق شدہ ڈیوائسز کے لیے آن لائن ڈاؤن لوڈ محدود ہے۔ ایپ انسٹال کرنے سے پہلے متعلقہ دفتر میں تصدیق مکمل کریں۔',
    },
    errorPanel: {
      label: 'ڈاؤن لوڈ روک دیا گیا · خرابی ERR-ESYS-403',
      title: 'ڈاؤن لوڈ کے لیے دفتری تصدیق لازمی ہے',
      message:
        'آپ اس وقت ای-سسٹم ایپلیکیشن آن لائن ڈاؤن لوڈ نہیں کر سکتے۔ انسٹالیشن کی اجازت سے قبل آپ کی ملازم پروفائل اور موبائل ڈیوائس کی ذاتی تصدیق ضروری ہے۔',
      subMessage:
        'براہ کرم اپنے اصل دستاویزات کے ساتھ متعلقہ حکومت سندھ دفتر (ڈسٹرکٹ اکاؤنٹس آفس، ڈائریکٹوریٹ آئی ٹی سیل، یا سندھ سیکریٹریٹ تصدیق ونگ) تشریف لائیں۔',
      refLabel: 'ریفرنس کوڈ',
      platformLabel: 'مطلوبہ پلیٹ فارم',
      employeeLabel: 'شناختی کارڈ / پرسنل نمبر',
      notProvided: 'درج نہیں کیا گیا',
      timeLabel: 'کوشش کا وقت',
      actionTaken: 'لازمی اقدام',
      actionTakenValue: 'متعلقہ دفتر تشریف لائیں',
      copyRef: 'کوڈ کاپی کریں',
      copied: 'کاپی ہو گیا',
      retryButton: 'دوبارہ کوشش کریں',
      printButton: 'تصدیقی سلپ پرنٹ کریں',
      jumpToSteps: 'ہدایات دیکھیں',
    },
    instructionsSection: {
      heading: 'تصدیق مکمل کرنے کا طریقہ',
      subheading:
        'اپنے سروس ریکارڈ کی تصدیق اور ای-سسٹم ایپ تک رسائی حاصل کرنے کے لیے درج ذیل چار مراحل پر عمل کریں۔',
      steps: [
        {
          number: '01.',
          title: 'اپنے اصل دستاویزات تیار کریں',
          description:
            'اصل شناختی کارڈ، سرکاری سروس کارڈ یا تقرری آرڈر، اور تازہ ترین کمپیوٹرائزڈ پے سلپ (پرسنل نمبر سمیت) ہمراہ رکھیں۔',
        },
        {
          number: '02.',
          title: 'دفتری اوقات میں متعلقہ دفتر جائیں',
          description:
            'پیر سے جمعہ تک ڈسٹرکٹ اکاؤنٹس آفس، ڈویژنل ڈائریکٹوریٹ، یا سندھ سیکریٹریٹ کے آئی ٹی اینڈ ویری فکیشن ڈیسک پر تشریف لائیں۔',
        },
        {
          number: '03.',
          title: 'بائیومیٹرک اور ڈیوائس تصدیق مکمل کریں',
          description:
            'تصدیقی افسر آپ کی ملازمت کی تصدیق کر کے آپ کے موبائل فون کو ای-سسٹم تک رسائی کے لیے رجسٹر کرے گا۔',
        },
        {
          number: '04.',
          title: 'سرکاری لنک کے ذریعے ایپ انسٹال کریں',
          description:
            'تصدیق مکمل ہونے کے بعد آپ کو مجاز انسٹالیشن لنک یا موقع پر ہی رہنمائی فراہم کی جائے گی۔',
        },
      ],
    },
    documentsSection: {
      heading: 'مطلوبہ دستاویزات کی فہرست',
      subheading:
        'دفتر تشریف لاتے وقت درج ذیل اصل دستاویزات (اور ایک فوٹو کاپی سیٹ) ہمراہ لائیں۔',
      progressLabel: (done, total) => `${total} میں سے ${done} دستاویزات تیار ہیں`,
      allReadyMessage: 'دفتری وزٹ کے لیے تمام مطلوبہ دستاویزات تیار ہیں۔',
      clearButton: 'فہرست ری سیٹ کریں',
      items: [
        {
          id: 'cnic',
          title: 'اصل کمپیوٹرائزڈ شناختی کارڈ (CNIC)',
          note: 'کارآمد اور مدت کے اندر ہو، آگے اور پیچھے کی صاف فوٹو کاپی کے ساتھ۔',
        },
        {
          id: 'service-card',
          title: 'سرکاری سروس کارڈ یا تقرری آرڈر',
          note: 'حکومت سندھ کے متعلقہ محکمے کی جانب سے جاری کردہ۔',
        },
        {
          id: 'pay-slip',
          title: 'تازہ ترین پے سلپ / پرسنل نمبر',
          note: 'ڈسٹرکٹ اکاؤنٹس آفس یا اکاؤنٹنٹ جنرل سندھ سے پرنٹ شدہ۔',
        },
        {
          id: 'mobile',
          title: 'ذاتی اسمارٹ فون اور رجسٹرڈ موبائل نمبر',
          note: 'وہی فون لائیں جس پر ای-سسٹم ایپ انسٹال کی جانی ہے۔',
        },
      ],
    },
    officesSection: {
      heading: 'علاقائی تصدیقی دفاتر',
      subheading:
        'متعلقہ تصدیقی کاؤنٹر اور دفتری اوقات دیکھنے کے لیے اپنا ڈویژن منتخب کریں۔',
      selectRegionLabel: 'ڈویژن منتخب کریں',
      deskLabel: 'کاؤنٹر / ونگ',
      addressLabel: 'دفتر کا پتہ',
      hoursLabel: 'ملاقات کے اوقات',
      breakLabel: 'وقفہ',
      holidayNote:
        'ہفتہ، اتوار اور حکومت سندھ کی جانب سے اعلان کردہ عام تعطیلات پر دفاتر بند رہیں گے۔',
    },
    footer: {
      copyright: '© 2026 حکومت سندھ۔ جملہ حقوق محفوظ ہیں۔',
      department: 'ای-سسٹم ملازم تصدیق و ڈیجیٹل سروسز پورٹل',
      notice:
        'اپنا شناختی کارڈ نمبر، او ٹی پی یا پاسورڈ کسی بھی غیر مجاز شخص یا ویب سائٹ کے ساتھ شیئر نہ کریں۔',
    },
  },
};
