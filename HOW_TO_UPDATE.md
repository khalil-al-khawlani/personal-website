# 🔄 دليل التعديل على الموقع

## 📖 فهم السيناريو

### الوضع الحالي:
```
الكمبيوتر (المشروع المحلي)
    ↓ (git push)
GitHub (المستودع)
    ↓ (تلقائي)
Vercel (الموقع المنشور)
    ↓
الإنترنت (الزوار يشوفون الموقع)
```

### كيف يعمل النظام:
1. **تعدل الملفات** على الكمبيوتر
2. **ترفع التعديلات** لـ GitHub
3. **Vercel يكتشف التغيير** تلقائياً
4. **ينشر الموقع الجديد** خلال 2-3 دقائق
5. **الزوار يشوفون التحديث** مباشرة

---

## 🖼️ مثال عملي: تغيير صورة

### السيناريو: تريد تغيير صورة البروفايل في Hero

#### الخطوة 1: حضّر الصورة الجديدة
```
1. اختر صورتك الشخصية
2. سمّها: profile.jpg
3. حطها في مجلد: public/images/
```

#### الخطوة 2: عدّل الكود
افتح ملف: `src/components/Hero.tsx`

**ابحث عن هذا السطر:**
```tsx
<ImageWithFallback
  src="https://images.unsplash.com/photo-1737575655055..."
  alt="Profile"
  className="relative w-80 h-80 rounded-full object-cover shadow-2xl border-4 border-white dark:border-gray-800"
/>
```

**غيّره إلى:**
```tsx
<ImageWithFallback
  src="/images/profile.jpg"
  alt="Profile"
  className="relative w-80 h-80 rounded-full object-cover shadow-2xl border-4 border-white dark:border-gray-800"
/>
```

#### الخطوة 3: احفظ الملف
اضغط `Ctrl + S`

#### الخطوة 4: جرب التعديل محلياً
```bash
npm run dev
```
افتح: http://localhost:3000
تأكد أن الصورة تظهر صح

#### الخطوة 5: ارفع التعديل لـ GitHub
```bash
# 1. أضف الملفات المعدلة
git add .

# 2. اكتب رسالة توضح التعديل
git commit -m "Update: Changed profile image"

# 3. ارفع لـ GitHub
git push
```

#### الخطوة 6: انتظر النشر التلقائي
- اذهب إلى: https://vercel.com/dashboard
- ستشوف "Building..." ثم "Ready"
- خلال 2-3 دقائق، الموقع يتحدث تلقائياً

#### الخطوة 7: تحقق من الموقع
افتح: https://khalilalkhwolani.vercel.app
الصورة الجديدة ستظهر!

---

## 📝 أمثلة تعديلات شائعة

### 1. تغيير النص في Hero
**الملف:** `src/components/Hero.tsx`

**ابحث عن:**
```tsx
description: "Full-stack developer specialized in..."
```

**غيّره لأي نص تريده:**
```tsx
description: "النص الجديد هنا..."
```

**ارفع التعديل:**
```bash
git add .
git commit -m "Update: Changed hero description"
git push
```

---

### 2. إضافة مشروع جديد
**الملف:** `src/components/Projects.tsx`

**أضف مشروع في قائمة projects:**
```tsx
{
  title: 'مشروع جديد',
  description: 'وصف المشروع...',
  image: '/images/project-new.jpg',
  tech: ['React', 'Node.js'],
  github: 'https://github.com/username/project',
  demo: null
}
```

**ارفع التعديل:**
```bash
git add .
git commit -m "Add: New project to portfolio"
git push
```

---

### 3. تغيير معلومات التواصل
**الملف:** `src/components/Contact.tsx`

**ابحث عن:**
```tsx
email: 'alkholanycjad@gmail.com',
phone: '+967 776 007 366',
```

**غيّرها:**
```tsx
email: 'newemail@gmail.com',
phone: '+967 XXX XXX XXX',
```

**ارفع التعديل:**
```bash
git add .
git commit -m "Update: Contact information"
git push
```

---

### 4. تغيير الألوان
**الملف:** `src/components/Hero.tsx` (أو أي مكون)

