// ─────────────────────────────────────────────────────────────
//  Commercial License — OLD CITY TRADING L.L.C
//  Values are copied exactly as printed on the certified e-document
//  issued by Dubai Department of Economy and Tourism
//  (public/docs/old-city-trading-license.pdf, printed 18/11/2026 13:50).
//  Where the PDF prints a value in both languages, both are kept as { en, ar }.
//  Do not round, reformat or translate these values.
// ─────────────────────────────────────────────────────────────

export const licensePdf = {
  src: '/docs/old-city-trading-license.pdf',
  fileName: 'Old-City-Trading-LLC-Commercial-License-1667048.pdf'
}

export const license = {
  licenseNo: '1667048',
  mainLicenseNo: '1667048',
  registerNo: '2952614',
  companyName: { en: 'OLD CITY TRADING L.L.C', ar: 'اولد سيتي للتجارة ذ.م.م' },
  businessName: { en: 'OLD CITY TRADING L.L.C', ar: 'اولد سيتي للتجارة ذ.م.م' },
  category: { en: 'Dubai Department of Economy and Tourism', ar: 'دائرة الاقتصاد والسياحة بدبي' },
  legalType: {
    en: 'Limited Liability Company - Single Owner(LLC - SO)',
    ar: 'شركة ذات مسؤولية محدودة - الشخص الواحد (ذ.م.م.)'
  },
  issueDate: '18/11/2026',
  expiryDate: '17/11/2027',
  // TODO(license): "D&B D-U-N-S ® No." and "DCCI No." are blank on the PDF — not shown on the page.

  activities: [
    { en: 'Building & Construction Materials Trading', ar: 'تجارة مواد البناء', status: { en: 'Active', ar: 'فعال' } }
  ],

  members: [
    {
      no: '2123803',
      name: {
        en: 'OLD CITY CONSTRUCTION & DEMOLITION WASTE RECYCLING CO. L.L.C',
        ar: 'اولد سيتي لمعالجة النفايات الإنشائية شركة الشخص الواحد ذ.م.م'
      },
      nationality: { en: 'United Arab Emirates', ar: 'الامارات' },
      role: { en: 'Shares Owner', ar: 'مالك حصص' },
      share: '100.00%'
    },
    {
      no: '1358049',
      name: { en: 'MANZOOR HUSSAIN TAJIA KHAN', ar: 'منظور حسين تاجيا خان' },
      nationality: { en: 'Commonwealth of Dominica', ar: 'دومنيكا دول الكومنولث' },
      role: { en: 'Manager', ar: 'مدير' },
      share: ''
    }
  ],

  address: {
    // The PDF prints the address in Arabic only. TODO(license): text extraction gives the office
    // number as "15/10-041L" while the rendered page shows "L15/10-041"; the rendered form is used.
    text: 'مكتب رقم L15/10-041 - ملك مركز برجمان (ش.ذ.م.م) - منخول',
    parcelId: '317-983',
    mobile: '971-55-6389966',
    email: 'seatowersand@gmail.com'
    // TODO(license): "P.O. Box", "Phone No" and "Fax No" are blank on the PDF — not shown.
  },

  register: {
    registerNo: '2952614',
    mainLicenseNo: '1667048',
    regDate: '18/11/2026',
    expiryDate: '17/11/2027',
    paidCapital: '300,000',
    shares: '300',
    currency: { en: 'UAE Dirhams', ar: 'درهم إماراتي' }
    // TODO(license): "Nominated" capital is blank on the PDF — not shown.
  },

  receipt: {
    receiptNo: '17575174',
    receiptDate: '18/11/2026',
    procedure: { en: 'Issue License', ar: 'Issue License' },
    pvNo: '26041277',
    paymentMode: { en: 'eGovernment Online Payment', ar: 'eGovernment Online Payment' },
    amountInWords: { en: 'Eleven Thousand Two Hundred and Twenty Dirhams', ar: 'إحدى عشر ألفا ومئتان وعشرون درهماً' }
  },

  printed: '18/11/2026 13:50'
}

/** Parses "dd/mm/yyyy" into a local Date at the end of that day. */
export function parseDmy(s) {
  const [d, m, y] = s.split('/').map(Number)
  return new Date(y, m - 1, d, 23, 59, 59)
}
