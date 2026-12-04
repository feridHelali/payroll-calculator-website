// ─────────────────────────────────────────────────────────────────────────────
// كل ما يتغيّر يوجد هنا: الإصدار، روابط التحميل، البصمة، الاتصال.
// القيم الفارغة تُخفي العنصر المرتبط بها حتى تُملأ.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  url: 'https://payroll-calculator.onrender.com',
  name: 'حاسبة الأجور',
  nameLatin: 'PayrollCalculator',
  publisher: 'AlfaComputers',
  author: 'لزهر اللطاوي',
  authorLatin: 'Lazhar LATAOUI',
  country: 'TN',
};

// Les gros fichiers ne sont jamais dans le dépôt : ce sont les fichiers de la « release » GitHub de CE dépôt (public),
// renommés sans numéro de version pour que releases/latest/download/… pointe toujours vers la dernière.
const releases = 'https://github.com/feridHelali/payroll-calculator-website/releases/latest/download';

export const release = {
  version: '1.0.0',
  date: '2026-12',
  stage: 'النسخة التجريبية للخبراء',
  requirements: 'Windows 10 (1809 أو أحدث) أو Windows 11، 64 بت',
  exe: 'PayrollCalculator.Wpf.exe',
  setup: {
    url: `${releases}/PayrollCalculator-Setup.exe`,
    file: 'PayrollCalculator-Setup.exe',
    sizeLabel: '49 م.ب',
    sha256: '9fea4ba010b842bfc8e9e8f483291bf355a888e99007ad7462a7e804628eb378',
  },
  portable: {
    url: `${releases}/PayrollCalculator-Portable.zip`,
    file: 'PayrollCalculator-Portable.zip',
    sizeLabel: '68 م.ب',
    sha256: 'cbc5f8d77eb380cd9811a60b89af9a9d479f50c4c500a4e4bf0dcafc076a3073',
  },
  sums: `${releases}/SHA256SUMS.txt`,
};

// Identité légale de l'éditeur : données d'entreprise publiques uniquement (les mêmes que sur le site Justicia).
export const company = {
  legalName: 'ALFA COMPUTERS ET CONSULTINGS',
  form: 'مؤسسة فردية (شخص طبيعي)',
  owner: 'فريد بن علي الهلالي',
  ownerLatin: 'Ferid ben Ali HELALI',
  rne: '1100616S',
  taxId: '1100616/S/A/P/000',
  address: '4 نهج الميناء، شارع فرحات حشاد، 5100 المهدية، تونس',
};

export const contact = {
  person: 'Ferid HELALI',
  whatsapp: '21622457916',
  phoneDisplay: '+216 22 45 79 16',
  phoneHref: '+21622457916',
  email: '', // TODO: البريد العام للتواصل (مخفي ما دام فارغاً)
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
export function mailLink(subject: string): string {
  return contact.email ? `mailto:${contact.email}?subject=${encodeURIComponent(subject)}` : '';
}

export const messages = {
  general: 'السلام عليكم، أرغب في معرفة المزيد عن برنامج حاسبة الأجور.',
  serial: 'السلام عليكم، أرغب في الحصول على رقم ترخيص لبرنامج حاسبة الأجور (النسخة التجريبية للخبراء).',
  install: 'السلام عليكم، أحتاج إلى مساعدة في تثبيت برنامج حاسبة الأجور أو تفعيله.',
  agreements: 'السلام عليكم، لديّ نصوص اتفاقيات مشتركة قطاعية وملاحقها (الرائد الرسمي) لإضافتها إلى حاسبة الأجور.',
  feedback: 'السلام عليكم، لديّ ملاحظة حول برنامج حاسبة الأجور: ',
};

export const team = [
  { name: 'لزهر اللطاوي', latin: 'Lazhar LATAOUI', role: 'صاحب فكرة البرنامج', line: '' },
  { name: 'AlfaComputers', latin: 'Ferid HELALI', role: 'التطوير والملكية الفكرية والدعم', line: 'نطوّر البرنامج ونرافق مستعمليه في التثبيت والتفعيل والتحديث.' },
];
