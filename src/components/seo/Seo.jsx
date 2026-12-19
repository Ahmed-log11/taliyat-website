import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// يضبط عنوان كل صفحة ووصفها في قوقل حسب الرابط.
// الصفحات اللي مو في القائمة (مثل «قريبًا» أو الروابط الغلط) تاخذ noindex
// عشان ما تطلع في نتائج البحث وهي فاضية.
const SITE = 'https://altaliyat.org.sa';
const ORG = 'مؤسسة التاليات للمقارئ القرآنية';
const DEFAULT_DESC =
  'مؤسسة التاليات للمقارئ القرآنية — الريادة والتميز في تمكين التاليات بالقرآن الكريم علمياً ومهارياً.';

const PAGES = {
  '/': { title: ORG, desc: DEFAULT_DESC },
  '/about': { title: 'من نحن', desc: `تعرّف على ${ORG}: رؤيتها ورسالتها وأهدافها.` },
  '/about/board-members': { title: 'أعضاء مجلس الأمناء', desc: `أعضاء مجلس أمناء ${ORG}.` },
  '/about/executive-director': { title: 'المدير التنفيذي', desc: `المدير التنفيذي لـ${ORG}.` },
  '/about/organizational-structure': { title: 'الهيكل التنظيمي', desc: `الهيكل التنظيمي لـ${ORG}.` },
  '/about/strategic-directions': { title: 'التوجهات الاستراتيجية', desc: `التوجهات الاستراتيجية لـ${ORG}.` },
  '/about/license-certificate': { title: 'شهادة ترخيص المؤسسة', desc: `شهادة ترخيص ${ORG}، ترخيص رقم 1100541500.` },
  '/governance/bylaws': { title: 'اللائحة الأساسية', desc: `اللائحة الأساسية لـ${ORG}.` },
  '/governance/board-minutes': { title: 'محاضر اجتماعات مجلس الأمناء', desc: `محاضر اجتماعات مجلس أمناء ${ORG}.` },
  '/governance/policies': { title: 'سياسات ولوائح المؤسسة', desc: `سياسات ولوائح ${ORG}.` },
};

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    const page = PAGES[path];
    const title = page ? (path === '/' ? ORG : `${page.title} | ${ORG}`) : ORG;
    const desc = page ? page.desc : DEFAULT_DESC;
    const url = `${SITE}${path === '/' ? '/' : path}`;

    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('name', 'robots', page ? 'index, follow' : 'noindex, follow');

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
  }, [pathname]);

  return null;
}
