/* ==========================================================================
   Avocat DZ — إعدادات الاتصال (قيم نائبة)
   ⚠️ لا تضع هنا سوى مفتاح anon العام. ممنوع وضع service_role أو أي سر.
   التفاصيل في README.md — قسم الإعداد.
   ========================================================================== */
window.MAHAMAT_CONFIG = {
  // عنوان مشروع Supabase — يظهر في Settings → API
  SUPABASE_URL: 'https://YOUR_PROJECT_REF.supabase.co',
  // مفتاح anon public فقط — يظهر في Settings → API
  SUPABASE_ANON_KEY: 'YOUR_SUPABASE_ANON_KEY',
  // وضع التجربة: يُظهر شريطاً علوياً يمنع إدخال بيانات حقيقية
  PILOT_MODE: true,
};

window.MAHAMAT_CONFIGURED =
  !window.MAHAMAT_CONFIG.SUPABASE_URL.includes('YOUR_') &&
  !window.MAHAMAT_CONFIG.SUPABASE_ANON_KEY.includes('YOUR_');
