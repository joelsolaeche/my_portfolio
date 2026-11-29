export type Language = 'en' | 'ja';

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      achievements: 'Achievements',
      projects: 'Projects',
      contact: 'Contact'
    },
    // Hero Section
    hero: {
      greeting: "Hello, I'm",
      description: 'AI engineer with 2 years of experience building LLM applications end to end: agents with tool calling and MCP, RAG-grounded tutors, and the APIs and backend around them',
      additionalText: '.',
      viewWork: 'View My Work',
      getInTouch: 'Get In Touch',
      downloadResume: 'Download Resume'
    },
    // About Section
    about: {
      title: 'About Me',
      subtitle: 'My background, the work I do now, and how I got here.',
      myBackground: 'My Background',
      quickFacts: 'Quick Facts',
      skillsAndTechnologies: 'Skills & Technologies',
      bio: {
        intro: `Hello! I'm {name}, an AI engineer based in Buenos Aires, Argentina, with 2 years of experience. I build LLM applications end to end: agents with tool calling and MCP, RAG-grounded tutors, and the APIs and backend around them.`,
        expertise: `At Taller Technologies I work as a Forward Deployed Engineer / AI Engineer on Taller Academy, the company's AI-native enterprise learning platform. I'm a core developer on the launch team: it has reached 7,000+ enrollments and is now used by client teams. I built its production LLM agent and a cited RAG tutor, and I work in English with clients.`,
        fullstack: `I also evaluate AI coding tools part-time for LinkedIn, also in English. Before that, I shipped production computer vision at Algolabs AI and evaluated coding models and agents at Scale AI / Outlier.`,
        current: `I graduated from UADE (Universidad Argentina de la Empresa) with a Software Development degree in Aug 2026. Japanese JLPT N1, English C1, Spanish native.`
      },
      facts: {
        experience: '2 years of AI engineering experience',
        location: 'Based in Buenos Aires, Argentina',
        education: 'UADE, Software Development degree (graduated Aug 2026)',
        languages: 'Japanese JLPT N1 · English C1 (EF SET), Cambridge FCE B2 · Spanish native',
        role: 'Forward Deployed Engineer / AI Engineer',
        fullStack: 'LLM applications, agents & RAG · Full-stack (Next.js, TypeScript, Python)'
      }
    },
    // Timeline Section
    timeline: {
      title: 'Professional Experience',
      subtitle: 'Production LLM applications, computer vision, and AI evaluation work, plus the program and internship that came before.',
      present: 'Present'
    },
    // Projects Section
    projects: {
      title: 'Featured Projects',
      subtitle: 'Anyone AI program projects and personal projects. Click any project for details.',
      viewDetails: 'View Details',
      viewCode: 'View Code',
      liveDemo: 'Live Demo',
      viewDemo: 'View Demo',
      interactiveDashboard: 'Interactive Dashboard',
      moreProjects: 'Open to Applied AI Engineering Roles',
      moreProjectsDesc: 'Available to start April 2027. In Tokyo from 14 Dec 2026 to 20 Feb 2027 for in-person interviews.',
      collaborate: "Let's Collaborate",
      // Project Modal Content
      modal: {
        projectImpact: 'Overview',
        businessProblem: 'Context',
        technicalAchievement: 'What I Built',
        keyResults: 'Key Points',
        technicalArchitecture: 'Technical Architecture',
        beforeManual: 'Before: Manual Process',
        afterAutomated: 'After: Automated Pipeline',
        technologiesUsed: 'Technologies Used',
        keyFeatures: 'Key Features',
        whatMakesSpecial: 'What Makes This Special'
      }
    },
    // Contact Section
    contact: {
      title: "Let's Work Together",
      subtitle: "I'd love to hear from you! Whether you have an ML project in mind, want to collaborate, or just want to say hello, feel free to reach out.",
      sendMessage: 'Send Me a Message',
      getInTouch: 'Get in Touch',
      connectWithMe: 'Connect With Me',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'your.email@example.com',
      messagePlaceholder: 'Tell me about your ML project or just say hello!',
      send: 'Send Message',
      sending: 'Sending...',
      successMessage: "✅ Message sent successfully! I'll get back to you within 24 hours.",
      errorMessage: '❌ Something went wrong. Please try again or contact me directly via email.',
      location: 'Location',
      responseTime: 'Response Time',
      responseTimeText: 'Within 24 hours',
      whatsappText: 'Click WhatsApp to send me a direct message!',
      copyright: 'Built with Next.js, TypeScript, and Tailwind CSS.',
      downloadResume: 'Download Resume',
      resumeDescription: 'Get my resume in English or Japanese format'
    }
  },
  ja: {
    // Navigation
    nav: {
      home: 'ホーム',
      about: '私について',
      experience: '経験',
      achievements: '実績',
      projects: 'プロジェクト',
      contact: 'お問い合わせ'
    },
    // Hero Section
    hero: {
      greeting: 'はじめまして、',
      description: 'AIエンジニアとして2年の経験。ツール呼び出しとMCPを使うエージェント、RAGに基づくAIチューター、それを支えるAPI・バックエンドまで、LLMアプリケーションをエンドツーエンドで開発しています',
      additionalText: '。',
      viewWork: '作品を見る',
      getInTouch: 'お問い合わせ',
      downloadResume: '履歴書ダウンロード'
    },
    // About Section
    about: {
      title: '私について',
      subtitle: '経歴と現在の仕事、ここまでの歩みをご紹介します。',
      myBackground: '私の経歴',
      quickFacts: '基本情報',
      skillsAndTechnologies: 'スキルと技術',
      bio: {
        intro: `こんにちは！アルゼンチン・ブエノスアイレス在住のAIエンジニア、{name}です。経験は2年。ツール呼び出しとMCPを使うエージェント、RAGに基づくAIチューター、それを支えるAPI・バックエンドまで、LLMアプリケーションをエンドツーエンドで開発しています。`,
        expertise: `Taller Technologiesでは、フォワードデプロイドエンジニア / AIエンジニアとして、同社のAIネイティブな企業向け学習プラットフォーム「Taller Academy」を開発しています。立ち上げチームのコア開発者として参加し、受講登録は7,000件以上、現在はクライアント企業のチームにも利用されています。本番環境のLLMエージェントと出典付きRAGチューターを構築し、クライアントとは英語でやり取りしています。`,
        fullstack: `また、LinkedInでパートタイムとしてAIコーディングツールの評価も英語で行っています。それ以前は、Algolabs AIで本番環境のコンピュータビジョンを開発し、Scale AI / Outlierでコーディングモデルとエージェントの評価を担当しました。`,
        current: `2026年8月、UADE（Universidad Argentina de la Empresa）でソフトウェア開発の学位を取得して卒業。日本語 JLPT N1、英語 C1、スペイン語 母語。`
      },
      facts: {
        experience: 'AIエンジニアとして2年の経験',
        location: 'アルゼンチン、ブエノスアイレス在住',
        education: 'UADE ソフトウェア開発学位（2026年8月卒業）',
        languages: '日本語 JLPT N1・英語 C1（EF SET）、Cambridge FCE B2・スペイン語 母語',
        role: 'フォワードデプロイドエンジニア / AIエンジニア',
        fullStack: 'LLMアプリ・エージェント・RAG・フルスタック（Next.js、TypeScript、Python）'
      }
    },
    // Timeline Section
    timeline: {
      title: '職歴',
      subtitle: '本番環境のLLMアプリケーション、コンピュータビジョン、AI評価の実務と、それ以前のプログラム・インターンシップ。',
      present: '現在'
    },
    // Projects Section  
    projects: {
      title: '注目プロジェクト',
      subtitle: 'Anyone AIプログラムのプロジェクトと個人プロジェクトです。クリックすると詳細を表示します。',
      viewDetails: '詳細を見る',
      viewCode: 'コードを見る',
      liveDemo: 'ライブデモ',
      viewDemo: 'デモを見る',
      interactiveDashboard: 'インタラクティブダッシュボード',
      moreProjects: 'AIエンジニア職を探しています',
      moreProjectsDesc: '2027年4月から勤務可能です。2026年12月14日〜2027年2月20日は対面面接のため東京に滞在します。',
      collaborate: '一緒に働きましょう',
      // Project Modal Content
      modal: {
        projectImpact: '概要',
        businessProblem: '背景',
        technicalAchievement: '担当・構築内容',
        keyResults: 'ポイント',
        technicalArchitecture: '技術アーキテクチャ',
        beforeManual: '以前：手動プロセス',
        afterAutomated: '現在：自動化パイプライン',
        technologiesUsed: '使用技術',
        keyFeatures: '主要機能',
        whatMakesSpecial: 'このプロジェクトの特別な点'
      }
    },
    // Contact Section
    contact: {
      title: '一緒に働きましょう',
      subtitle: 'MLプロジェクトのアイデア、コラボレーション、またはご挨拶など、お気軽にご連絡ください！',
      sendMessage: 'メッセージを送る',
      getInTouch: 'お問い合わせ',
      connectWithMe: 'つながりましょう',
      name: 'お名前',
      email: 'メールアドレス',
      message: 'メッセージ',
      namePlaceholder: 'お名前',
      emailPlaceholder: 'your.email@example.com',
      messagePlaceholder: 'MLプロジェクトについて教えてください。ご挨拶でも大歓迎です！',
      send: 'メッセージを送信',
      sending: '送信中...',
      successMessage: '✅ メッセージが正常に送信されました！24時間以内にお返事いたします。',
      errorMessage: '❌ エラーが発生しました。再試行するか、直接メールでお問い合わせください。',
      location: '所在地',
      responseTime: '返信時間',
      responseTimeText: '24時間以内',
      whatsappText: 'WhatsAppをクリックして直接メッセージを送信！',
      copyright: 'Next.js、TypeScript、Tailwind CSSで構築。',
      downloadResume: '履歴書ダウンロード',
      resumeDescription: '英語または日本語形式で履歴書を取得'
    }
  }
} as const; 