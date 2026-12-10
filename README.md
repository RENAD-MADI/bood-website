# BO'D — Marketing Agency Website · موقع بُعد

Website for **BO'D (بُعد)**, a digital marketing agency in Jeddah: home page with services, process and a contact form, plus terms and privacy pages with a sticky table of contents. Plain HTML, CSS and JavaScript: no framework, no build step, full Arabic RTL and responsive.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

| Desktop | Mobile | Privacy page |
|---|---|---|
| ![Home](docs/screenshots/home.jpg) | ![Mobile](docs/screenshots/mobile.jpg) | ![Privacy](docs/screenshots/privacy.jpg) |

**Run:** open `index.html`, or `python -m http.server 8000` and visit http://localhost:8000. The contact form opens a ready WhatsApp message; nothing is stored on a server.

**Fixed in this version:** the tilted 3D grid behind the hero is 130% wide, which made phones widen the page to about 1,500px and slide sideways into a blank area. The grid is now clipped to its section (`.perspective-bg { overflow-x: clip }`).

---

## موقع بُعد | BO’D Website

نسخة HTML + CSS + JavaScript من التصميمات المصوّرة المرسلة.

## الملفات
- `index.html`: الصفحة الرئيسية، الخدمات، المسار، ونموذج التواصل.
- `terms.html`: صفحة الشروط والأحكام وفهرس التنقل.
- `privacy.html`: صفحة سياسة الخصوصية وفهرس التنقل.
- `css/style.css`: التنسيقات ونسخ الجوال والتابلت.
- `js/main.js`: فتح نموذج الاستفسار كرسالة واتساب جاهزة، وتحديد القسم الحالي في الفهرس.
- `assets/bood-logo.png`: شعار معزول من لقطة الشاشة المقدمة. للحصول على أفضل دقة استبدله بملف SVG الأصلي من Figma.

## التشغيل
افتح `index.html` في المتصفح، أو استخدم إضافة Live Server في VS Code. لا تحتاج إلى npm أو تجميع. يلزم الإنترنت لعرض خط Cairo من Google Fonts.

## مطلوب قبل نشر الموقع
1. **مراجعة بيانات الاتصال**: الصفحة الرئيسية في الصورة تعرض `info@boodunseen` و`+9667484993903`، بينما الشروط تعرض `info@boood.sa` و`+966 55 272 2330`. استُخدمت بيانات صفحة الشروط (`boood.sa`) في روابط الاتصال والنموذج لتكون صالحة ومتسقة؛ يرجى تأكيد الأرقام والبريد قبل النشر.
2. **النموذج**: لا يرسل البيانات إلى خادم/قاعدة بيانات؛ يفتح واتساب برسالة جاهزة ويحتاج المستخدم إلى الضغط على إرسال بنفسه. للربط بنظام CRM أو بريد/Backend يجب تطوير endpoint لاحقًا.
3. **صفحات السياسات**: النص من الصور جرى تفريغه/تنظيمه بقدر الإمكان؛ راجعه قانونيًا ونصًا مقابل الملف الأصلي. النصوص بين الأقواس المعقوفة `[ ... ]` بيانات يجب استكمالها من مالك الموقع قبل النشر.
4. روابط مواقع التواصل غير المتوفرة في الصور تظهر كأيقونات غير قابلة للنقر، ولا توجد روابط مخترعة. أضف روابط الحسابات الحقيقية.
5. تأكد من أسماء الخدمات والأرقام والمحتوى والاسم القانوني واسم المدينة.

## ملاحظات التقنية
- دعم عربي وRTL كامل.
- تخطيط responsive، وصول لوحة المفاتيح، وحالات focus.
- كُتبت لوحة الرسم البياني والخلفية الشبكية باستخدام CSS دون وضع الصور الكاملة كخلفيات.
