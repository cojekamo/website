import { CopyField } from '@/components/copy-field'
import { server } from '@/lib/server'

const editions = [
  {
    name: 'Java',
    platforms: 'PC · Mac · Linux',
    steps: [
      `Launch Minecraft Java ${server.version}.`,
      'Open Multiplayer, then Add Server.',
      'Paste the address and hit Done.',
      'Double-click MoneySMP to join.',
    ],
    fields: [{ label: 'Address', value: server.javaIp }],
  },
  {
    name: 'Bedrock',
    platforms: 'Mobile · Console · Windows',
    steps: [
      'Launch Minecraft Bedrock.',
      'Go to Play, then the Servers tab.',
      'Tap Add Server, enter the address and port.',
      'Save and join MoneySMP.',
    ],
    fields: [
      { label: 'Address', value: server.bedrockIp },
      { label: 'Port', value: server.bedrockPort },
    ],
  },
]

export function JoinSection() {
  return (
    <section id="join" className="scroll-mt-20 px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <h2 className="text-balance font-display text-4xl uppercase md:text-6xl">
          Join on <span className="text-primary">any device</span>
        </h2>

        <div className="grid gap-14 md:grid-cols-2 md:gap-0 md:divide-x md:divide-foreground/10">
          {editions.map((e, idx) => (
            <article key={e.name} className={`flex flex-col gap-6 ${idx === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
              <div className="flex items-baseline justify-between gap-4 border-b border-foreground/10 pb-4">
                <h3 className="font-display text-2xl uppercase">{e.name}</h3>
                <span className="text-sm text-muted-foreground">{e.platforms}</span>
              </div>
              <ol className="flex list-decimal flex-col gap-2 pl-5 leading-relaxed text-foreground/85 marker:text-primary">
                {e.steps.map((s) => (
                  <li key={s} className="pl-1">
                    {s}
                  </li>
                ))}
              </ol>
              <div className="mt-auto flex flex-col divide-y divide-foreground/10 rounded-lg bg-card px-5">
                {e.fields.map((f) => (
                  <CopyField key={f.label} label={f.label} value={f.value} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
