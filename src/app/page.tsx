"use client";

const sections = [
  {
    number: "01",
    title: "A Home of Your Own",
    description: "Fifteen private residences, surrounded by forest, hills and nature. Every home is designed around privacy, comfort and independence.",
  },
  {
    number: "02",
    title: "A Life with Connection",
    description: "Friendly conversations, shared meals, morning greetings and everyday companionship. Human connection is part of the life we want to create.",
  },
  {
    number: "03",
    title: "Support Without Losing Freedom",
    description: "Practical assistance, healthcare coordination, transport and daily services, available when needed while respecting personal choice.",
  },
];

const dailyLife = [
  ["MORNING", "A warm welcome", "Begin the day at your own pace. A friendly greeting or casual conversation may become part of the morning, alongside a walk, time in the garden, breakfast or quiet moments outdoors."],
  ["DAYTIME", "Everyday life, shared naturally", "Residents may prepare food, tend plants, share meals or take part in ordinary household activities with team members. These moments create opportunities to learn from one another, always by choice and with respect for personal independence."],
  ["AFTERNOON", "Cultural exchange and discovery", "Conversation, storytelling, hobbies and shared interests create natural opportunities for cultural exchange. International residents may learn Thai language and local customs, while local team members can practise English and share their traditions, knowledge and experiences."],
  ["EVENING", "Together, or in your own space", "Enjoy a welcoming atmosphere, gentle conversation, shared stories and laughter whenever you wish. Residents remain free to spend the evening privately, in their own home and at their own pace."],
];

