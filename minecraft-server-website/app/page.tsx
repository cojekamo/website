import { AboutSection } from '@/components/about-section'
import { ClipsSection } from '@/components/clips-section'
import { DiscordSection, SiteFooter } from '@/components/discord-section'
import { Hero } from '@/components/hero'
import { JoinSection } from '@/components/join-section'
import { SiteHeader } from '@/components/site-header'
import { VoteSection } from '@/components/vote-section'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <AboutSection />
        <ClipsSection />
        <JoinSection />
        <VoteSection />
        <DiscordSection />
      </main>
      <SiteFooter />
    </>
  )
}
