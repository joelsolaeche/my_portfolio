'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeader from '@/components/ui/SectionHeader';

const EXPERIENCE = [
  {
    id: 0,
    title: 'Forward Deployed Engineer / AI Engineer',
    company: 'Taller Technologies',
    companyColor: '#ef4444',
    logo: '/images/companies/taller_technologies_logo.jpg',
    period: 'Mar 2026 - Present',
    location: 'Remote',
    locationJa: 'リモート',
    description: [
      'Core developer on the launch team of Taller Academy, the company\'s AI-native enterprise learning platform. Launched in Jul 2026: 7,000+ enrollments, 30+ courses with an AI tutor, and 240+ certificates; now used by client teams.',
      'Built Taller Agent, the in-platform LLM agent (LangChain, LangGraph, MCP; GPT-4o and Claude) for navigation, enrollment, cohort creation, and learner management, with user approval before any state-changing action.',
      'Built the RAG tutor that gives cited answers over course PDFs, transcripts, Markdown, and labs.',
      'Full-stack delivery with Next.js, TypeScript, and PostgreSQL / Supabase; deployed on Azure with Docker, Kubernetes, and ArgoCD. Work in English with clients.'
    ],
    descriptionJa: [
      '同社のAIネイティブな企業向け学習プラットフォーム「Taller Academy」の立ち上げチームでコア開発者を担当。2026年7月ローンチ：受講登録7,000件以上、AIチューター付きコース30以上、修了証240件以上。現在はクライアント企業のチームにも利用されている。',
      '画面遷移・受講登録・コホート作成・受講者管理を行うプラットフォーム内LLMエージェント「Taller Agent」（LangChain、LangGraph、MCP、GPT-4o / Claude）を構築。状態を変更する操作はユーザー承認後にのみ実行。',
      'コースのPDF、文字起こし、Markdown、ラボ教材をもとに出典付きで回答するRAGチューターを構築。',
      'Next.js、TypeScript、PostgreSQL / Supabaseでフルスタック開発。Azure上でDocker、Kubernetes、ArgoCDを使いデプロイ。クライアントとは英語でやり取り。'
    ],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'LangChain', 'LangGraph', 'MCP', 'OpenAI GPT-4o', 'Claude', 'RAG', 'Azure', 'Docker', 'Kubernetes', 'ArgoCD'],
    isActive: true
  },
  {
    id: -1,
    title: 'AI Trainer',
    company: 'LinkedIn',
    companyColor: '#0A66C2',
    logo: '/images/companies/LinkedIn_icon.svg.png',
    period: 'Apr 2026 - Present',
    location: 'Remote, United States',
    locationJa: 'リモート（米国）',
    employmentType: 'Part-time',
    employmentTypeJa: 'パートタイム',
    description: [
      'Completed 88+ blinded evaluations of AI code-editing suggestions across TypeScript, Python, C#, JavaScript, and C++, covering about 10 task categories.',
      'Compared AI coding assistants on suggestion quality and understanding of the codebase, using a defined scoring rubric.',
      'Separated real model failures from tool, IDE, and environment issues, and documented them clearly.'
    ],
    descriptionJa: [
      'TypeScript、Python、C#、JavaScript、C++にわたり、約10カテゴリのAIコード編集提案のブラインド評価を88件以上実施。',
      '定義されたスコアリングルーブリックに基づき、提案の品質とコードベースの理解度でAIコーディングアシスタントを比較評価。',
      'モデル本来の失敗と、ツール・IDE・環境起因の問題を切り分け、わかりやすく記録。'
    ],
    technologies: ['TypeScript', 'Python', 'C#', 'JavaScript', 'C++', 'AI Evaluation'],
    isActive: true
  },
  {
    id: 1,
    title: 'AI Engineer',
    company: 'Algolabs AI',
    companyColor: '#22d3ee',
    logo: '/images/companies/algolabs-icon.png',
    period: 'Oct 2025 - Mar 2026',
    location: 'Remote',
    locationJa: 'リモート',
    description: [
      'Built a pallet recognition system for warehouse logistics, taking it from model to production: 95%+ accuracy and ~85% less manual verification.',
      'Trained and tuned YOLO / YOLO11 detection models, including dataset preparation, labeling, and augmentation.',
      'Deployed on NVIDIA Jetson with OpenCV, and optimized inference with OpenVINO and TensorRT.',
      'Worked in an agile team (Scrum / Kanban) and took part in code reviews.'
    ],
    descriptionJa: [
      '倉庫物流向けのパレット認識システムをモデル開発から本番まで担当：精度95%以上、手動確認を約85%削減。',
      'データセットの準備・ラベリング・拡張を含め、YOLO / YOLO11の検出モデルを学習・チューニング。',
      'NVIDIA Jetson上にOpenCVでデプロイし、OpenVINOとTensorRTで推論を最適化。',
      'アジャイルチーム（Scrum / Kanban）で開発し、コードレビューに参加。'
    ],
    technologies: ['YOLO', 'YOLO11', 'OpenCV', 'NVIDIA Jetson', 'OpenVINO', 'TensorRT', 'Python', 'Docker'],
    isActive: false
  },
  {
    id: 2,
    title: 'AI Trainer',
    company: 'Scale AI / Outlier',
    companyColor: '#c084fc',
    logo: '/images/companies/scale_icon.png',
    period: 'Mar 2025 - Sep 2025',
    location: 'Remote',
    locationJa: 'リモート',
    description: [
      'Evaluated AI coding assistants and agents (Claude, Claude Code, Copilot, OpenAI Codex, Gemini) with multi-turn prompts and rubric-based scoring.',
      'Gave RLHF-style feedback to improve how models handle reasoning, text, and code.',
      'Ran repository-based agent evaluations: set up Docker environments and CI tests, reviewed patches, and debugged model-generated code.'
    ],
    descriptionJa: [
      'マルチターンのプロンプトとルーブリック評価で、AIコーディングアシスタントとエージェント（Claude、Claude Code、Copilot、OpenAI Codex、Gemini）を評価。',
      '推論・テキスト・コードの扱いを改善するため、RLHF形式のフィードバックを提供。',
      'リポジトリベースのエージェント評価を担当：Docker環境とCIテストを構築し、パッチをレビューし、モデル生成コードをデバッグ。'
    ],
    technologies: ['Claude Code', 'Copilot', 'OpenAI Codex', 'Gemini', 'Docker', 'CI', 'RLHF', 'Prompt Engineering'],
    isActive: false
  },
  {
    id: 3,
    title: 'ML Engineering program',
    company: 'Anyone AI',
    companyColor: '#60a5fa',
    logo: '/images/companies/anyone_ai_logo.jpg',
    period: 'Nov 2024 - Apr 2025',
    location: 'Remote',
    locationJa: 'リモート',
    employmentType: 'Program',
    employmentTypeJa: 'プログラム',
    description: [
      'Hands-on program with <2% acceptance rate for high-demand ML engineering projects',
      'Built LLM-based recruitment tool using LangChain and GPT-4/Gemini with RAG system, vector embeddings, and ChromaDB for intelligent job matching and cover letter generation',
      'Developed e-commerce data pipeline with ELT architecture for seasonal trend analysis and insights extraction',
      'Created Home Credit Risk model processing 350K+ transactions with supervised learning (XGBoost, LightGBM), achieving AUC ROC >0.72',
      'Built multimodal ML system integrating NLP and Computer Vision for e-commerce product classification using pre-trained models',
      'Deployed AI-powered image classifier web app with FastAPI for real-time object recognition'
    ],
    descriptionJa: [
      '高需要ML工学プロジェクト向け2%未満合格率の実践プログラム',
      'LangChainとGPT-4/Geminiを使用し、RAGシステム、ベクトル埋め込み、ChromaDBを活用した求人マッチングとカバーレター生成のためのLLMベース採用ツールを構築',
      '季節的トレンド分析とインサイト抽出のためのELTアーキテクチャによるeコマースデータパイプラインを開発',
      '35万以上のトランザクションを処理し、教師あり学習（XGBoost、LightGBM）でAUC ROC >0.72を達成したHome Creditリスクモデルを作成',
      '事前学習済みモデルを使用してNLPとComputer Visionを統合したeコマース製品分類用マルチモーダルMLシステムを構築',
      'リアルタイムオブジェクト認識のためのFastAPIを使用したAI搭載画像分類器Webアプリをデプロイ'
    ],
    technologies: ['Python', 'LangChain', 'OpenAI API', 'ChromaDB', 'FastAPI', 'Streamlit', 'TensorFlow', 'Scikit-learn', 'Pandas', 'AWS', 'Docker', 'Chainlit'],
    isActive: false
  },
  {
    id: 4,
    title: 'Intern',
    company: 'Helte Co., Ltd.',
    companyColor: '#4ade80',
    logo: '/images/companies/heltesail_logo.jpg',
    period: 'Aug 2024 - Sep 2024',
    location: 'Tokyo, Japan (Remote)',
    locationJa: '東京（リモート）',
    description: [
      'Remote internship with the Tokyo team, awarded through the Helte Award (Yume Project / Sail Dream Project).',
      'Worked on specs, documentation, and testing within Scrum / Kanban.',
      'Proposed UI/UX improvements associated with a ~40% increase in traffic and engagement.',
      'Presented my proposals in Japanese to the company\'s CEO.'
    ],
    descriptionJa: [
      '夢プロジェクト（Sail Dream Project）のHelte賞を通じて、東京チームとのリモートインターンシップに参加。',
      'Scrum / Kanbanの中で、仕様書作成、ドキュメント作成、テストを担当。',
      'UI/UX改善を提案し、トラフィック／エンゲージメント約40%増加につながった。',
      '提案内容を同社CEOに日本語でプレゼンテーション。'
    ],
    technologies: ['UI/UX', 'Scrum', 'Kanban', 'Documentation', 'Testing'],
    isActive: false
  }
];