**ابحث عن:**
```tsx
className="text-blue-600"
```

**غيّره لأي لون:**
```tsx
className="text-purple-600"  // بنفسجي
className="text-green-600"   // أخضر
className="text-red-600"     // أحمر
```

**ارفع التعديل:**
```bash
git add .
git commit -m "Update: Changed color scheme"
git push
```

---

## 🎨 إضافة صور جديدة

### الطريقة 1: صور محلية (موصى بها)
```
1. حط الصورة في: public/images/
2. استخدمها في الكود: src="/images/filename.jpg"
3. ارفع الملفات لـ GitHub
```

### الطريقة 2: روابط خارجية
```tsx
// استخدم رابط مباشر
src="https://example.com/image.jpg"
```

---

## 🚀 الأوامر الأساسية

### تشغيل المشروع محلياً:
```bash
npm run dev
```

### بناء المشروع للتأكد من عدم وجود أخطاء:
```bash
npm run build
```

### رفع التعديلات:
```bash
git add .
git commit -m "وصف التعديل"
git push
```

### التحقق من حالة Git:
```bash
git status
```

### رؤية التعديلات:
```bash
git diff
```

---

## 📋 سير العمل الكامل

```
1. عدّل الملفات في VS Code
   ↓
2. احفظ التعديلات (Ctrl + S)
   ↓
3. جرب محلياً (npm run dev)
   ↓
4. تأكد أن كل شيء يعمل
   ↓
5. ارفع لـ GitHub:
   git add .
   git commit -m "وصف التعديل"
   git push
   ↓
6. Vercel ينشر تلقائياً (2-3 دقائق)
   ↓
7. تحقق من الموقع المنشور
```

---

## 🔍 كيف تتابع النشر؟

### في Vercel Dashboard:
1. اذهب إلى: https://vercel.com/dashboard
2. اضغط على مشروعك: `personal-website`
3. ستشوف:
   - ✅ **Building**: جاري البناء
   - ✅ **Ready**: تم النشر بنجاح
   - ❌ **Error**: في خطأ (شوف اللوق)

### في GitHub:
1. اذهب إلى: https://github.com/khalil-al-khawlani/personal-website
2. تبويب "Actions"
3. ستشوف جميع عمليات النشر

---

## 🆘 حل المشاكل

### المشكلة: التعديل ما يظهر في الموقع
**الحل:**
```bash
# 1. تأكد أن التعديل اترفع لـ GitHub
git status

# 2. تأكد من Vercel Dashboard أن النشر تم
# 3. امسح الكاش في المتصفح (Ctrl + Shift + R)
```

### المشكلة: خطأ في البناء
**الحل:**
```bash
# 1. جرب البناء محلياً
npm run build

# 2. إذا في خطأ، صلحه
# 3. ارفع التصليح
git add .
git commit -m "Fix: Build error"
git push
```

### المشكلة: الصورة ما تظهر
**الحل:**
```
1. تأكد أن الصورة في مجلد public/images/
2. تأكد من اسم الملف صحيح
3. تأكد من المسار: /images/filename.jpg
4. ارفع الصورة لـ GitHub
```

---

## 💡 نصائح مهمة

1. **دائماً جرب محلياً** قبل الرفع
2. **اكتب رسائل commit واضحة**
3. **عدّل شيء واحد في كل مرة**
4. **احفظ نسخة احتياطية** قبل التعديلات الكبيرة
5. **استخدم GitHub Desktop** إذا ما تحب Terminal

---

## 🎯 ملخص سريع

```bash
# 1. عدّل الملفات
# 2. احفظ
# 3. جرب محلياً
npm run dev

# 4. ارفع لـ GitHub
git add .
git commit -m "وصف التعديل"
git push

# 5. انتظر 2-3 دقائق
# 6. تحقق من الموقع
```

---

## 📞 تحتاج مساعدة؟

- **Vercel Docs**: https://vercel.com/docs
- **Git Docs**: https://git-scm.com/doc
- **React Docs**: https://react.dev

---

**الآن فاهم السيناريو؟** جرب تعدل شيء بسيط وأخبرني! 🚀