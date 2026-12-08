export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; n: string; title: string; items: FaqItem[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "science", n: "01", title: "The science",
    items: [
      { q: "Why does microgravity change anything at the molecular level?", a: "It doesn’t act on single molecules in any meaningful way. It removes the motion that gravity creates from density differences in a fluid: sinking, rising and stirring. Without that motion, growth and ageing are driven by diffusion and chemistry, which is the process you actually want to see and control." },
      { q: "Is microgravity the only useful thing about space?", a: "No. Orbit also allows container-free processing, very large-scale vacuum and the removal of mechanical loading on living tissue. The Why Space page covers each, with the evidence." },
      { q: "Can’t I just simulate microgravity on Earth?", a: "Partly. Magnetic levitation, random positioning machines, clinostats and drop towers each reproduce some effects, for limited times or sample types, and each adds artefacts of its own. That is why we screen on the ground first and use orbit to confirm what matters." },
      { q: "What kinds of process benefit most?", a: "Processes in fluids or melts where particles, crystals, droplets or cells move, settle or touch walls: crystallisation, colloid stability, solidification, layered assembly and 3D cell culture." }
    ]
  },
  {
    id: "process", n: "02", title: "The process",
    items: [
      { q: "Where do I start?", a: "With a free feasibility call. We test your idea against the physics and either recommend a MagRise screen or tell you space is not the right tool." },
      { q: "Do I have to fly?", a: "No. Many programs end after MagRise, either because the ground data answers the question or because it shows no gravity effect." },
      { q: "How long does it take?", a: "A MagRise screen takes weeks. An orbital mission is set by the flight schedule and usually takes months from design review to results." },
      { q: "What do I need to provide?", a: "Your material, any existing characterisation data, and a clear question. We help shape the question." },
      { q: "What if my sample is unstable?", a: "We test hold-time stability before flight. If the sample cannot survive the timeline, we will say so before you commit to a flight." }
    ]
  },
  {
    id: "data", n: "03", title: "The data",
    items: [
      { q: "Is the data regulatory-grade or GMP?", a: "No. ResearchSat produces decision-grade research data. It is designed to inform your development and CMC strategy, not to serve as a GMP release test or a submission-ready study. If later work needs GxP conditions, we will help you plan it with qualified partners." },
      { q: "Who owns the data and any IP?", a: "You do, under the terms of your program agreement. We sign confidentiality agreements before technical discussions." },
      { q: "How do you know an orbital difference is real?", a: "Every flight sample has an identical ground control run on the same timeline in the same hardware. We report effect sizes with uncertainty and compare ground and orbital results with concordance and agreement statistics." },
      { q: "Can we publish?", a: "Yes, and we encourage it where your IP strategy allows. We can help with the methods and analysis sections." }
    ]
  },
  {
    id: "commercials", n: "04", title: "The commercials",
    items: [
      { q: "How much does it cost?", a: "Programs are quoted on scope. A MagRise screen costs a small fraction of an orbital mission, which is why we always start there." },
      { q: "What is the return?", a: "Usually a better decision made earlier, a reusable dataset and, sometimes, a new asset such as a process insight or patentable form. The ROI page shows how we estimate this with your numbers." },
      { q: "What if the result is negative?", a: "You receive the data, the analysis and a recommendation. A controlled negative stops spending on a path that would have failed later." },
      { q: "Are you a launch provider?", a: "No. We design and run the science and the payload, and fly with established launch and station providers." }
    ]
  }
];
