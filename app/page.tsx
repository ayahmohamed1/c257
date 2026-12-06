import type { Metadata } from 'next'
import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'

export const metadata: Metadata = {
  metadataBase: new URL('https://happybirthdayyunis.vercel.app/'),
  title: 'Happy Birthday Yunis! 🎂',
  description: 'A special birthday message for Yunis 🤍',
  openGraph: {
    title: 'Happy Birthday Yunis! 🎂',
    description: 'A special birthday message for Yunis 🤍',
    url: 'https://happybirthdayyunis.vercel.app',
    siteName: 'Birthday Gift',
    type: 'website',
    images: [
      {
        url: 'https://happybirthdayyunis.vercel.app/images/og-cat.jpg',
        secureUrl: 'https://happybirthdayyunis.vercel.app/images/og-cat.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Happy Birthday Yunis Cat 🐱🎂',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Happy Birthday Yunis! 🎂',
    description: 'A special birthday message for Yunis 🤍',
    images: ['https://happybirthdayyunis.vercel.app/images/og-cat.jpg'],
  },
}

export default function Home() {
  const data = giftData.ahmed || giftData.amir
  return <GiftClient data={data} />
}