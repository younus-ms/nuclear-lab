# مختبر الطاقة الذرية والنووية — Atomic & Nuclear Energy Lab

**100 محطة تفاعلية في فيزياء الذرة والنواة والطاقة النووية، في ملف واحد يعمل بدون إنترنت.**

- الملف: `Atomic-Nuclear-Lab.html` (نحو 290 ك.ب). افتحه بالنقر المزدوج، لا يحتاج سيرفراً ولا شبكة.
- العربية افتراضية، وزر واحد يبدّل إلى الإنجليزية، والاختيار محفوظ على الجهاز.
- كل محطة لها رابط مباشر: `#s1` إلى `#s100`، ومع `?lang=en` تُفتح بالإنجليزية.
- كل رقم على الشاشة محسوب من معادلة المحطة لحظة العرض: لا صورة مرسومة مسبقاً ولا قيمة محفوظة.

![الشاشة الرئيسية](screenshot-home.png)

## داخل كل محطة

| العنصر | الوصف |
|---|---|
| المقابض | متغيّرات المحطة، وكل حركة تعيد الحساب والرسم معاً |
| الرسم | مبني من نفس أرقام الحساب: منحنى أو مخطط أو نواة أو ميزانية طاقة |
| شرائح الأرقام | ثلاث قيم مشتقة، كل واحدة بوحدتها |
| الفكرة | الجملة التي تشرح ما يحدث ولماذا |
| المعادلة | الصيغة المستخدمة كما هي مكتوبة في الكود |
| ما تم تبسيطه هنا | الحدود التي يقف عندها النموذج |
| الخلاصة | الرقم الذي يستحق التذكّر |
| المصدر | المرجع الذي بُنيت عليه المحطة |

## المجموعات العشر

1. **الذرة والطيف** (10 محطات): مستويات بور، متسلسلة رايدبرغ، طاقة الفوتون، دي بروي، نصف قطر المدار، عدم اليقين، موزلي، كومبتون، إنتاج الزوج، الكهروضوئية.
2. **النواة والربط**: نصف القطر، عيب الكتلة، منحنى طاقة الربط، حدود صيغة الكتلة، قابلية الانشطار، الكثافة، قيمة Q، طاقة العتبة، وفرة النظائر، النيوترونات الزائدة.
3. **النشاط الإشعاعي**: قانون الاضمحلال، النشاط، وحدات النشاط، سلسلة الموليبدنم-التكنيشيوم، التوازن العلماني، مدى ألفا، طيف بيتا، الكربون-14، مجموع الاضمحلالات، البوتاسيوم في الجسم.
4. **الإشعاع والجرعات**: الغراي، السيفرت، الجرعة الفعالة، التعرض، ميزانية الخلفية، التناقص الأسي، طبقة نصف القيمة، التراكم، معامل الامتصاص، المصدر النقطي.
5. **الانشطار**: الطاقة لكل كيلوغرام، القدرة من الفيض، المقطع العرضي، العوامل الأربعة، العوامل الستة، التفاعلية، زمن الدورة، نمو القدرة، قضبان التحكم، الزينون.
6. **المهدئات واقتصاد النيوترونات**: عدد التصادمات، نسبة التهدئة، الحجم الحرج، الاستغلال الحراري، الفرار من الرنين، الفيض وكثافة القدرة، الاحتراق، نسبة التحويل، العمل الفاصل، عمر الجيل.
7. **الاندماج**: تفاعل D-T، حاجز كولوم، معيار لوسون، الجداء الثلاثي، الطاقة لكل كيلوغرام، معامل الربح، نصف قطر الدوران، الإشعاع المكبح، اندماج الشمس، معدل التفاعل.
8. **الحرارة والتبريد**: حد كارنو، كفاءة المحطة، الحرارة المهدرة، الحرارة المتبقية، تدفق التبريد، كثافة الحرارة، حرارة مركز الوقود، التوربين، برج التبريد، القصور الحراري.
9. **السلامة والحوادث**: الزمن حتى الانصهار، معامل الفراغ، دوبلر، ضغط الاحتواء، اليود-131، الغيمة، الاحتماء، مخزون النواتج، الهيدروجين، تردد تلف القلب.
10. **دورة الوقود والتطبيقات**: حرارة الوقود المستهلك، نشاطه، الحمل الحراري للمستودع، طلب الوقود، المخلفات، المولد النظيري، التكنيشيوم الطبي، التنشيط النيوتروني، الدفع الحراري النووي، اليورانيوم للعالم.

