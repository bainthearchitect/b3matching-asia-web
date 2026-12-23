import React, { createContext, useContext, useEffect, useState } from 'react';

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'vi', label: 'VI', name: 'Tiếng Việt' },
  { code: 'hi', label: 'HI', name: 'हिन्दी' },
  { code: 'zh', label: 'ZH', name: '中文' },
  { code: 'ja', label: 'JA', name: '日本語' },
  { code: 'ko', label: 'KO', name: '한국어' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'es', label: 'ES', name: 'Español' },
];

const TRANSLATIONS = {
  en: {
    navHome: 'Home',
    navPackages: 'Packages',
    navSectors: 'Sectors',
    navAbout: 'About',
    navBEnglish: 'B-English',
    navContact: 'Contact',
    navAdmin: 'Admin CRM',
    ctaDeck: 'Request Deck',
    heroBadge: 'Go-To-Market Partner in Vietnam',
    heroTitleA: 'Your',
    heroTitleHighlight: 'Go-To-Market',
    heroTitleB: 'Partner in Vietnam',
    heroSub:
      'We help foreign companies enter Vietnam by combining market intelligence, business development execution and strategic local introductions. We act as your Vietnam commercial partner, not just a consultant.',
    heroExplore: 'Explore Packages',
    storyHeading: 'How we take you into Vietnam',
    storySub: 'Scroll through our 4-step commercial execution playbook.',
    packagesHeading: 'Three clear ways to enter Vietnam',
    packagesSub: 'From a rapid diagnostic scan to a dedicated local commercial representative.',
    newsletterTitle: 'Stay ahead of Vietnam tech & FDI opportunities',
    newsletterPlaceholder: 'Enter your work email',
    newsletterBtn: 'Subscribe',
  },
  vi: {
    navHome: 'Trang chủ',
    navPackages: 'Gói dịch vụ',
    navSectors: 'Lĩnh vực',
    navAbout: 'Giới thiệu',
    navBEnglish: 'B-English',
    navContact: 'Liên hệ',
    navAdmin: 'Quản trị CRM',
    ctaDeck: 'Nhận hồ sơ',
    heroBadge: 'Đối tác Go-To-Market tại Việt Nam',
    heroTitleA: 'Đối tác',
    heroTitleHighlight: 'Mở rộng Thị trường',
    heroTitleB: 'tại Việt Nam',
    heroSub:
      'Chúng tôi giúp doanh nghiệp nước ngoài gia nhập thị trường Việt Nam bằng nghiên cứu thị trường, phát triển kinh doanh thực chiến và kết nối đối tác chiến lược.',
    heroExplore: 'Xem các gói',
    storyHeading: 'Lộ trình đưa doanh nghiệp vào Việt Nam',
    storySub: 'Cuộn để khám phá quy trình 4 bước triển khai thương mại.',
    packagesHeading: 'Ba gói dịch vụ mở rộng thị trường',
    packagesSub: 'Từ báo cáo đánh giá nhanh đến đại diện thương mại chuyên trách tại Việt Nam.',
    newsletterTitle: 'Cập nhật cơ hội công nghệ & FDI tại Việt Nam',
    newsletterPlaceholder: 'Nhập email công việc của bạn',
    newsletterBtn: 'Đăng ký',
  },
  hi: {
    navHome: 'होम',
    navPackages: 'पैकेज',
    navSectors: 'सेक्टर',
    navAbout: 'हमारे बारे में',
    navBEnglish: 'B-English',
    navContact: 'संपर्क',
    navAdmin: 'एडमिन CRM',
    ctaDeck: 'डेक मंगवाएं',
    heroBadge: 'वियतनाम में गो-टू-मार्केट पार्टनर',
    heroTitleA: 'वियतनाम में आपका',
    heroTitleHighlight: 'गो-टू-मार्केट',
    heroTitleB: 'पार्टनर',
    heroSub:
      'हम मार्केट इंटेलिजेंस, बिजनेस डेवलपमेंट और रणनीतिक स्थानीय परिचय के साथ विदेशी कंपनियों को वियतनाम में प्रवेश करने में मदद करते हैं।',
    heroExplore: 'पैकेज देखें',
    storyHeading: 'हम आपको वियतनाम में कैसे लाते हैं',
    storySub: 'हमारी 4-चरणीय व्यावसायिक प्रक्रिया देखने के लिए स्क्रॉल करें।',
    packagesHeading: 'वियतनाम में प्रवेश के तीन स्पष्ट तरीके',
    packagesSub: 'त्वरित मार्केट स्कैन से लेकर समर्पित स्थानीय कमर्शियल प्रतिनिधि तक।',
    newsletterTitle: 'वियतनाम टेक और FDI अपडेट्स प्राप्त करें',
    newsletterPlaceholder: 'अपना वर्क ईमेल दर्ज करें',
    newsletterBtn: 'सब्सक्राइब करें',
  },
  zh: {
    navHome: '首页',
    navPackages: '服务套餐',
    navSectors: '重点行业',
    navAbout: '关于我们',
    navBEnglish: 'B-English',
    navContact: '联系我们',
    navAdmin: 'CRM后台',
    ctaDeck: '获取方案书',
    heroBadge: '越南市场进入合作伙伴',
    heroTitleA: '您在越南的',
    heroTitleHighlight: 'Go-To-Market',
    heroTitleB: '商业伙伴',
    heroSub: '我们结合市场情报、本地商务拓展执行和战略人脉引荐，助力国际企业高效进入越南市场。',
    heroExplore: '查看套餐',
    storyHeading: '我们如何助您进入越南',
    storySub: '向下滚动浏览我们的四步商业落地流程。',
    packagesHeading: '进入越南的三种清晰合作模式',
    packagesSub: '从快速市场扫描到专属本地商业代表。',
    newsletterTitle: '订阅越南科技与FDI市场洞察',
    newsletterPlaceholder: '输入工作邮箱',
    newsletterBtn: '订阅',
  },
  ja: {
    navHome: 'ホーム',
    navPackages: 'プラン',
    navSectors: '重点分野',
    navAbout: '会社概要',
    navBEnglish: 'B-English',
    navContact: 'お問い合わせ',
    navAdmin: '管理 CRM',
    ctaDeck: '資料請求',
    heroBadge: 'ベトナム市場参入パートナー',
    heroTitleA: 'ベトナムでの',
    heroTitleHighlight: 'Go-To-Market',
    heroTitleB: 'パートナー',
    heroSub: '市場調査、現地ビジネス開発実行、戦略的パートナー紹介を組み合わせ、海外企業のベトナム参入を支援します。',
    heroExplore: 'プランを見る',
    storyHeading: 'ベトナム進出4ステップ',
    storySub: 'スクロールして実行プロセスをご覧ください。',
    packagesHeading: 'ベトナム参入の3つのプラン',
    packagesSub: '初期リサーチから専任の現地営業代行まで対応。',
    newsletterTitle: 'ベトナムのTech・FDI最新情報を受け取る',
    newsletterPlaceholder: 'メールアドレスを入力',
    newsletterBtn: '購読する',
  },
  ko: {
    navHome: '홈',
    navPackages: '패키지',
    navSectors: '핵심 산업',
    navAbout: '소개',
    navBEnglish: 'B-English',
    navContact: '문의',
    navAdmin: '관리자 CRM',
    ctaDeck: '소개서 요청',
    heroBadge: '베트남 시장 진출 파트너',
    heroTitleA: '베트남',
    heroTitleHighlight: 'Go-To-Market',
    heroTitleB: '파트너',
    heroSub: '시장 인텔리전스, 현지 사업 개발 실행, 전략적 네트워크 연결로 해외 기업의 베트남 진출을 돕습니다.',
    heroExplore: '패키지 보기',
    storyHeading: '베트남 진출 4단계 프로세스',
    storySub: '스크롤하여 실행 로드맵을 확인하세요.',
    packagesHeading: '베트남 시장 진입 3가지 패키지',
    packagesSub: '기초 시장 조사부터 전담 현지 영업 대표까지.',
    newsletterTitle: '베트남 테크 & FDI 뉴스레터 구독',
    newsletterPlaceholder: '업무용 이메일 입력',
    newsletterBtn: '구독하기',
  },
  fr: {
    navHome: 'Accueil',
    navPackages: 'Offres',
    navSectors: 'Secteurs',
    navAbout: 'À propos',
    navBEnglish: 'B-English',
    navContact: 'Contact',
    navAdmin: 'Admin CRM',
    ctaDeck: 'Recevoir le deck',
    heroBadge: 'Partenaire Go-To-Market au Vietnam',
    heroTitleA: 'Votre partenaire',
    heroTitleHighlight: 'Go-To-Market',
    heroTitleB: 'au Vietnam',
    heroSub:
      'Nous aidons les entreprises internationales à entrer au Vietnam grâce à la veille marché, l’exécution commerciale et les introductions stratégiques.',
    heroExplore: 'Voir les offres',
    storyHeading: 'Comment nous vous lançons au Vietnam',
    storySub: 'Faites défiler notre méthode en 4 étapes.',
    packagesHeading: 'Trois formules claires pour le Vietnam',
    packagesSub: 'Du scan de marché rapide au représentant commercial dédié.',
    newsletterTitle: 'Restez informé des opportunités Tech & FDI',
    newsletterPlaceholder: 'Votre e-mail professionnel',
    newsletterBtn: 'S’abonner',
  },
  es: {
    navHome: 'Inicio',
    navPackages: 'Paquetes',
    navSectors: 'Sectores',
    navAbout: 'Nosotros',
    navBEnglish: 'B-English',
    navContact: 'Contacto',
    navAdmin: 'Admin CRM',
    ctaDeck: 'Solicitar deck',
    heroBadge: 'Socio Go-To-Market en Vietnam',
    heroTitleA: 'Tu socio',
    heroTitleHighlight: 'Go-To-Market',
    heroTitleB: 'en Vietnam',
    heroSub:
      'Ayudamos a empresas extranjeras a entrar en Vietnam combinando inteligencia de mercado, ejecución comercial e introducciones estratégicas.',
    heroExplore: 'Ver paquetes',
    storyHeading: 'Cómo te llevamos a Vietnam',
    storySub: 'Desplázate por nuestro método en 4 pasos.',
    packagesHeading: 'Tres formas claras de entrar en Vietnam',
    packagesSub: 'Desde un análisis inicial hasta un representante comercial local.',
    newsletterTitle: 'Recibe insights de Tech e inversión FDI en Vietnam',
    newsletterPlaceholder: 'Tu correo corporativo',
    newsletterBtn: 'Suscribirse',
  },
};

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (k) => TRANSLATIONS.en[k] || k,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      return localStorage.getItem('b3_lang') || 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('b3_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = (code) => {
    if (TRANSLATIONS[code]) setLangState(code);
  };

  const t = (key) => TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || key;

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
