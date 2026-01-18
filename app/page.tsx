"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";
import InteractiveHero from "@/components/playground/InteractiveHero";
import VisualGuide from "@/components/playground/VisualGuide";
import WhitelistButton from "@/components/playground/WhitelistButton";
import SimpleWhitelist from "@/components/playground/SimpleWhitelist";
import BackgroundMusic from "@/components/playground/BackgroundMusic";
import Header from "@/components/playground/Header";
import StrategicAdvantage from "@/components/playground/StrategicAdvantage";
import SocialProofToasts from "@/components/playground/SocialProofToasts";
import FAQ from "@/components/playground/FAQ";
import HwatuDecorations from "@/components/playground/HwatuDecorations";
import { User, Globe, AlertTriangle, Send } from "lucide-react";

// --- Dictionary ---
const CONTENT = {
  en: {
    topBar: "🔴 LIVE: 1,482 Players Online Now",
    hero: {
      headline: "THE GAME YOU SAW IN K-DRAMAS.",
      subhead: "No complex rules. Just Match & Capture. Test your wits in Korea's #1 strategy game.",
      tags: ["18+ Only", "No Install", "100% Free"],
      badge: "PLAY ON TELEGRAM",
      tapHint: "👆 Tap the card to reveal your reward",
      whatIsMatgo: "Wait, what is Matgo?",
      winnerTitle: "WINNER!",
      pointsLabel: "MATGO POINTS",
      claimButton: "CLAIM 10,000 MATGO POINTS"
    },
    valueProps: {
      title: "WHY PLAY MATGO?",
      subtitle: "The ultimate strategy experience.",
      cards: [
        {
          title: "PURE STRATEGY",
          subtitle: "SKILL",
          description: "Predict your opponent's move. Risk it all with a 'GO' or play safe with 'STOP'.",
          icon: "gift",
          color: "#FF004E"
        },
        {
          title: "ZERO RISK",
          subtitle: "FREE",
          description: "Free to play. Pure entertainment.",
          icon: "go",
          color: "#00F0FF"
        },
        {
          title: "GLOBAL RANKED",
          subtitle: "COMPETE",
          description: "Compete with thousands of players. Climb the 'Tazza' leagues.",
          icon: "monkey",
          color: "#FFFFFF"
        }
      ]
    },
    visualGuide: {
      title: "HOW TO PLAY",
      subtitle: "Master these three simple mechanics to dominate the game",
      matchCard: {
        badge: "Step 01",
        title: "MATCH",
        subtitle: "Target the pair",
        description: "See a matching flower on the table? Strike it immediately to claim both cards."
      },
      comboCard: {
        badge: "Step 02",
        title: "COMBO",
        subtitle: "Stack the multipliers",
        description: "Don't just collect. Strategize. Hunt for Ribbons and Light cards to trigger exponential scoring."
      },
      goStopCard: {
        badge: "Step 03",
        title: "VICTORY",
        subtitle: "The ultimate gamble",
        description: "Call STOP to secure your winnings, or scream GO to risk it all for double the glory."
      }
    },
    faq: {
      title: <>Common <span className="text-[#00FF66]">Questions</span></>,
      subtitle: "Everything you need to know about Matgo",
      items: [
        {
          question: "Do I need to download an app?",
          answer: "Nope! Matgo lives directly inside Telegram. No installs, no updates, no hassle. Just click 'Play' and start slapping cards instantly."
        },
        {
          question: "Can I play with my friends?",
          answer: "Absolutely. You can create a Private Room and send the link to any Telegram chat to challenge your friends for a high-stakes duel."
        },
        {
          question: "What are Matgo Points used for?",
          answer: "Points are the lifeblood of the ecosystem. You need them to enter High-Stakes Arenas, craft rare Card Skins, and qualify for the upcoming Grand Exchange event."
        },
        {
          question: "How do I farm more Points?",
          answer: "Beat opponents! Win matches to steal their Points. You can also complete Daily Missions and invite friends to generate Passive Point Yield."
        },
        {
          question: "Can I exchange my Points?",
          answer: "Yes. Your Points are your property. Later this year, the Exchange Market will open, allowing you to swap Points for exclusive rewards and limited assets."
        }
      ]
    },
    cta: {
      title: "CONNECT WALLET & CLAIM AIRDROP",
      button: "CONNECT WALLET (COMING SOON)",
      subtext: "Eligibility: Active Players Only"
    },
    footer: {
      disclaimer1: "Matgo is a casual strategy game for entertainment purposes only.",
      socials: "Follow us"
    }
  },
  kr: {
    topBar: "🔴 실시간: 1,482명 접속 중",
    hero: {
      headline: "드라마에서 보던 그 게임.",
      subhead: "복잡한 규칙은 없습니다. 오직 승부와 전략뿐. 대한민국 No.1 민속놀이의 재해석.",
      tags: ["청소년 이용불가", "설치 필요 없음", "100% 무료"],
      badge: "텔레그램에서 바로 시작",
      tapHint: "👆 카드를 터치하여 보상을 확인하세요",
      whatIsMatgo: "잠깐, 맞고가 뭔가요?",
      winnerTitle: "승리!",
      pointsLabel: "MATGO 포인트",
      claimButton: "10,000 포인트 받기"
    },
    valueProps: {
      title: "왜 맞고인가?",
      subtitle: "단순한 게임 그 이상의 심리전.",
      cards: [
        {
          title: "숨막히는 심리전",
          subtitle: "실력",
          description: "상대의 패를 읽으세요. '고'를 외쳐 점수를 불리거나 '스톱'으로 안전하게 승리하세요.",
          icon: "gift",
          color: "#FF004E"
        },
        {
          title: "리스크 제로",
          subtitle: "무료",
          description: "완전 무료 플레이. 오직 재미를 위해.",
          icon: "go",
          color: "#00F0FF"
        },
        {
          title: "글로벌 랭킹",
          subtitle: "경쟁",
          description: "전 세계 수천 명의 플레이어와 경쟁하세요. 타짜의 자리에 도전하세요.",
          icon: "monkey",
          color: "#FFFFFF"
        }
      ]
    },
    visualGuide: {
      title: "게임 방법",
      subtitle: "3가지 핵심 규칙만 알면 당신도 타짜가 될 수 있습니다.",
      matchCard: {
        badge: "Step 01",
        title: "짝 맞추기",
        subtitle: "같은 그림을 찾으세요",
        description: "바닥에 깔린 패와 같은 월(Month)의 패를 내서 두 장 모두 가져오세요."
      },
      comboCard: {
        badge: "Step 02",
        title: "콤보 달성",
        subtitle: "점수를 쌓아보세요",
        description: "단순 수집은 하수입니다. 광(光), 띠, 동물 패를 모아 족보를 완성하여 점수를 폭발시키세요."
      },
      goStopCard: {
        badge: "Step 03",
        title: "승리 조건",
        subtitle: "고? 스톱?",
        description: "7점 이상 나면 스톱하여 승리하거나, 고를 외쳐 점수 배수(x2, x4..)에 도전하세요."
      }
    },
    faq: {
      title: <>자주 묻는 <span className="text-[#00FF66]">질문</span></>,
      subtitle: "Matgo에 대해 궁금한 모든 것",
      items: [
        {
          question: "앱을 다운로드해야 하나요?",
          answer: "아니요! Matgo는 텔레그램 내에서 바로 실행됩니다. 설치나 업데이트 없이 '시작' 버튼만 누르면 즉시 플레이 가능합니다."
        },
        {
          question: "친구와 함께 할 수 있나요?",
          answer: "물론입니다. 비공개 방을 만들어 친구에게 초대 링크를 보내면, 둘만의 진검승부를 펼칠 수 있습니다."
        },
        {
          question: "Matgo 포인트의 용도는 무엇인가요?",
          answer: "포인트는 게임 생태계의 핵심입니다. 하이 스테이크 아레나 입장, 희귀 카드 스킨 제작, 그리고 추후 열릴 대규모 거래 이벤트 자격 요건으로 사용됩니다."
        },
        {
          question: "포인트는 어떻게 더 모으나요?",
          answer: "승리하세요! 상대를 이겨 포인트를 뺏으세요. 일일 미션을 완료하거나 친구를 초대하여 패시브 포인트 수익을 얻을 수도 있습니다."
        },
        {
          question: "포인트를 교환할 수 있나요?",
          answer: "네, 포인트는 당신의 자산입니다. 올해 말 교환소(Market Place)가 열리면, 포인트를 한정판 보상이나 자산으로 교환할 수 있게 됩니다."
        }
      ]
    },
    cta: {
      title: "지갑 연결 및 에어드랍",
      button: "지갑 연결 (준비 중)",
      subtext: "자격 요건: 활성 플레이어 대상"
    },
    footer: {
      disclaimer1: "Matgo는 오락 목적의 캐주얼 전략 게임입니다.",
      socials: "소셜 미디어"
    }
  }
};

