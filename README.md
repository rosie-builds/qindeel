# قنديل للطاقة الشمسية · Qindeel Solar

موقع شركة متكامل لشركة حلول طاقة شمسية صناعية في مصر — عربي أولًا مع تبديل كامل للإنجليزية واتجاه RTL/LTR.

A production-quality company website for an industrial solar EPC company: Arabic-first with a full English switch, correct RTL/LTR, five pages, and a working savings estimator.

**Live:** https://rosie-builds.github.io/qindeel/

## الشاشات · Screens

| الرئيسية (AR) | لوحة الحلول (AR) |
| --- | --- |
| ![home](docs/01-home-hero-ar.jpg) | ![solutions](docs/02-solutions-ar.jpg) |

| حاسبة التوفير | المشاريع |
| --- | --- |
| ![calculator](docs/03-calculator-ar.jpg) | ![projects](docs/04-projects-ar.jpg) |

| تواصل معنا | English (LTR) |
| --- | --- |
| ![contact](docs/05-contact-ar.jpg) | ![english](docs/06-home-hero-en.jpg) |

| موبايل (AR) | Mobile (EN) |
| --- | --- |
| ![mobile ar](docs/07-mobile-ar.jpg) | ![mobile en](docs/08-mobile-en.jpg) |

## ما يوجد في الموقع · What is in it

- **5 صفحات**: الرئيسية، الحلول، المشاريع، من نحن، تواصل — React Router مع تمرير للأعلى وتحديث عنوان الصفحة والوصف.
- **تبديل لغة كامل**: كل نص مكتوب مرتين (عربي/إنجليزي) في `src/content.js`، ويُبدَّل `lang` و`dir` على `<html>`، ويُحفظ الاختيار في `localStorage`. التخطيط كله بخصائص منطقية (`margin-inline`, `inset-inline`) فينقلب RTL/LTR بدون نسخة ثانية من الـCSS.
- **حاسبة توفير تعمل فعليًا**: فاتورة شهرية + سعر الكيلووات + مساحة السطح ← حجم النظام، الإنتاج السنوي، التوفير، فترة الاسترداد، والمساحة المطلوبة، مع تحذير عندما لا تكفي المساحة.
- **فلترة مشاريع** بالقطاع مع عدّاد لكل قطاع.
- **نموذج تواصل** بتحقق من الحقول وحالة نجاح.
- **خطوط مستضافة محليًا** (El Messiri للعناوين، IBM Plex Sans Arabic للنص، IBM Plex Mono للأرقام) — لا اتصال بـGoogle Fonts وقت التشغيل.
- **تصميم بلا إطار عمل CSS**: نظام تصميم مكتوب يدويًا في `src/styles.css` (خطوط شعرية 1px، لا ظلال، أرقام tabular، شبكة 12 عمود).
- **وصول**: رابط تخطي، حالات تركيز واضحة، `prefers-reduced-motion`، تسميات `aria` للقوائم والفلترة.

## التشغيل · Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
npm run preview
```

## النشر · Deploy

الموقع منشور على GitHub Pages من مجلد `dist` عبر GitHub Actions. لأي نطاق فرعي:

```bash
QINDEEL_BASE=/qindeel/ npm run build
```

`dist/404.html` نسخة من `index.html` حتى تعمل الروابط المباشرة (`/projects`) على GitHub Pages.

## البنية · Structure

```
src/
  content.js          كل نصوص الموقع بالعربي والإنجليزي + بيانات المشاريع
  i18n.jsx            سياق اللغة وتبديل dir/lang
  styles.css          نظام التصميم كاملًا
  components/         Header (مع قائمة موبايل)، Footer، CTA، عناصر مشتركة
  pages/              Home (Hero, Solutions, Stats, Case, Calculator, Process, Quotes)
                      Pages.jsx (Solutions, Projects, About, Contact)
public/
  fonts/              16 ملف woff2 مستضاف محليًا
  img/                6 صور للمشاريع والمحطات
```

## ملاحظة · Note

محتوى الشركة (الأسماء، الأرقام، المشاريع، العنوان، الهاتف) توضيحي لأغراض العرض، وليس لشركة قائمة. الصور مولّدة بالذكاء الاصطناعي.
