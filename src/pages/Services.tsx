import ButtonLink from '../components/ButtonLink';
import Layout from '../components/Layout';
import { asyncQuote, sessionsQuote, type Testimonial } from '../data/testimonials';
import { display, prose } from '../styles';

// Copy from the Site Copy doc (Services).

const areas: { group: string; topics: string[] }[] = [
  {
    group: 'Behavior and emotions',
    topics: [
      'Compulsive behavior and behavior change',
      'Getting out of loops',
      'Emotional regulation and capacity',
      'Fear, anxiety, and depression',
    ],
  },
  {
    group: 'Relationships',
    topics: [
      'Fighting and conflict',
      'Infidelity and rebuilding trust',
      'Communication',
      'Intimacy and connection',
      'Relationships after kids',
    ],
  },
  {
    group: 'Who you are',
    topics: [
      'Identity',
      'Meaning and purpose',
      'Life transitions and midlife',
      'Self-worth and perfectionism',
      'Honesty and vulnerability',
      'Meditation and spirituality',
    ],
  },
  {
    group: 'Work',
    topics: ['Performance and success', 'Leadership', 'Work and career crises', 'Creativity'],
  },
];

const ways: { title: string; text: string }[] = [
  {
    title: 'Live sessions',
    text: 'These are meetings that are more like what you’re used to, on my metaphorical Zoom couch for an hour. It’s a chance to have my attention in real time with whatever’s actually happening in the moment. But I promise that we can make them feel more fun and lighthearted than you’re used to, while also making sure that we take the serious stuff seriously.',
  },
  {
    title: 'Async voice and video',
    text: 'My innovation is that I do asynchronous video and voice work. On your own schedule, you send me voice or video messages with your questions and whatever you’re thinking, feeling, or musing about. I send back every single thing that comes up for me when I hear it. I in no way think I’m God. We both throw spaghetti at the wall, back and forth, and it helps you refine your life.',
  },
];

// Shown under the tiles, each beneath the way of working it speaks to.
const doctors: Testimonial[] = [sessionsQuote, asyncQuote];

const pricing = [
  'I charge $285 an hour for my time. It doesn’t matter if it’s live or asynchronous, however much time you utilize that is what you’re billed for.',
  'For live, you can book as much or as little time as you want, but you need to pay for what you book regardless of what you use.',
  'For async, I’ll bill you for the aggregate of what it takes to listen and respond to your messages every week.',
];

const philosophy = [
  'Although if you ask me, I’ll definitely give you my opinion and certainly the best practices, I really don’t like the orientation that a session has to be focused on a laundry list of things that are going wrong and the incessant problems we need to solve. When we do it this way, we tend to dread our sessions and not really want to keep going.',
  'I like it better to think of sessions or asynchronous communication as an exploration. You don’t have to come in with a problem to fix or only do it when something’s going wrong. You can bring an intention, something you want to talk about, or something you want to change. But in my model, we’re going to see what happens as you turn toward yourself. That’s usually where the good stuff is.',
  'A lot of my work is based in a psychodynamic philosophy (jargon, I know, sorry), which means that I believe that the necessary doorways emerge when you’re guided toward them and to make space for them, that our brains and consciousness are systems that actually know how to evolve instinctively. These days, the lines between coaching and therapy have blurred as therapy moves away from the strictly medical model and coaches bring in therapeutic education and techniques.',
  'This does not mean I’m one of those people that think you have all the answers that you need inside yourself. The whole point of hiring me is that I’ve spent a ton of time studying all this stuff and understanding how people grow and heal. But my knowledge and skills are best utilized when we can build off of what comes up for you naturally in the midst of this type of growth experience. And when we do it this way, it becomes really fascinating and enjoyable, as opposed to something to dread.',
  'One of the most important things to me personally and as a practitioner is the attempt to face ourselves with humility and honesty, and the search for what’s most real within and outside. I think growth starts when we stop taking ourselves so seriously, and we can inhabit that magical place between defensiveness and self-deprecation.',
  'In a certain way, I believe that working on yourself is the process of living more and more in reality. There’s so much that we don’t know about ourselves and don’t know about the world. And instead of living in that uncertainty, we overlay our experiences with so many assumptions about ourselves and others, filling in the blanks in really poorly organized, poorly constructed ways that then become “truth.” The process of growing and developing is in a certain way the process of questioning all of that, looking in the mirror at the ways we are living in a fantasy world of exaggerated and overgeneralized negativity and positivity that cause us to loop in the same habits and feel torn and lost in the same ways over and over again, and instead living more and more in reality, which I believe leads to much greater freedom and well-being, which is kind of the whole point.',
];

// Same lift as the message bubbles on Home.
/** Navy pill like the other buttons, but allowed to wrap for long labels. */
const wrapButton =
  'inline-flex min-h-12 max-w-full cursor-default items-center justify-center rounded-full bg-navy px-7 py-3.5 text-center font-fraunces text-sm leading-[1.3] text-balance text-white tablet:min-h-14 tablet:px-9 tablet:text-base desktop:min-h-16 desktop:px-10 desktop:text-xl';

const lift = 'shadow-[0_12px_28px_-16px_rgba(18,60,88,0.45)]';