export default function Home() {
  const [lang, setLang] = useState<'en' | 'kr'>('en');
  const t = CONTENT[lang];
  const [onlineCount, setOnlineCount] = useState(1482);

  // Animated online players count
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCount(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'kr' : 'en');
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#FF004E] selection:text-white font-sans">

      {/* 1. TOP BAR */}
      <div className="bg-[#8B0000] text-white text-xs font-bold py-2 text-center tracking-widest flex items-center justify-center gap-2 animate-pulse">
        {lang === 'en' ? `🔴 LIVE: ${onlineCount.toLocaleString()} Players Online Now` : `🔴 실시간: ${onlineCount.toLocaleString()}명 접속 중`}
      </div>

      {/* HEADER WITH LANG SWITCHER */}
      <header className="absolute top-10 left-0 w-full z-50 px-6 flex justify-between items-center">
        <div className="font-black text-2xl tracking-tighter italic">MATGO.</div>
        <button
          onClick={toggleLang}
          className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/20 backdrop-blur-md hover:bg-white/20 transition-all text-sm font-bold"
        >
          <Globe size={14} />
          {lang === 'en' ? 'EN' : 'KR'}
        </button>
      </header>

      <BackgroundMusic src="/sounds/bg-music.mp3" />
      <HwatuDecorations />
      <SocialProofToasts />

      {/* 2. HERO SECTION */}
      <InteractiveHero
        headline={<>{t.hero.headline}</>}
        subhead={t.hero.subhead}
        badgeText={t.hero.badge}
        tapHint={t.hero.tapHint}
        whatIsMatgo={t.hero.whatIsMatgo}
        winnerTitle={t.hero.winnerTitle}
        pointsLabel={t.hero.pointsLabel}
        claimButton={t.hero.claimButton}
      />

      {/* HERO TAGS */}
      <div className="flex justify-center gap-3 -mt-20 relative z-20 pb-20">
        {t.hero.tags.map((tag, i) => (
          <span key={i} className="px-4 py-1.5 rounded-full border border-white/20 bg-black/50 backdrop-blur-md text-xs font-bold text-gray-300 uppercase tracking-widest">
            {tag}
          </span>
        ))}
      </div>

      {/* 3. VALUE PROPS */}
      <StrategicAdvantage
        sectionTitle={t.valueProps.title}
        sectionSubtitle={t.valueProps.subtitle}
        cards={t.valueProps.cards}
      />

      {/* GAMEPLAY (Visual Guide) */}
      <VisualGuide
        title={t.visualGuide.title}
        subtitle={t.visualGuide.subtitle}
        matchCard={t.visualGuide.matchCard}
        comboCard={t.visualGuide.comboCard}
        goStopCard={t.visualGuide.goStopCard}
      />

      {/* FAQ */}
      <FAQ
        title={t.faq.title}
        subtitle={t.faq.subtitle}
        faqs={t.faq.items}
      />

      {/* 4. CTA SECTION - WALLET CONNECT (AIRDROP) */}
      <section id="airdrop-section" className="py-24 relative overflow-hidden text-center scroll-mt-20">
        <div className="absolute inset-0 bg-gradient-to-t from-[#FF004E]/20 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <h2 className="text-4xl sm:text-5xl font-black mb-8 uppercase italic tracking-tighter">{t.cta.title}</h2>
          <WhitelistButton text="CLAIM INVITATION" />
          <p className="mt-6 text-gray-500 text-sm font-medium tracking-widest uppercase">{t.cta.subtext}</p>
        </div>
      </section>

      {/* 5. FOOTER with SOCIALS */}
      <footer className="py-12 bg-[#050505] border-t border-white/5 text-center px-4">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">

          {/* Social Icons Placeholder */}
          <div className="flex gap-6 mb-4">
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer">
              <span className="font-bold">X</span>
            </div>
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer">
              <span className="font-bold">FB</span>
            </div>
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer">
              <Send size={18} className="-ml-0.5" />
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-gray-600">
            <AlertTriangle size={16} />
            <span className="text-xs font-bold tracking-widest uppercase">DISCLAIMER</span>
          </div>
          <div className="text-gray-500 text-xs leading-relaxed max-w-lg space-y-2">
            <p>{t.footer.disclaimer1}</p>
          </div>
          <p className="text-[#333] text-[10px] mt-8">
            © 2026 MATGO ENTERTAINMENT. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </main>
  );
}
