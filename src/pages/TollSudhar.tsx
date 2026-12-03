import { Check } from "lucide-react";
import { usePageMeta } from "@/lib/router";
import { Button, Container, PageHero, Pic, Reveal, Section } from "@/components/ui";
import { CTABand } from "@/components/blocks";

const PLAY = "https://play.google.com/store/apps/details?id=com.mrsoft.tollsudhar";

export default function TollSudhar() {
  usePageMeta(
    "टोल सुधार | Toll Sudhar – Our Social Initiative | MR Softwares",
    "An application to empower citizens to monitor the extra charges deducted on tolls. Currently works for the Ninora and Baroli toll plazas on the Ujjain–Indore state highway.",
  );
  return (
    <>
      <PageHero
        eyebrow="Our Social Initiative"
        crumbs={[{ label: "Toll Sudhar" }]}
        title={
          <>
            Toll Sudhar <span className="text-gradient">· टोल सुधार</span>
          </>
        }
        desc="We are working on an application to empower citizens to monitor the extra charges deducted on tolls."
      >
        <a href={PLAY} target="_blank" rel="noopener noreferrer" aria-label="Get Toll Sudhar on Google Play">
          <Pic name="playstore" alt="Get it on Google Play" className="h-14 w-auto rounded-xl" eager />
        </a>
      </PageHero>

      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div lang="hi">
              <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">टोल सुधार क्या है ?</h2>
              <p className="mt-5 text-lg leading-[1.9] text-mute">
                इस एप्लीकेशन को फास्टटैग द्वारा टोल जमा करने पर लगने वाले अतिरिक्त शुल्क की जांच करने के लिए बनाया गया है। यह
                एप्लीकेशन आपके मोबाइल पर आने वाले फास्टटैग के संदेशों को पढ़ कर, उनमें त्रुटि की जांच करता है। हम आपके एसएमएस
                संदेशों से लेन-देन की जानकारी का विश्लेषण करके ऐसा करते हैं। वर्तमान में यह केवल उज्जैन-इंदौर स्टेट हाईवे पर पड़ने
                वाले निनोरा और बरोली टोल प्लाजा के लिए काम करता है।
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-brand-500/20 to-accent-cyan/20 blur-2xl" />
              <Pic name="toll1" alt="Illustration of a person with a magnifying glass questioning toll charges" className="relative w-full" />
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="mist">
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Pic name="toll-shot" alt="News report about extra toll charges on the Indore–Ujjain route" className="w-full rounded-3xl shadow-card ring-1 ring-line" />
            <a
              href="https://en.calameo.com/read/004091208cd74c404f095?page=1"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:underline"
            >
              Read the news coverage ↗
            </a>
          </Reveal>
          <Reveal delay={100}>
            <div lang="hi">
              <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">टोल सुधार काम कैसे करता है ?</h2>
              <p className="mt-5 text-lg leading-[1.9] text-mute">
                टोल सुधार एप्लीकेशन टोल पर कटे हुए अतिरिक्त शुल्कों का पता लगाने के लिए टोल टैक्स कटने पर आए हुए SMS की जांच कर के दो
                ट्रांज़ैक्शन के बीच के समय के आधार पर काम करती है।
              </p>
              <p className="mt-4 rounded-2xl border border-brand-100 bg-white p-6 text-[17px] leading-[1.9] text-mute shadow-card">
                उदाहरण के लिए मान लीजिए कि 3 बजे निनोरा टोल पर आपने फास्टटैग से टोल टैक्स दिया, अगला टोल बरोली जो कि 36 किलोमीटर दूर है,
                वहां पर अगले 60 मिनट में कोई टोल नहीं लगना चाहिए। यदि बरोली टोल द्वारा इस अवधि में अतिरिक्त शुल्क काटा जाता है तो वह
                अमान्य शुल्क है; हमारी एप्लीकेशन SMS के माध्यम से पता कर के आपको उस अतिरिक्त शुल्क की जानकारी देती है। वापस लौटते समय
                भी इसी प्रक्रिया से बरोली पर लगा हुआ टोल अगर निनोरा पर वापस 60 मिनट में कटा तो हमारी एप्लीकेशन उसे अमान्य शुल्क की
                श्रेणी में मानेगी।
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <div lang="hi" className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">टोल सुधार का उपयोग कैसे करें?</h2>
              <ul className="mt-7 space-y-4">
                {[
                  "इस एप्लीकेशन को ठीक से उपयोग करने के लिए अपने व्हीकल का रजिस्ट्रेशन नंबर बिना किसी स्पेस के और जिस बैंक से आपका फास्टटैग अकाउंट जुड़ा हुआ है उसे चुनें।",
                  "अब आप सन्देश पढ़ने की अनुमति दें और जल्द ही आपको आपके त्रुटि वाले ट्रांजैक्शन दिखने लगते हैं।",
                ].map((t, i) => (
                  <li key={i} className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-card">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-500 font-display text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-[17px] leading-[1.8] text-mute">{t}</span>
                  </li>
                ))}
              </ul>
              <a href={PLAY} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block" aria-label="Get Toll Sudhar on Google Play">
                <Pic name="playstore" alt="Get it on Google Play" className="h-14 w-auto rounded-xl" />
              </a>
            </Reveal>
            <Reveal delay={100}>
              <h3 className="font-display text-xl font-bold text-ink" lang="hi">
                टोल सुधार की आवश्यकता क्यों है ?
              </h3>
              <Pic name="toll-shot" alt="Newspaper report highlighting the need for Toll Sudhar" className="mt-5 w-full rounded-3xl shadow-card ring-1 ring-line" />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="mist">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div lang="hi">
              <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">हम कौन हैं ?</h2>
              <p className="mt-5 text-lg leading-[1.9] text-mute">
                एमआर सॉफ्टवेयर्स ने सितंबर 2015 को उज्जैन (एमपी) में अपना कार्य फ्रीगंज उज्जैन में शुरू किया। हम आपके व्यवसाय के लिए
                विश्वसनीय समाधान तैयार करने के लिए अत्याधुनिक वेब और स्मार्टफोन एप्लीकेशन अथवा सॉफ्टवेयर विकसित करते हैं। आप नीचे दिए गए
                बटन पर क्लिक करके हमारे बारे में अधिक पढ़ सकते हैं।
              </p>
              <div className="mt-8">
                <Button to="/about-us">अधिक जानें · View more</Button>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Pic name="toll-about" alt="MR Softwares developer illustration" className="mx-auto w-full max-w-md" />
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div lang="hi" className="rounded-3xl border border-line bg-white p-8 shadow-card sm:p-10">
              <h2 className="text-3xl font-extrabold text-ink">सामान्य प्रश्न</h2>
              <h3 className="mt-6 flex items-start gap-3 font-display text-lg font-bold text-ink">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                  <Check className="size-3.5" aria-hidden />
                </span>
                टोल सुधार एप आपका किस तरह से सहयोग करेगा ?
              </h3>
              <p className="mt-4 text-[17px] leading-[1.9] text-mute">
                हम यह दावा नहीं कर रहे हैं कि आपको रिफंड मिल जाएगा या हम आपकी ओर से अधिकारियों को सूचित करेंगे। हम केवल एक रिपोर्ट साझा करेंगे
                जो टोल बूथ पर सभी अनियमित शुल्कों की गणना और ट्रैक करने में आपकी सहायता करेगी। आप किसी भी समय रिपोर्ट डाउनलोड कर सकते हैं और
                संबंधित अधिकारियों के साथ अपने स्तर पर असामान्य तरीके से काटी गई राशि की वापसी के लिए आवेदन/दावा कर सकते हैं।
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Pic name="toll2" alt="Illustration of a thoughtful person with questions" className="mx-auto w-full max-w-xs" />
          </Reveal>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}