export default function Services() {
  return (
    <Layout title="Services — Hey Aaron Help">
      {/* Title and what coaching is */}
      <section className="bg-paper pt-12 pb-15 tablet:pt-20 tablet:pb-24 desktop:pt-24 desktop:pb-30">
        <div className="site-container flex flex-col items-center">
          <h1 className="text-center font-serif text-[40px] leading-[1.1] text-ink tablet:text-[52px] desktop:text-[64px]">
            Services
          </h1>

          <div className="mt-10 w-full max-w-[700px] tablet:mt-14 desktop:mt-16">
            <h2 className={`${display()} text-center`}>What is coaching?</h2>
            <div className={`mt-5 tablet:mt-6 ${prose}`}>
              <p>
                Historically, coaching asks, “Where are you now, and where do you want to go?” Whereas therapy asks,
                “Where are you now, and how did you get here?” I’m trained in both, but do not practice as a licensed
                therapist.
              </p>
              <p>
                One way to think about coaching is it’s a place to help you figure out what you want and get you closer
                to it, more efficiently, than you would get on your own.
              </p>
              <p>
                In practice, it’s a guided conversation that uses inquiry, feedback, education, and skill-building to
                help you get to know yourself better, learn better emotional regulation skills, and feel more agency in
                your life to close the gap between how you want to think, feel, and act, and what you end up doing in
                the heat of the moment.
              </p>
              <p>
                You’ll also learn the best practices and understandings from all the fields I’ve studied, and the tools
                I’ve developed along the way. I use a model that I’ve created and refined over the 16 years that I’ve
                been in this field.
              </p>
            </div>
            {/* Placeholders until the framework handout and podcast links exist. */}
            <div className="mt-8 flex flex-col items-center gap-4 tablet:mt-10">
              <span className={wrapButton}>Download a pdf of My Framework for Free</span>
              <span className={wrapButton}>
                Listen to My Podcast on How to Be a Client and Get the Most of Coaching or Therapy Sessions
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* What we can work on */}
      <section className="bg-ice-100 pt-15 pb-15 tablet:py-20 desktop:py-24">
        <div className="site-container flex flex-col items-center">
          <h2 className={`${display()} text-center`}>What we can work on</h2>
          <div className="mt-8 grid w-full max-w-[1000px] gap-8 tablet:mt-12 tablet:gap-10 desktop:grid-cols-2 desktop:gap-x-10">
            {areas.map((g) => (
              <div key={g.group}>
                <h3 className="font-serif text-xl leading-[1.3] text-ink-dark tablet:text-2xl">{g.group}</h3>
                <ul className="mt-3 flex flex-wrap gap-2 tablet:mt-4">
                  {g.topics.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-white px-4 py-2 text-[15px] leading-[1.3] whitespace-nowrap text-ink-dark tablet:text-base"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How I do it: the two ways of working, then the two doctors who speak to them */}
      <section className="bg-ice-200 pt-15 pb-20 tablet:py-24 desktop:py-30">
        <div className="site-container flex flex-col items-center">
          <div className="w-full max-w-[700px]">
            <h2 className={`${display()} text-center`}>How I do it</h2>
            <p className={`mt-5 tablet:mt-6 ${prose}`}>
              This type of work is often done in the repeating session model. But there’s no real reason that this is
              the way it has to be, other than the fact that this is the way it’s always been. However, I haven’t
              entirely innovated away from this yet. So I work with couples and individuals in two different ways.
            </p>
          </div>

          <div className="mt-10 grid w-full max-w-[1000px] gap-5 tablet:mt-14 tablet:grid-cols-2 tablet:gap-6">
            {ways.map((w) => (
              <div key={w.title} className={`rounded-[28px] bg-white px-6 py-7 tablet:px-9 tablet:py-10 ${lift}`}>
                <h3 className="font-serif text-2xl leading-[1.25] text-ink-dark tablet:text-[28px]">{w.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.6] font-light text-ink tablet:mt-4 tablet:text-lg">{w.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid w-full max-w-[1000px] gap-8 tablet:mt-12 tablet:grid-cols-2 tablet:gap-6">
            {doctors.map((d) => (
              <figure key={d.name} className="m-0 flex gap-4 tablet:gap-5 tablet:px-2 desktop:px-4">
                {d.src && (
                  <img
                    src={d.src}
                    alt={d.name}
                    width={80}
                    height={80}
                    loading="lazy"
                    className="size-16 flex-none rounded-full object-cover tablet:size-20"
                  />
                )}
                <div>
                  <blockquote className="m-0 font-serif text-[17px] leading-[1.5] text-pretty text-ink-dark tablet:text-lg">
                    “{d.quote}”
                  </blockquote>
                  <figcaption className="mt-3 flex flex-col font-sans">
                    <span className="text-base leading-[1.4] font-bold text-ink-dark">{d.name}</span>
                    {d.role && <span className="text-[15px] leading-[1.4] whitespace-pre-line text-ink">{d.role}</span>}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>

          <div className="mt-12 tablet:mt-14">
            <ButtonLink to="/contact">Get Started</ButtonLink>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-ice-100 pt-15 pb-15 tablet:py-20 desktop:py-24">
        <div className="site-container max-w-[700px]">
          <h2 className={`${display()} text-center`}>Pricing</h2>
          <div className={`mt-5 tablet:mt-6 ${prose}`}>
            {pricing.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* My Practice Philosophy: the longer read */}
      <section className="bg-paper pt-15 pb-20 tablet:py-24 desktop:py-30">
        <div className="site-container max-w-[700px]">
          <h2 className={`${display()} text-center`}>My Practice Philosophy</h2>
          <div className={`mt-5 tablet:mt-6 ${prose}`}>
            {philosophy.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