const Timeline = () => {
  const { t, language } = useLanguage();

  return (
    <section id="timeline" className="relative py-24 px-6 lg:px-8 section-gradient-overlay" style={{ backgroundColor: '#0c1322' }}>
      <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ background: 'rgba(21,93,252,0.05)' }} />

      <div className="max-w-5xl mx-auto">
        <SectionHeader
          number="02"
          title={t.timeline.title}
          subtitle={t.timeline.subtitle}
        />

        <div className="relative">
          {/* Animated timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            viewport={{ once: true }}
            style={{ originY: 0 }}
            className="absolute left-[18px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 rounded-full"
          />

          <div className="space-y-8">
            {EXPERIENCE.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative flex items-start"
              >
                {/* Timeline dot */}
                <div className="absolute left-2 w-5 h-5 bg-zinc-950 rounded-full border-2 border-blue-400 z-10 flex items-center justify-center">
                  {exp.isActive && (
                    <motion.div
                      animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-2 h-2 bg-blue-400 rounded-full"
                    />
                  )}
                </div>

                {/* Card with left accent border */}
                <div className="flex-1 ml-14">
                  <div
                    className={`relative rounded-xl p-6 border border-white/[0.07] hover:border-blue-500/20 transition-all duration-300 card-glow overflow-hidden ${
                      exp.isActive ? 'shadow-[0_0_30px_rgba(21,93,252,0.08)]' : ''
                    }`}
                    style={{ backgroundColor: 'rgba(12, 19, 34, 0.85)' }}
                  >
                    {/* Left accent stripe */}
                    <div
                      className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-xl"
                      style={{ backgroundColor: exp.companyColor, opacity: 0.7 }}
                    />

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                      <div className="flex items-center space-x-3 mb-3 sm:mb-0">
                        <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-zinc-600/50 bg-white p-1 flex-shrink-0">
                          <Image
                            src={exp.logo}
                            alt={`${exp.company} logo`}
                            fill
                            className="object-contain"
                            loading={index === 0 ? undefined : 'lazy'}
                          />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-slate-100 mb-0.5">{exp.title}</h3>
                          <p className="text-sm font-medium" style={{ color: exp.companyColor }}>
                            {exp.company}
                          </p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-800/80 border border-zinc-700/50 mb-1">
                          {exp.isActive && <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />}
                          <p className="text-slate-300 text-xs font-medium">
                            {exp.period.replace('Present', t.timeline.present)}
                          </p>
                        </div>
                        {'employmentType' in exp && exp.employmentType && (
                          <p className="text-zinc-500 text-xs mb-0.5">
                            {language === 'ja' ? exp.employmentTypeJa : exp.employmentType}
                          </p>
                        )}
                        {'location' in exp && exp.location && (
                          <p className="text-slate-500 text-xs">
                            {language === 'ja' ? exp.locationJa : exp.location}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <div className="mb-4">
                      <ul className="space-y-1.5">
                        {(language === 'ja' && exp.descriptionJa ? exp.descriptionJa : exp.description).map((item, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="w-1 h-1 bg-zinc-500 rounded-full mt-2.5 mr-2.5 flex-shrink-0" />
                            <span className="text-slate-400 text-sm leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 bg-gradient-to-r from-zinc-800 to-zinc-800/80 text-slate-400 rounded text-xs font-medium border border-zinc-700/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent" />
    </section>
  );
};

export default Timeline;