const services = [
  ["01", "Personal Assistance & Companionship", "Friendly everyday assistance and companionship, with practical help during ordinary activities when requested. Support is intended to respect each resident's routines, privacy, mobility needs and independence."],
  ["02", "Mobility & Transportation", "Planned internal mobility support, local journeys and essential errands, with outside-estate transportation coordinated when needed. Arrangements, availability and charges will be defined by the resident's service agreement."],
  ["03", "Health & Emergency Coordination", "Coordination of appointments, communication with hospitals and qualified healthcare providers, emergency contacts and designated family members. This is a coordination service, not on-site hospital treatment, intensive care, specialist nursing or 24-hour medical coverage."],
  ["04", "Estate Maintenance & Utilities", "Routine maintenance of homes and shared facilities, with coordination of water, electricity, drainage, roads, lighting and essential infrastructure. Residents will have a clear way to report maintenance needs."],
  ["05", "Gardens, Forest & Landscape Care", "Care of gardens, trees, orchards, edible planting, pathways and shared outdoor spaces, guided by responsible landscape practices. Residents may choose to participate in suitable gardening and outdoor activities."],
  ["06", "Security & Estate Management", "Coordinated estate access and security arrangements, monitoring of shared areas and infrastructure, and clear communication between residents and the estate team, while respecting privacy inside each private home."]
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f3ed] text-[#26352d]">

      <header className="absolute left-0 top-0 z-30 w-full border-b border-white/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 text-white">
          <a href="#" className="text-xl font-semibold tracking-[0.2em]">
            PROJECT 110
            <span className="mt-1 block text-[9px] font-normal tracking-[0.3em] text-white/70">
              RETIREMENT ECO COMMUNITY
            </span>
          </a>
          <nav className="hidden gap-7 text-[10px] tracking-[0.18em] md:flex">
            <a href="#vision">VISION</a>
            <a href="#living">LIVING</a>
          <a href="#our-people">PEOPLE</a>
            <a href="#land-map">LAND MAP</a>
            <a href="#overall-masterplan">MASTER PLAN</a>
            <a href="#landscape">LANDSCAPE</a>
            <a href="#services">SERVICES</a>
            <a href="#contact">CONTACT</a>
          </nav>
          <a href="#contact" className="rounded-full border border-white/70 px-5 py-3 text-[10px] tracking-widest hover:bg-white hover:text-[#26352d]">
            ENQUIRE
          </a>
        </div>
      </header>

      <section
        className="relative flex min-h-[760px] items-end bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(12,28,22,.88),rgba(12,28,22,.22)),url('https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=85')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-48 text-white">
          <p className="mb-7 text-xs tracking-[0.45em] text-[#d7b878]">
            A PRIVATE SANCTUARY FOR LIFE
          </p>
          <h1 className="max-w-4xl text-5xl font-light leading-[1.15] md:text-7xl">
            A different way
            <br />
            to enjoy the years ahead.
          </h1>
        
          <p className="mt-8 max-w-xl text-base leading-8 text-white/80 md:text-lg">
            A private nature community in Nan, Thailand.
            Designed for independent living, meaningful connection
            and the freedom to enjoy life at your own pace.
          </p>
          <a href="#vision" className="mt-10 inline-block rounded-full bg-[#d7b878] px-9 py-4 text-xs tracking-widest text-[#26352d] hover:bg-white">
            DISCOVER PROJECT 110
          </a>

          <div className="mt-20 grid max-w-2xl grid-cols-3 border-t border-white/30 pt-7">
            <div>
              <p className="text-3xl font-light">109.78</p>
              <p className="mt-2 text-[9px] tracking-widest text-white/65">RAI OF LAND · APPROX.</p>
            </div>
            <div>
              <p className="text-3xl font-light">15</p>
              <p className="mt-2 text-[9px] tracking-widest text-white/65">PRIVATE HOMES</p>
            </div>
            <div>
              <p className="text-3xl font-light">NAN</p>
              <p className="mt-2 text-[9px] tracking-widest text-white/65">THAILAND</p>
            </div>
          </div>
        </div>
      </section>

            <section id="project-philosophy" className="bg-[#07150f] px-6 py-28 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 text-xs tracking-[0.35em] text-[#d7b878]">
              THE PURPOSE · PROJECT 110
            </p>

            <h2 className="mb-8 text-3xl font-semibold leading-tight md:text-5xl">
              More Than a Place to Live.
              <span className="mt-2 block text-[#e5c477]">
                A Place to Belong.
              </span>
            </h2>

            <p className="text-lg leading-8 text-white/75">
              PROJECT 110 was created around a simple belief:
              the later chapters of life deserve meaning, companionship
              and peace. We envision a small community where people
              can step away from the pressures of everyday competition
              and reconnect with nature, themselves and one another.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <div className="border-t border-[#d7b878]/60 pt-7">
              <h3 className="mb-4 text-xl font-semibold text-[#e5c477]">
                A Life with Meaning
              </h3>
              <p className="leading-7 text-white/70">
                Life after retirement can be a new beginning.
                A time to slow down, enjoy the natural surroundings,
                pursue personal interests and experience each day
                with greater purpose and freedom.
              </p>
            </div>

            <div className="border-t border-[#d7b878]/60 pt-7">
              <h3 className="mb-4 text-xl font-semibold text-[#e5c477]">
                Companionship and Mutual Care
              </h3>
              <p className="leading-7 text-white/70">
                No one should have to face the later stages of life
                alone. We aim to build a community where residents
                know one another, share experiences and support one
                another, with professional assistance coordinated
                when it is needed.
              </p>
            </div>

            <div className="border-t border-[#d7b878]/60 pt-7">
              <h3 className="mb-4 text-xl font-semibold text-[#e5c477]">
                Dignity Throughout Life
              </h3>
              <p className="leading-7 text-white/70">
                Every person deserves respect, privacy and compassion.
                Our vision is to support residents through changing
                stages of life and to plan responsibly for periods
                when additional care and end-of-life support may
                be required.
              </p>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-4xl border-y border-white/15 py-10 text-center">
            <p className="mb-5 text-2xl font-medium leading-relaxed md:text-3xl">
              "We are not creating homes to sell.
              We are creating a place where people can belong,
              care for one another and live with dignity."
            </p>
            <p className="text-xs tracking-[0.3em] text-[#d7b878]">
              THE PHILOSOPHY OF PROJECT 110
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-3xl text-center">
            <h3 className="mb-4 text-xl font-semibold text-[#e5c477]">
              A Community Built on Mutual Commitment
            </h3>
            <p className="leading-8 text-white/70">
              Residents place their trust in the community and
              contribute to its long-term sustainability. In return,
              PROJECT 110 is committed to developing the homes,
              shared infrastructure, people and support systems
              required to make this vision possible.
              This is a shared commitment, built on transparency,
              responsibility and respect.
            </p>
          </div>
        </div>
      </section>
<section id="vision" className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-2 md:items-center">
  <div>
    <p className="text-[10px] tracking-[0.35em] text-[#9b8150]">
      MORE THAN A HOME · PROJECT 110
    </p>

    <h2 className="mt-7 text-4xl font-light leading-tight md:text-5xl">
      More Than a Home.
      <br />
      A Place to Belong.
    </h2>
  </div>

  <div className="space-y-5 text-base leading-8 text-[#667168]">
    <p>
      PROJECT 110 is envisioned as a private residential community
      where life is shaped by more than the walls of a house.
    </p>

    <p>
      It is about having your own space, enjoying the freedom to
      live at your own pace, and being part of a community where
      friendship, mutual care and human connection remain part
      of everyday life.
    </p>

    <p>
      With 15 planned private residences set within a natural
      landscape, PROJECT 110 seeks to create a place where
      independence and companionship can exist together.
    </p>

    <p>
      This is not a conventional housing development.
      Residents can enjoy privacy and personal independence
      while having opportunities to build friendships, share
      experiences and participate in community life whenever
      they choose.
    </p>

    <p>
      The vision goes beyond purchasing a conventional house.
      It is about participating in the development of a living
      environment designed around meaningful retirement,
      mutual commitment and a shared sense of belonging.
    </p>

    <p className="font-medium text-[#34483a]">
      A home of your own. A community when you want one.
    </p>
  </div>
</section>

      <section id="living" className="bg-[#e9e7dd] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] tracking-[0.35em] text-[#9b8150]">THE WAY OF LIVING</p>
          <h2 className="mt-6 text-4xl font-light md:text-5xl">
            Space to be yourself.
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-[#68736b]">
            Fifteen private residences, thoughtfully planned within a
            natural landscape. Privacy and companionship are not opposites.
            Here, both are part of the vision.
          </p>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {sections.map((item) => (
              <article key={item.number} className="border-t border-[#b9b6a8] pt-7">
                <p className="text-xs tracking-widest text-[#a58b59]">{item.number}</p>
                <h3 className="mt-6 text-xl font-medium">{item.title}</h3>
                <p className="mt-5 text-sm leading-8 text-[#68736b]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="lifetime-living-care" className="bg-[#f5f3ed] px-6 py-28 text-[#26352d]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs tracking-[0.35em] text-[#9a7a42]">
              PROJECT 110 · LIFETIME LIVING & CARE
            </p>
            <h2 className="mb-6 text-3xl font-semibold leading-tight md:text-5xl">
              Support Through Every Stage of Life.
            </h2>
            <p className="text-lg leading-8 text-[#26352d]/75">
              Life changes over time, and the support we need can change
              with it. PROJECT 110 envisions a community designed to
              accompany residents through different stages of later life,
              with independence, companionship and dignity at its heart.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="border border-[#26352d]/15 bg-white p-8">
              <p className="mb-4 text-xs tracking-[0.25em] text-[#9a7a42]">
                STAGE 01
              </p>
              <h3 className="mb-4 text-2xl font-semibold">
                Independent Living
              </h3>
              <p className="leading-8 text-[#26352d]/70">
                Enjoy the freedom of a private home surrounded by nature.
                Residents can follow their own routines, spend time in
                their gardens, pursue personal interests and participate
                in community life at their own pace.
              </p>
            </div>

            <div className="border border-[#26352d]/15 bg-white p-8">
              <p className="mb-4 text-xs tracking-[0.25em] text-[#9a7a42]">
                STAGE 02
              </p>
              <h3 className="mb-4 text-2xl font-semibold">
                Everyday Assistance
              </h3>
              <p className="leading-8 text-[#26352d]/70">
                When daily tasks become more challenging, residents may
                receive assistance with household activities, cleaning,
                gardening, meals and practical everyday needs, according
                to their individual arrangements and agreed services.
              </p>
            </div>

            <div className="border border-[#26352d]/15 bg-white p-8">
              <p className="mb-4 text-xs tracking-[0.25em] text-[#9a7a42]">
                STAGE 03
              </p>
              <h3 className="mb-4 text-2xl font-semibold">
                Additional Support
              </h3>
              <p className="leading-8 text-[#26352d]/70">
                If a resident needs more substantial assistance,
                the community aims to coordinate appropriate support,
                communicate with family or designated contacts, and
                connect with qualified external health and care providers
                according to individual needs.
              </p>
            </div>

            <div className="border border-[#26352d]/15 bg-white p-8">
              <p className="mb-4 text-xs tracking-[0.25em] text-[#9a7a42]">
                STAGE 04
              </p>
              <h3 className="mb-4 text-2xl font-semibold">
                Dignity and End-of-Life Support
              </h3>
              <p className="leading-8 text-[#26352d]/70">
                Every person deserves compassion, respect and dignity
                throughout life's final chapter. Our vision includes
                helping residents and their families plan ahead,
                coordinating appropriate professional services and
                respecting personal wishes, privacy and individual
                choices.
              </p>
            </div>

          </div>

          <div className="mt-12 border-l-2 border-[#9a7a42] bg-white p-7 md:p-9">
            <h3 className="mb-4 text-xl font-semibold">
              A Community of Care, Not a Medical Institution
            </h3>
            <p className="leading-8 text-[#26352d]/70">
              PROJECT 110 is envisioned as a residential community
              built around mutual care and long-term companionship.
              It is not a hospital or a nursing facility. Medical
              treatment, nursing care and specialized services will
              require appropriately qualified external providers
              and formal arrangements. The availability and scope
              of support will be defined transparently before
              residents are accepted.
            </p>
          </div>
        </div>
      </section>
      <section id="mutual-commitment" className="bg-[#263b30] px-6 py-28 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <p className="mb-5 text-xs tracking-[0.35em] text-[#e5c477]">
              PROJECT 110 · MUTUAL COMMITMENT
            </p>
            <h2 className="mb-7 text-3xl font-semibold leading-tight md:text-5xl">
              A Promise Between Us.
            </h2>
            <p className="text-lg leading-8 text-white/75">
              A lasting community cannot be built on one-sided promises.
              It grows through trust, shared responsibility and a
              meaningful commitment between the people who live here
              and the community that supports them.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="border border-white/20 bg-white/5 p-8 md:p-10">
              <p className="mb-4 text-xs tracking-[0.25em] text-[#e5c477]">
                THE RESIDENT'S COMMITMENT
              </p>
              <h3 className="mb-5 text-2xl font-semibold">
                Trust, Participation and Contribution
              </h3>
              <p className="leading-8 text-white/70">
                Residents make a long-term commitment to becoming part
                of the community. Their agreed financial contributions
                help establish and sustain the homes, shared facilities,
                people and systems that support community life.
                Residents are also encouraged to participate in
                community life in ways that suit their abilities,
                interests and personal choices.
              </p>
            </div>

            <div className="border border-white/20 bg-white/5 p-8 md:p-10">
              <p className="mb-4 text-xs tracking-[0.25em] text-[#e5c477]">
                PROJECT 110'S COMMITMENT
              </p>
              <h3 className="mb-5 text-2xl font-semibold">
                A Place, a Team and a Support System
              </h3>
              <p className="leading-8 text-white/70">
                PROJECT 110 is committed to developing and maintaining
                the residential environment, shared infrastructure,
                operational team and agreed support services.
                We aim to provide a community where residents are
                respected, their privacy is protected and their
                changing needs are addressed responsibly.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="border-t border-[#e5c477]/50 pt-6">
              <h3 className="mb-3 text-lg font-semibold text-[#e5c477]">
                Transparency
              </h3>
              <p className="leading-7 text-white/70">
                Contributions, services, responsibilities and
                financial arrangements should be clearly explained
                and documented before any commitment is made.
              </p>
            </div>

            <div className="border-t border-[#e5c477]/50 pt-6">
              <h3 className="mb-3 text-lg font-semibold text-[#e5c477]">
                Long-Term Responsibility
              </h3>
              <p className="leading-7 text-white/70">
                Sustainable operations require responsible budgeting,
                fair staff compensation, maintenance planning and
                financial reserves for future needs.
              </p>
            </div>

            <div className="border-t border-[#e5c477]/50 pt-6">
              <h3 className="mb-3 text-lg font-semibold text-[#e5c477]">
                Respect and Dignity
              </h3>
              <p className="leading-7 text-white/70">
                Every resident deserves to be treated as an individual,
                with respect for personal choices, independence,
                privacy and dignity throughout life.
              </p>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-4xl border-y border-white/20 py-10 text-center">
            <p className="text-2xl font-medium leading-relaxed md:text-3xl">
              "You entrust your life to us.
              We entrust our future to you."
            </p>
            <p className="mt-5 text-xs tracking-[0.3em] text-[#e5c477]">
              TRUST IS A RESPONSIBILITY SHARED
            </p>
          </div>

          <p className="mx-auto mt-8 max-w-4xl text-center text-sm leading-7 text-white/55">
            The specific contribution structure, scope of services,
            resident rights, financial safeguards and long-term
            operating arrangements will be defined through transparent
            agreements and appropriate professional review before
            the community begins accepting residents.
          </p>
        </div>
      </section>
      <section id="our-people" className="bg-[#f5f3ed] px-6 py-28 text-[#26352d]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs tracking-[0.35em] text-[#9a7a42]">
              PROJECT 110 · OUR PEOPLE & SERVICES
            </p>
            <h2 className="mb-6 text-3xl font-semibold leading-tight md:text-5xl">
              The People Behind the Community.
            </h2>
            <p className="text-lg leading-8 text-[#26352d]/75">
              A meaningful community depends on people who make
              everyday life work. PROJECT 110 aims to develop a
              dedicated operations team to maintain the living
              environment, support residents and coordinate essential
              services with care, consistency and accountability.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <div className="border border-[#26352d]/15 bg-white p-7">
              <p className="mb-4 text-3xl">🤝</p>
              <h3 className="mb-3 text-xl font-semibold">
                Resident Support
              </h3>
              <p className="leading-7 text-[#26352d]/70">
                Assistance with agreed everyday needs, personal
                routines and practical activities, while respecting
                each resident's independence, preferences and dignity.
              </p>
            </div>

            <div className="border border-[#26352d]/15 bg-white p-7">
              <p className="mb-4 text-3xl">🏡</p>
              <h3 className="mb-3 text-xl font-semibold">
                Home & Housekeeping
              </h3>
              <p className="leading-7 text-[#26352d]/70">
                Planned housekeeping and residential maintenance
                to help keep each home clean, comfortable and
                functional according to the agreed service plan.
              </p>
            </div>

            <div className="border border-[#26352d]/15 bg-white p-7">
              <p className="mb-4 text-3xl">🌳</p>
              <h3 className="mb-3 text-xl font-semibold">
                Garden & Landscape
              </h3>
              <p className="leading-7 text-[#26352d]/70">
                Gardening, pruning, watering, orchard care and
                landscape maintenance across private residential
                areas and shared natural spaces.
              </p>
            </div>

            <div className="border border-[#26352d]/15 bg-white p-7">
              <p className="mb-4 text-3xl">🔧</p>
              <h3 className="mb-3 text-xl font-semibold">
                Maintenance & Utilities
              </h3>
              <p className="leading-7 text-[#26352d]/70">
                Monitoring and maintaining essential systems,
                including electricity, solar power, water storage,
                filtration, communications and property infrastructure.
              </p>
            </div>

            <div className="border border-[#26352d]/15 bg-white p-7">
              <p className="mb-4 text-3xl">🛡️</p>
              <h3 className="mb-3 text-xl font-semibold">
                Safety & Emergency Coordination
              </h3>
              <p className="leading-7 text-[#26352d]/70">
                Community safety procedures, emergency communication
                and coordination with appropriate external emergency
                services and public authorities when required.
              </p>
            </div>

            <div className="border border-[#26352d]/15 bg-white p-7">
              <p className="mb-4 text-3xl">❤️</p>
              <h3 className="mb-3 text-xl font-semibold">
                Health & Family Coordination
              </h3>
              <p className="leading-7 text-[#26352d]/70">
                Communication with designated family contacts,
                appointment coordination and connection with
                qualified external healthcare providers when needed.
              </p>
            </div>

          </div>

          <div className="mt-12 border-l-2 border-[#9a7a42] bg-white p-7 md:p-9">
            <h3 className="mb-4 text-xl font-semibold">
              A Team That Makes Community Life Possible
            </h3>
            <p className="leading-8 text-[#26352d]/70">
              The operational model will be developed around
              appropriate staffing levels, clear responsibilities,
              fair compensation, practical work schedules and
              continuity of essential services. Specific staffing
              arrangements and service availability will be established
              before residents are accepted.
            </p>
          </div>
        </div>
      </section>



            <section id="self-sufficient-living" className="bg-[#07150f] px-6 py-28 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs tracking-[0.35em] text-[#d7b878]">
              PROJECT 110 · SELF-SUFFICIENT LIVING
            </p>
            <h2 className="mb-6 text-3xl font-semibold leading-tight md:text-5xl">
              A Life Supported by Nature.
            </h2>
            <p className="text-lg leading-8 text-white/75">
              PROJECT 110 is designed around a resilient way of living,
              where natural resources, thoughtful infrastructure and
              human support work together to create a peaceful and
              sustainable living environment.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <div className="border border-white/15 bg-white/5 p-7">
              <p className="mb-4 text-3xl">🌱</p>
              <h3 className="mb-3 text-xl font-semibold text-[#e5c477]">
                01 · LAND
              </h3>
              <p className="leading-7 text-white/70">
                Productive landscapes with kitchen gardens, fruit
                orchards and upland rice cultivation. Each residential
                area is planned to make responsible use of the land
                while respecting the natural terrain.
              </p>
            </div>

            <div className="border border-white/15 bg-white/5 p-7">
              <p className="mb-4 text-3xl">💧</p>
              <h3 className="mb-3 text-xl font-semibold text-[#e5c477]">
                02 · WATER
              </h3>
              <p className="leading-7 text-white/70">
                Rainwater harvesting, water storage and appropriate
                filtration systems are intended to support everyday
                household needs, gardens and essential activities
                throughout the seasons.
              </p>
            </div>

            <div className="border border-white/15 bg-white/5 p-7">
              <p className="mb-4 text-3xl">🌬️</p>
              <h3 className="mb-3 text-xl font-semibold text-[#e5c477]">
                03 · AIR
              </h3>
              <p className="leading-7 text-white/70">
                Natural ventilation, daylight and surrounding greenery
                shape the residential environment. Building orientation
                and landscape planning aim to create comfortable spaces
                in harmony with nature.
              </p>
            </div>

            <div className="border border-white/15 bg-white/5 p-7">
              <p className="mb-4 text-3xl">☀️</p>
              <h3 className="mb-3 text-xl font-semibold text-[#e5c477]">
                04 · ENERGY
              </h3>
              <p className="leading-7 text-white/70">
                Solar power and battery storage are planned to support
                essential household systems, with backup arrangements
                for periods when renewable energy is insufficient.
              </p>
            </div>

            <div className="border border-white/15 bg-white/5 p-7">
              <p className="mb-4 text-3xl">👥</p>
              <h3 className="mb-3 text-xl font-semibold text-[#e5c477]">
                05 · PEOPLE
              </h3>
              <p className="leading-7 text-white/70">
                A dedicated team supports daily living through
                property maintenance, gardening, household assistance,
                infrastructure operations and coordination of
                health-related services when needed.
              </p>
            </div>

            <div className="border border-[#d7b878]/40 bg-[#d7b878]/10 p-7">
              <p className="mb-4 text-3xl">🏡</p>
              <h3 className="mb-3 text-xl font-semibold text-[#e5c477]">
                ONE CONNECTED COMMUNITY
              </h3>
              <p className="leading-7 text-white/80">
                These five elements are designed to work as one
                connected system, supported by a central community hub
                and external service networks whenever additional
                assistance is required.
              </p>
            </div>

          </div>

          <p className="mt-12 max-w-4xl border-l-2 border-[#d7b878] pl-6 text-sm leading-7 text-white/60">
            Our goal is to achieve the highest practical level of
            self-reliance while maintaining reliable backup systems
            and access to external support. All systems will be
            developed according to site conditions, engineering
            requirements and operational feasibility.
          </p>
        </div>
      </section>


      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-2 md:items-center">
        <div
          className="min-h-[400px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/project-110-teak-forest-rainy-season.png')",
          }}
        />
        <div>
          <p className="text-[10px] tracking-[0.35em] text-[#9b8150]">NATURE & PRIVACY</p>
          <h2 className="mt-6 text-4xl font-light leading-tight md:text-5xl">
            Surrounded by nature.
            <br />
            Connected by choice.
          </h2>
          <p className="mt-7 leading-8 text-[#68736b]">
  Forested hills, natural streams, gardens and private terraces
  create the setting for a slower rhythm of life. Each residence
  is envisioned within approximately five rai of surrounding
  natural environment, allowing generous space, personal privacy
  and room for trees, gardens and open outdoor areas.
</p>
<p className="mt-5 leading-8 text-[#68736b]">
  Residents can enjoy nature, take a walk, relax outdoors or
  spend quiet time in their own surroundings, while remaining
  connected to the wider community. The five-rai concept describes
  the intended residential environment, not a confirmed individual
  land title or legally subdivided ownership allocation.
</p>
        </div>
      </section>

      <section id="land-map" className="bg-[#07150f] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs tracking-[0.35em] text-[#d7b878]">
            PROJECT 110 · LAND & PARCEL MAP
          </p>
          <h2 className="mb-6 text-3xl font-semibold md:text-5xl">
            The Land Behind the Vision.
          </h2>
          <p className="mb-10 max-w-3xl leading-8 text-white/75">The PROJECT 110 site consists of four adjoining land parcels. A natural stream is an important feature of the landscape. This map presents the land intended for development as Mountain Sanctuary Estate.</p>

          <a href="/images/project-110-master-land-map.png" target="_blank" rel="noreferrer">
            <img
              src="/images/project-110-master-land-map.png"
              alt="PROJECT 110 Master Land Map showing four land parcels"
              className="h-auto w-full rounded-2xl border border-[#d7b878]/50"
            />
          </a>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-white/15 p-6">
              <p className="text-sm text-white/60">TOTAL PROJECT AREA</p>
              <p className="mt-2 text-3xl font-semibold text-[#e5c477]">109.7775 Rai</p>
              <p className="mt-2 text-sm text-white/70">109 Rai, 3 Ngan and 11 Square Wah.</p>
            </div>
            <div className="rounded-xl border border-white/15 p-6">
              <p className="text-sm text-white/60">LAND PARCELS</p>
              <p className="mt-2 text-3xl font-semibold text-[#e5c477]">4 Parcels</p>
              <p className="mt-2 text-sm text-white/70">Four adjoining land parcels</p>
            </div>
            <div className="rounded-xl border border-white/15 p-6">
              <p className="text-sm text-white/60">REFERENCE COORDINATE</p>
              <p className="mt-2 text-xl font-semibold text-[#e5c477]">18.816333 N</p>
              <p className="text-xl font-semibold text-[#e5c477]">100.842750 E</p>
              <p className="mt-2 text-sm text-white/70">Approximate reference pin · WGS 84</p>
            </div>
          </div>

          <p className="mt-8 text-xs leading-6 text-white/50">
            This is a conceptual parcel overview for project presentation.
            Exact boundaries, coordinates, land area and development feasibility
            must be verified against official ALRO documents and professional survey data.
          </p>
        </div>
      </section>
      <section id="overall-masterplan" className="bg-[#f5f3ed] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] tracking-[0.35em] text-[#9b8150]">
            PROJECT 110 · THE BIGGER PICTURE
          </p>

          <h2 className="mt-6 max-w-4xl text-4xl font-light leading-tight md:text-5xl">
            A Private Sanctuary.
            <br />
            One Connected Community.
          </h2>

          <p className="mt-7 max-w-3xl leading-8 text-[#68736b]">
            PROJECT 110 is envisioned as a private nature-based residential
            sanctuary for just 15 residents. The overall concept brings
            together individual homes, shared facilities, natural landscapes
            and coordinated support within one connected setting.
          </p>

          <figure className="mt-14 overflow-hidden rounded-sm border border-[#d8d4c8] bg-white">
            <a
              href="/images/project-110-overall-master-plan.png"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View the PROJECT 110 overall conceptual master plan"
            >
              <img
                src="/images/project-110-overall-master-plan.png"
                alt="PROJECT 110 overall conceptual master plan showing 15 private residences and a central community hub"
                className="block h-auto w-full"
              />
            </a>
            <figcaption className="px-5 py-4 text-xs leading-6 text-[#858a81]">
              PROJECT 110 · Overall Conceptual Master Plan
              <span className="mt-1 block">
                Select the image to view it in full size.
              </span>
            </figcaption>
          </figure>

          <div className="mt-16 grid gap-9 md:grid-cols-2">
            <article className="border-t border-[#c9c5b8] pt-6">
              <p className="text-xs tracking-widest text-[#a58b59]">01 · PRIVATE LIVING</p>
              <h3 className="mt-4 text-xl font-medium">Fifteen Private Residences</h3>
              <p className="mt-4 text-sm leading-8 text-[#68736b]">
                Fifteen individual homes are envisioned across the landscape,
                each offering personal space, privacy and a connection to nature.
              </p>
            </article>

            <article className="border-t border-[#c9c5b8] pt-6">
              <p className="text-xs tracking-widest text-[#a58b59]">02 · CENTRAL SERVICES</p>
              <h3 className="mt-4 text-xl font-medium">The Central Hub</h3>
              <p className="mt-4 text-sm leading-8 text-[#68736b]">
                A proposed shared center for daily coordination, resident
                services, family communication and community activities.
              </p>
            </article>

            <article className="border-t border-[#c9c5b8] pt-6">
              <p className="text-xs tracking-widest text-[#a58b59]">03 · CONNECTIVITY</p>
              <h3 className="mt-4 text-xl font-medium">Roads & Delivery Network</h3>
              <p className="mt-4 text-sm leading-8 text-[#68736b]">
                A planned internal access network and proposed drone delivery
                system connecting the central hub with individual residences.
              </p>
            </article>

            <article className="border-t border-[#c9c5b8] pt-6">
              <p className="text-xs tracking-widest text-[#a58b59]">04 · EMERGENCY CONCEPT</p>
              <h3 className="mt-4 text-xl font-medium">Emergency Coordination</h3>
              <p className="mt-4 text-sm leading-8 text-[#68736b]">
                A proposed emergency coordination area, including a helicopter
                landing concept, subject to site assessment and aviation approvals.
              </p>
            </article>
          </div>

          <div className="mt-16">
            <p className="text-[10px] tracking-[0.3em] text-[#a58b59]">
              THE DEVELOPMENT JOURNEY
            </p>
            <h3 className="mt-5 text-2xl font-light">
              A considered process, developed in stages.
            </h3>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              <article className="border-t border-[#c9c5b8] pt-6">
                <p className="text-xs tracking-widest text-[#a58b59]">STAGE 01</p>
                <h4 className="mt-4 text-lg font-medium">Planning & Preparation</h4>
                <p className="mt-4 text-sm leading-8 text-[#68736b]">
                  Review the site, natural landscape and existing infrastructure.
                  Develop residence concepts and individual environment plans,
                  alongside technical, legal and regulatory reviews. Plan utilities,
                  access, drainage and shared infrastructure.
                </p>
              </article>
              <article className="border-t border-[#c9c5b8] pt-6">
                <p className="text-xs tracking-widest text-[#a58b59]">STAGE 02</p>
                <h4 className="mt-4 text-lg font-medium">Residence & Environment Development</h4>
                <p className="mt-4 text-sm leading-8 text-[#68736b]">
                  Following relevant commitments, written agreements, funding
                  arrangements and required approvals, development may proceed
                  for the relevant residence. The home and its surroundings are
                  planned together, including gardens, trees, outdoor spaces,
                  access routes and coordination of essential infrastructure.
                </p>
              </article>
              <article className="border-t border-[#c9c5b8] pt-6">
                <p className="text-xs tracking-widest text-[#a58b59]">STAGE 03</p>
                <h4 className="mt-4 text-lg font-medium">Inspection & Preparation for Occupancy</h4>
                <p className="mt-4 text-sm leading-8 text-[#68736b]">
                  Inspect the residence and relevant facilities, review utilities,
                  access, safety and essential systems, prepare the landscape and
                  resident support arrangements, and coordinate the move-in process.
                </p>
              </article>
            </div>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <article className="border-t border-[#c9c5b8] pt-6">
              <p className="text-xs tracking-widest text-[#a58b59]">INFRASTRUCTURE PLANNING</p>
              <h3 className="mt-4 text-xl font-medium">Essential Systems & Connectivity</h3>
              <p className="mt-4 text-sm leading-8 text-[#68736b]">
                Planning considerations include access roads and internal circulation,
                water supply and management, electricity and utilities, drainage and
                wastewater, outdoor lighting, communications, emergency coordination,
                and maintenance access for estate operations.
              </p>
            </article>
            <article className="border-t border-[#c9c5b8] pt-6">
              <p className="text-xs tracking-widest text-[#a58b59]">INDICATIVE PLANNING ESTIMATE</p>
              <h3 className="mt-4 text-xl font-medium">Approximately Two Years</h3>
              <p className="mt-4 text-sm leading-8 text-[#68736b]">
                The current planning estimate is approximately two years.
                This is an indicative estimate, not a guaranteed completion date.
                The actual programme will depend on legal permissions, technical
                reviews, funding arrangements, construction conditions and
                project agreements.
              </p>
            </article>
          </div>
          <figure className="mt-12 overflow-hidden rounded-sm border border-[#c9c5b8] bg-white">
            <a
              href="/images/project-110-development-journey.png"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/project-110-development-journey.png"
                alt="PROJECT 110 Development Journey"
                className="block h-auto w-full"
              />
            </a>
          </figure>
          <p className="mt-12 text-xs leading-7 text-[#8b918a]">
            This illustration represents the development vision only.
            Final locations, road alignments, hub facilities, landing areas
            and infrastructure will be determined through official land
            information, site surveys, professional design and relevant approvals.
          </p>
        </div>
      </section>
      <section id="masterplan" className="bg-[#263b30] px-6 py-28 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] tracking-[0.35em] text-[#d7b878]">
            THE PRIVATE RESIDENCE
          </p>

          <h2 className="mt-6 text-4xl font-light leading-tight md:text-5xl">
            A Home Within Nature.
            <br />
            A Life of Your Own.
          </h2>

          <p className="mt-7 max-w-3xl leading-8 text-white/70">
  Each residence is planned around a private home and outdoor
  living space, complemented by personal gardens, edible planting,
  fruit trees, agroforestry, natural green areas and walking paths.
  The approximately five-rai concept describes the intended
  surrounding residential environment, bringing together privacy,
  nature and shared infrastructure within the wider landscape.
</p>

          <figure className="mt-14 overflow-hidden rounded-sm border border-white/15 bg-white/5">
            <a
              href="/images/project-110-master-plan.png"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the PROJECT 110 master plan image"
            >
              <img
                src="/images/project-110-master-plan.png"
                alt="PROJECT 110 conceptual master plan for a five-rai private residence in nature"
                className="block h-auto w-full"
              />
            </a>
            <figcaption className="px-5 py-4 text-xs leading-6 text-white/55">
              PROJECT 110 · Conceptual Master Plan · Five-Rai Private Residence
              <span className="block mt-1">
                Select the image to view it in full size.
              </span>
            </figcaption>
          </figure>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["0.5 RAI", "Private Home & Terrace"],
              ["0.5 RAI", "Edible Kitchen Garden"],
              ["1 RAI", "Rain-fed Upland Rice"],
              ["1.5 RAI", "Fruit Orchard & Agroforestry"],
              ["1.5 RAI", "Natural Green Space & Paths"],
            ].map(([area, title]) => (
              <article key={title} className="border-t border-white/25 pt-6">
                <p className="text-2xl font-light text-[#d7b878]">{area}</p>
                <h3 className="mt-3 text-sm leading-6">{title}</h3>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
  <article className="border-t border-white/25 pt-6">
    <p className="text-xs tracking-widest text-[#d7b878]">
      THE RESIDENTIAL CONCEPT
    </p>
    <h3 className="mt-4 text-2xl font-light">
      A Raised Timber Home.
      <br />
      A Private Life in Nature.
    </h3>
    <p className="mt-5 text-sm leading-8 text-white/70">
      The proposed home design is a spacious raised timber-house
      concept intended to blend with the natural landscape.
      Generous living areas and an outdoor veranda are envisioned
      as places to relax, enjoy the garden and connect with the
      surrounding environment.
    </p>
    <p className="mt-5 text-sm leading-8 text-white/70">
      The current residential design concept includes three
      bedrooms and two bathrooms. These are planning intentions
      and may be refined through detailed architectural design.
    </p>
  </article>

  <article className="border-t border-white/25 pt-6">
    <p className="text-xs tracking-widest text-[#d7b878]">
      ACCESSIBILITY & COMFORT
    </p>
    <h3 className="mt-4 text-2xl font-light">
      Designed with Changing Needs in Mind.
    </h3>
    <p className="mt-5 text-sm leading-8 text-white/70">
      Accessibility is intended to be considered from the
      beginning, with wheelchair-friendly circulation, accessible
      bathroom concepts and sufficient space for assistance
      when needed.
    </p>
    <p className="mt-5 text-sm leading-8 text-white/70">
      The aim is to support comfort, dignity and independence
      through different stages of life. Final dimensions,
      construction details and accessibility provisions remain
      subject to professional design and review.
    </p>
  </article>
</div>
<p className="mt-12 text-xs leading-6 text-white/45">
            This is a conceptual residential layout. Actual land allocation,
            building design, utilities and construction details remain subject
            to site survey, professional design and relevant approvals.
          </p>
        </div>
      </section>

      <section className="bg-[#e9e7dd] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] tracking-[0.35em] text-[#9b8150]">A DAY FILLED WITH LIFE</p>
          <h2 className="mt-6 text-4xl font-light md:text-5xl">
            The little moments matter.
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-[#68736b]">
            A meaningful retirement is about more than a beautiful home.
            It is also about everyday human connection, shared experiences
            and the freedom to choose how each day unfolds.
          </p>

                    <figure className="mt-12 overflow-hidden rounded-2xl border border-[#d8d4c8] bg-white shadow-sm">
            <a
              href="/images/project-110-a-day-filled-with-life.png"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View PROJECT 110 daily community life"
            >
              <img
                src="/images/project-110-a-day-filled-with-life.png"
                alt="PROJECT 110 residents sharing everyday life, conversation and companionship"
                className="block h-auto w-full"
                loading="lazy"
              />
            </a>
            <figcaption className="px-5 py-4 text-xs leading-6 text-[#858a81]">
              PROJECT 110 · A Day Filled With Life
              <span className="mt-1 block">
                Everyday companionship, shared experiences and meaningful connections.
              </span>
            </figcaption>
          </figure>
<div className="mt-16 grid gap-8 md:grid-cols-4">
            {dailyLife.map(([time, title, description]) => (
              <article key={time} className="border-t border-[#b9b6a8] pt-6">
                <p className="text-[10px] tracking-[0.2em] text-[#9b8150]">{time}</p>
                <h3 className="mt-5 text-lg">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#68736b]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="landscape" className="bg-[#f5f3ed] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] tracking-[0.35em] text-[#9b8150]">
            THE LAND & ITS NATURAL CHARACTER
          </p>

          <h2 className="mt-6 max-w-3xl text-4xl font-light leading-tight md:text-5xl">
            One connected landscape.
            <br />
            Four adjoining land parcels.
          </h2>

          <p className="mt-7 max-w-3xl leading-8 text-[#68736b]">
            PROJECT 110 is planned across four adjoining land parcels
            that form one connected site in Phu Phiang, Nan, Thailand.
            The landscape is shaped by hills, valleys, existing plantations
            and the natural watercourse known locally as Tuan Stream.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <article className="border-t border-[#c9c5b8] pt-7">
              <p className="text-3xl font-light text-[#9b8150]">109.7775</p>
              <h3 className="mt-4 text-lg">Rai of Land</h3>
              <p className="mt-3 text-sm leading-7 text-[#68736b]">
                The combined recorded area is 109 rai, 3 ngan and 11 square wah,
                equivalent to approximately 175,644 square metres.
              </p>
            </article>

            <article className="border-t border-[#c9c5b8] pt-7">
              <p className="text-3xl font-light text-[#9b8150]">04</p>
              <h3 className="mt-4 text-lg">Adjoining Parcels</h3>
              <p className="mt-3 text-sm leading-7 text-[#68736b]">
                Four adjoining land parcels are considered together
                as the wider project landscape.
              </p>
            </article>

            <article className="border-t border-[#c9c5b8] pt-7">
              <p className="text-3xl font-light text-[#9b8150]">Tuan Stream</p>
              <h3 className="mt-4 text-lg">Natural Watercourse</h3>
              <p className="mt-3 text-sm leading-7 text-[#68736b]">
                The local watercourse is an important part of the
                landscape and the project's nature-led vision.
              </p>
            </article>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <article className="border-t border-[#c9c5b8] pt-7">
              <h3 className="text-xl font-medium">Teak Plantations</h3>
              <p className="mt-4 text-sm leading-8 text-[#68736b]">
                Existing teak plantation areas form part of the site's
                established landscape character.
              </p>
            </article>

            <article className="border-t border-[#c9c5b8] pt-7">
              <h3 className="text-xl font-medium">Rubber Plantations</h3>
              <p className="mt-4 text-sm leading-8 text-[#68736b]">
                Existing rubber plantation areas are recognised as a
                distinct part of the land's current use and vegetation.
              </p>
            </article>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <article className="border-t border-[#c9c5b8] pt-7">
              <p className="text-xs tracking-widest text-[#9b8150]">LANDSCAPE STEWARDSHIP</p>
              <h3 className="mt-4 text-xl font-medium">Respecting the Existing Natural Landscape</h3>
              <p className="mt-4 text-sm leading-8 text-[#68736b]">
                Development planning aims to respect the site's existing natural
                character. Existing trees and vegetation are intended to be retained
                wherever practical and legally permitted. Any land alteration or
                vegetation management will require appropriate assessment and
                relevant permissions.
              </p>
            </article>
            <article className="border-t border-[#c9c5b8] pt-7">
              <p className="text-xs tracking-widest text-[#9b8150]">RESIDENTIAL OUTDOOR LIVING</p>
              <h3 className="mt-4 text-xl font-medium">Gardens, Paths & Shared Outdoor Spaces</h3>
              <p className="mt-4 text-sm leading-8 text-[#68736b]">
                Personal gardens, fruit trees, edible planting and outdoor spaces
                are intended to be coordinated with each residence. Walking paths
                and shared outdoor areas will be considered as part of the wider
                landscape plan. Ongoing garden, forest and landscape care is
                envisioned as part of estate operations, balancing development
                with the site's natural character.
              </p>
            </article>
          </div>
          <p className="mt-12 text-xs leading-6 text-[#8b918a]">
            Land area is based on the recorded combined parcel figures.
            Descriptions of landscape and water features are for concept
            presentation. Exact boundaries, water access, land use,
            development rights and construction feasibility remain subject
            to official survey, verification and relevant approvals.
          </p>
        </div>
      </section>
      {/* PROJECT116:SECTION-END */}

      <section id="services" className="mx-auto max-w-7xl px-6 py-28">
        <p className="text-[10px] tracking-[0.35em] text-[#9b8150]">THOUGHTFUL SUPPORT</p>
        <figure className="mt-12 overflow-hidden rounded-2xl border border-[#d8d4c8] bg-white shadow-sm">
          <a
            href="/images/project-110-people-and-estate-operations.png"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/images/project-110-people-and-estate-operations.png"
              alt="PROJECT 110 estate team supporting residents, health coordination, security and landscape care"
              className="block h-auto w-full"
            />
          </a>
          <figcaption className="px-6 py-4 text-sm leading-7 text-[#68736c]">
            <p className="font-medium">PROJECT 110 · The People Behind PROJECT 110</p>
            <p className="mt-1">A dedicated team supporting daily life, resident wellbeing and the care of the estate.</p>
          </figcaption>
        </figure>
        <h2 className="mt-6 text-4xl font-light md:text-5xl">
          Everyday life, made easier.
        </h2>
        <p className="mt-6 max-w-2xl leading-8 text-[#68736b]">
          PROJECT 110 is being planned as a privately managed residential
          environment supported by a dedicated estate team. The team is intended
          to provide practical day-to-day assistance, familiar human interaction
          and coordinated estate services while protecting each resident's
          independence, personal routines and privacy.
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([number, title, description]) => (
            <article key={number} className="border-t border-[#c9c5b8] pt-6">
              <p className="text-xs text-[#a58b59]">{number}</p>
              <h3 className="mt-4 text-xl">{title}</h3>
              <p className="mt-4 max-w-xl text-sm leading-8 text-[#68736b]">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 max-w-4xl border-l-2 border-[#9b8150] pl-6 text-sm leading-7 text-[#68736b]">
          Service scope, schedules and charges will be set out in the
          applicable written service agreement. Healthcare and specialist
          services will be coordinated with external qualified providers and
          arranged separately where required. Medical treatment, hospital
          admission, specialist nursing, medication, insurance and personal
          medical expenses are not automatically included.
        </p>
      </section>

      <section className="bg-[#263b30] px-6 py-28 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] tracking-[0.35em] text-[#d7b878]">THE PRINCIPLE</p>
          <h2 className="mt-6 max-w-3xl text-4xl font-light leading-tight md:text-5xl">
            Care should bring people closer.
            <br />
            Never take their freedom away.
          </h2>
          <p className="mt-8 max-w-2xl leading-8 text-white/65">
            Every resident has a different personality, routine and set of
            preferences. Our vision is to make support available without
            forcing everyone to live in the same way.
          </p>
        </div>
      </section>

      <section id="location-directions" className="bg-[#07150f] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs tracking-[0.35em] text-[#d7b878]">
            PROJECT 110 · LOCATION & DIRECTIONS
          </p>
          <h2 className="mb-6 text-3xl font-semibold md:text-5xl">
            Remote in Nature. Connected to the City.
          </h2>
          <p className="mb-10 max-w-3xl leading-8 text-white/75">The project is set within the natural surroundings of Nan Province, with road connections to the city and key destinations. This map provides the project's reference location and preliminary travel information.</p>
          <a href="/images/project-110-location-directions.png" target="_blank" rel="noreferrer">
            <img
              src="/images/project-110-location-directions.png"
              alt="PROJECT 110 Location and Directions Map"
              className="h-auto w-full rounded-2xl border border-white/20"
            />
          </a>
          <p className="mt-5 text-xs leading-6 text-white/50">Click the image to view it in full size. Distances and routes are indicative and should be checked against current maps and on-site information before being published as official information.</p>
        </div>
      </section>
      <section id="contact" className="bg-[#e9e7dd] px-6 py-28 text-center">
        <p className="text-[10px] tracking-[0.35em] text-[#9b8150]">THE BEGINNING OF A NEW CHAPTER</p>
        <h2 className="mt-7 text-4xl font-light leading-tight md:text-5xl">
          Imagine the years ahead.
          <br />
          Make them meaningful.
        </h2>
        <p className="mx-auto mt-7 max-w-xl leading-8 text-[#68736b]">
          Discover the vision behind PROJECT 110 and learn more about
          our planned private residential community in Nan, Thailand.
        </p>
        <div className="mx-auto mt-10 max-w-2xl border-y border-[#c9c5b8] py-6">
          <p className="text-xs tracking-[0.25em] text-[#9b8150]">
            PROJECT STATUS · PLANNING & DEVELOPMENT PREPARATION
          </p>
          <p className="mt-4 text-sm leading-8 text-[#68736b]">
            PROJECT 110 is currently in its planning and development preparation
            stage. This is a long-term residential community vision. Implementation
            will depend on the necessary legal, technical, financial and operational
            preparations. We welcome enquiries and expressions of interest from
            people who would like to learn more about the concept and its future
            development process.
          </p>
        </div>
        <p className="mt-12 text-xs tracking-widest text-[#9b8150]">
          PROJECT 110 · NAN · THAILAND
        </p>
      
<div className="mt-6">
  <p className="text-sm text-gray-500">EMAIL</p>
  <a
    href="mailto:project110.community@gmail.com"
    className="font-medium text-blue-600 hover:underline"
  >
    project110.community@gmail.com
  </a>
</div>

<div id="contact-pdf-form" className="mt-10 rounded-2xl border border-gray-200 p-6">
  <p className="text-sm font-semibold tracking-widest text-amber-700">
    PRIVATE EXPRESSION OF INTEREST
  </p>

  <h3 className="mt-3 text-xl font-semibold">
    Begin Your Journey with PROJECT 110
  </h3>

  <p className="mt-3 text-sm leading-7 text-gray-600">
    Download our Expression of Interest Form, complete all sections,
    sign the document, and return the completed form to our team by email.
  </p>

  <a
    href="/documents/project-110-expression-of-interest.pdf"
    download
    className="mt-5 inline-flex items-center rounded-lg bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-700"
  >
    Download PDF Form
  </a>

  <p className="mt-4 text-xs leading-6 text-gray-500">
    Please keep a copy of your completed form for your personal records.
  </p>

  <p className="mt-3 text-sm text-gray-600">
    Return your completed form to:
    <a
      href="mailto:project110.community@gmail.com"
      className="ml-1 font-medium text-blue-600 hover:underline"
    >
      project110.community@gmail.com
    </a>
  </p>
</div></section>

      

      <section id="project-location" className="bg-[#07150f] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs tracking-[0.35em] text-[#d7b878]">
            PROJECT 110 · LOCATION & DIRECTIONS
          </p>

          <h2 className="mb-4 text-3xl font-semibold md:text-5xl">
            Find Your Way to PROJECT 110.
          </h2>

          <p className="mb-10 max-w-3xl leading-8 text-white/75">Remote in Nature. Connected to the City. PROJECT 110 is located in Fai Kaeo, Phu Phiang District, Nan Province, Thailand, surrounded by nature and connected to the city and key destinations.</p>

          <div className="grid items-start gap-10 md:grid-cols-2">
            <div>
              <a
                href="https://maps.app.goo.gl/o4qNb7ugecc93N8n8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-[#d7b878] px-8 py-4 font-semibold text-[#07150f] transition hover:bg-white"
              >
                GET DIRECTIONS · OPEN GOOGLE MAPS
              </a>

              <div className="mt-8 space-y-3">
                <p className="text-2xl font-semibold text-[#e5c477]">
                  PROJECT 110
                </p>
                <p className="text-lg">Mountain Sanctuary Estate</p>
                <p className="text-sm leading-7 text-white/70">
                  Fai Kaeo, Phu Phiang, Nan, Thailand
                  <br />
                  Fai Kaeo Subdistrict, Phu Phiang District, Nan Province, Thailand.
                </p>
                <div className="border-t border-white/15 pt-5">
                  <p className="text-xs tracking-widest text-white/50">
                    PROJECT REFERENCE COORDINATES
                  </p>
                  <p className="mt-2 text-lg text-[#e5c477]">
                    18.816333 N, 100.842750 E
                  </p>
                </div>
              </div>
            </div>

            <div>
              <a
                href="/images/project-110-location-directions.png"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/images/project-110-location-directions.png"
                  alt="PROJECT 110 travel routes and nearby facilities"
                  className="h-auto w-full rounded-2xl border border-[#d7b878]/50"
                />
              </a>
              <p className="mt-3 text-xs leading-6 text-white/50">
                Approximate road distances and travel information.
                Click the image to view it in full size.
              </p>
            </div>
          </div>

          <p className="mt-10 border-t border-white/15 pt-6 text-xs leading-6 text-white/45">
            The Google Maps pin indicates the project's reference location.
            Parcel boundaries and official survey coordinates must be verified
            against relevant land documents and professional survey data.
          </p>
        </div>
      </section>
      
      <footer className="bg-[#1c2d24] px-6 py-9 text-center text-[10px] tracking-widest text-white/50">
        © 2026 PROJECT 110. CONCEPT PRESENTATION.
      </footer>
    </main>
  );
}

















