import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { ReactNode } from 'react';
import CustomCursor from '@/components/ui/CustomCursor';
import SmoothScrollProvider from '@/components/ui/SmoothScrollProvider';
import Preloader from '@/components/ui/Preloader';
import Navbar from '@/components/layout/Navbar';
import AudioProvider from '@/components/ui/AudioProvider';
import CinematicBackground from '@/components/ui/CinematicBackground';
import ChromeGate from '@/components/v2/ChromeGate';
// import Intro from '@/components/ui/Intro';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
    metadataBase: new URL('https://www.supersmile.kr'),
    title: {
        default: '슈퍼스마일 | 유튜브 영상 제작 스튜디오',
        template: '%s | Supersmile Creative',
    },
    description: '유튜브 영상·브랜드 필름·모션그래픽 전문 영상 제작 스튜디오 슈퍼스마일입니다.',
    keywords: ['유튜브 영상 제작', '영상 제작 스튜디오', '슈퍼스마일', '브랜드 필름', '모션그래픽', '영상 프로덕션', 'Supersmile Creative'],
    authors: [{ name: 'Supersmile Creative' }],
    creator: 'Supersmile Creative',
    openGraph: {
        type: 'website',
        locale: 'ko_KR',
        url: 'https://www.supersmile.kr',
        title: '슈퍼스마일 | 유튜브 영상 제작 스튜디오',
        description: '유튜브 영상·브랜드 필름·모션그래픽 전문 영상 제작 스튜디오 슈퍼스마일입니다.',
        siteName: 'Supersmile Creative',
        images: [
            {
                url: '/assets/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Supersmile Creative Portfolio',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: '슈퍼스마일 | 유튜브 영상 제작 스튜디오',
        description: '유튜브 영상·브랜드 필름·모션그래픽 전문 영상 제작 스튜디오 슈퍼스마일입니다.',
        images: ['/assets/og-image.jpg'],
        creator: '@supersmile',
    },
    icons: {
        icon: '/favicon.ico',
        shortcut: '/favicon-16x16.png',
        apple: '/apple-touch-icon.png',
    },
    verification: {
        google: 'VIgUYWAtXu7IG_9cGs5fpOu6TV0VW2qpY2wGD4jNOLY',
        other: {
            'naver-site-verification': 'f699ed618fe9f08eb46a868c9d20a7a3793de51c',
        },
    },
};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
};

export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
            <body className="font-sans bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black">
                <SmoothScrollProvider>
                    <AudioProvider>
                        <ChromeGate>
                            <CinematicBackground />
                            <Preloader />
                            <CustomCursor />
                            <Navbar />
                        </ChromeGate>
                        {children}
                    </AudioProvider>
                </SmoothScrollProvider>
            </body>
        </html>
    );
}
