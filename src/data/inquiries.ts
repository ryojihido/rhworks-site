export interface InquiryTemplate {
  title: string;
  fields: string[];
  notice?: string;
}

export const mangaTemplates: Record<'ja' | 'en', InquiryTemplate> = {
  ja: {
    title: '漫画制作のご依頼用テンプレート',
    fields: [
      '会社名・ご担当者名',
      'ご依頼内容',
      '掲載媒体',
      '分量・更新頻度',
      'ご希望のスケジュール',
      'ご予算',
      '生成AIの利用に関する規定・ご希望',
      'その他',
    ],
  },
  en: {
    title: 'manga commission template',
    fields: [
      'Company and contact name',
      'Project description',
      'Publication or platform',
      'Page count and release frequency',
      'Preferred schedule',
      'Budget',
      'Policies or preferences on generative AI',
      'Other details',
    ],
  },
};

interface InquiryText {
  title: string;
  body: string;
  points: string[];
  template?: InquiryTemplate;
}

export interface Inquiry {
  id: string;
  ja: InquiryText;
  en: InquiryText;
}

// どちらも任意。確認日は本文を確認した時だけ YYYY-MM-DD で入力。
export const availability = { ja: '', en: '', checked: '' };
export const services: Inquiry[] = [
  {
    id: 'tools',
    ja: {
      title: '商業漫画制作におけるAI技術の導入・運用検証',
      body: '現役の商業漫画家の立場から、AI技術の導入に伴う制作工程の検証、業務効率化、情報管理や安全運用を考慮したワークフローの設計・改善についてご相談いただけます。',
      points: [
        '漫画制作工程へのAI技術の導入・活用検証',
        '未公開原稿や機密情報の取り扱いを考慮した運用設計',
        'AI製品・サービスの制作現場における実用性評価',
        '出版社や制作チームの方針に応じた活用方法の検討',
      ],
      template: {
        title: 'AI実務検証のご相談用テンプレート',
        notice: '初回のご相談では、未公開の製品情報・原稿・機密資料等の送付はお控えください。',
        fields: [
          '会社名・ご担当者名',
          'ご相談の目的・現在の課題',
          '対象となる製品・サービス・制作工程',
          'ご希望の検証内容・対応範囲',
          'ご希望の成果物（レポート・改善提案等）',
          'ご希望のスケジュール',
          'ご予算',
          '秘密保持契約（NDA）の要否',
          'その他',
        ],
      },
    },
    en: {
      title: 'Introducing and evaluating AI in commercial manga production',
      body: 'As a working manga artist, I can help you assess how AI fits into your production process, improve efficiency and design workflows that account for data handling and safe use.',
      points: [
        'Testing how AI fits into each stage of manga production',
        'Designing procedures for handling unpublished manuscripts and confidential information',
        'Evaluating AI products and services in practical production settings',
        'Exploring ways to use AI in line with publisher and production team policies',
      ],
      template: {
        title: 'AI evaluation inquiry template',
        notice: 'Please leave out unreleased product information, manuscripts and confidential materials when you first get in touch.',
        fields: [
          'Company and contact name',
          'Goals and current challenges',
          'Product, service or production process to evaluate',
          'Requested tests and scope of work',
          'Preferred deliverables (report, recommendations, etc.)',
          'Preferred schedule',
          'Budget',
          'Whether a non-disclosure agreement (NDA) is required',
          'Other details',
        ],
      },
    },
  },
];
