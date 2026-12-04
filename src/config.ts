// ─────────────────────────────────────────────────────────────────────────────
// كل ما يتغيّر يوجد هنا: الإصدار، روابط التحميل، البصمة، الاتصال.
// القيم الفارغة تُخفي العنصر المرتبط بها حتى تُملأ.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  url: 'https://payroll-calculator-83hz.onrender.com',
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
    sha256: 'beba15eaf199f81cf95ad4684b1eb926b95a9885db57c4b65f6ff0c614eb4304',
  },
  portable: {
    url: `${releases}/PayrollCalculator-Portable.zip`,
    file: 'PayrollCalculator-Portable.zip',
    sizeLabel: '68 م.ب',
    sha256: 'b26ff7e56f947d9b531ff015a55c3cebdbbb29f26234a401f31e896d0bf6444f',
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
  email: 'helaliferid@gmail.com', // publié à la demande du propriétaire (2026-12-04)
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
  // Courriels publiés à la demande du propriétaire (2026-12-04), les mêmes que sur le site Justicia.
  { name: 'لزهر اللطاوي', latin: 'Lazhar LATAOUI', role: 'صاحب فكرة البرنامج', line: '', email: 'chadiadem@gmail.com' },
  { name: 'AlfaComputers', latin: 'Ferid HELALI', role: 'التطوير والملكية الفكرية والدعم', line: 'نطوّر البرنامج ونرافق مستعمليه في التثبيت والتفعيل والتحديث.', email: 'helaliferid@gmail.com' },
];