## البناء والاختبار

```bash
node build.mjs    # ينتج dist/Atomic-Nuclear-Lab.html و dist/stations.md
```

الاختبار الذاتي من المتصفح: افتح الملف بـ `?selftest=1`، فيرسم 100 محطة باللغتين ويكتب تقرير JSON في الصفحة. يفشل عند أي خطأ حساب، كانفس فارغ، شريحة ناقصة، أو تسريب لغة.

```bash
google-chrome --headless=new --dump-dom "file:///.../Atomic-Nuclear-Lab.html?selftest=1" > out.html
node check.mjs out.html
```

## ما لا يفعله هذا المختبر

كل محطة نموذج تعليمي بحدوده المكتوبة في سطر «ما تم تبسيطه هنا». لا يوجد هنا وصف عملياتي لبناء جهاز أو مادة، ولا أرقام تصميم سلاح، ولا إجراءات تشغيل مفاعل حقيقي.

---

# Atomic & Nuclear Energy Lab

**100 interactive stations on atomic and nuclear physics in one file that runs offline.**

- File: `Atomic-Nuclear-Lab.html` (about 290 kB). Double-click it; no server, no network.
- Arabic is the default; one button switches to English and the choice is saved on the device.
- Every station has a direct link: `#s1` to `#s100`, and `?lang=en` opens it in English.
- Every number on screen is computed from that station's equation at render time: nothing pre-drawn, nothing stored.

![Station view](screenshot-station-en.png)

## Inside every station

Sliders recompute the drawing and the numbers together, three number tiles, the idea, the equation as written in the code, a line stating what is simplified, the takeaway, and the source.

## Ten groups

Atom and spectrum, nucleus and binding, radioactivity and decay, radiation dose and shielding, fission and the chain reaction, moderation and neutron economy, fusion, heat and cooling, safety and accidents, fuel cycle and applications. `stations.md` lists all 100 with both titles.

## Build and test

```bash
node build.mjs
```

Self-test: open with `?selftest=1`. It renders all 100 stations in both languages and writes a JSON report into the page, failing on any calculation error, blank canvas, missing tile or language leak.

## Scope

Every station is a teaching model with its limits stated on the page. There are no operational instructions for building devices or materials, no weapon design numbers and no real reactor operating procedures.

---

## التشغيل على لينكس · Running on Linux

```bash
./run.sh        # يقدّم الملف على http://localhost:8000 ويطبع الرابط
```
أو افتح `dist/Atomic-Nuclear-Lab.html` بالنقر المزدوج: نفس الملف يعمل بدون سيرفر وبدون إنترنت.
الخطوات على ويندوز فوق زي ما هي؛ لينكس محتاج بس `python3` (موجود في أي توزيعة).

![تشغيل المعمل على لينكس · the lab running on Linux](screenshot-linux.png)

### ما تم التحقق منه · What was verified

- بُني الملف واتفتح في Chrome (headless) على لينكس في ٢٧ ديسمبر ٢٠٢٦: الصفحة اترسمت، ومفيش أخطاء JavaScript في الـ console.
- `run.sh` اتجرّب على لينكس وقدّم الصفحة برد 200.
- الصورة أعلاه لقطة من التشغيل الفعلي، مش رسم توضيحي.
- لم يُجرَّب على ويندوز في الجولة دي؛ خطوات ويندوز فوق متوثّقة من قبل.

Verified on Linux on 27 December 2026: the file was built and opened in headless Chrome with no JavaScript
console errors, `run.sh` served the page over HTTP (200), and the screenshot above comes from that run. It was
not re-tested on Windows in this pass; the Windows steps above are the earlier documented ones.
