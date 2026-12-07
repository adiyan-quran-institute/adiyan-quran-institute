"use client";

import { useState } from "react";

const courses = [
  { n: "01", title: "Quran Reading & Qaida", desc: "Build a confident foundation in Arabic letters, pronunciation and fluent reading.", tag: "Beginner friendly" },
  { n: "02", title: "Quran with Tajweed", desc: "Learn the rules of Tajweed and recite the words of the Quran correctly.", tag: "All levels" },
  { n: "03", title: "Hifzul Quran", desc: "A structured memorisation journey with revision plans and teacher guidance.", tag: "Personal plan" },
  { n: "04", title: "Quran Recitation", desc: "Improve fluency, rhythm, articulation and confidence in your recitation.", tag: "Skill building" },
  { n: "05", title: "Islamic Studies for Kids", desc: "Age-appropriate foundations in Islamic manners, beliefs and daily practice.", tag: "For children" },
  { n: "06", title: "Daily Duas & Salah", desc: "Learn essential duas, prayer steps and everyday Islamic practices.", tag: "Practical learning" },
];

export default function Home() {
  const [bn, setBn] = useState(false);
  const t = (en: string, bd: string) => bn ? bd : en;
  const wa = "https://wa.me/8801608634394";
  return (
    <main>
      <div className="topline"><span>✦ {t("PERSONALISED ONLINE QURAN LEARNING","ব্যক্তিগত অনলাইন কুরআন শিক্ষা")}</span><span>Worldwide · One-to-one · Flexible schedules</span></div>
      <header className="nav wrap">
        <a className="brand" href="#"><span className="brandmark">۞</span><span><b>ADIYAN</b><small>QURAN INSTITUTE</small></span></a>
        <nav><a href="#about">{t("About","পরিচিতি")}</a><a href="#courses">{t("Courses","কোর্স")}</a><a href="#teachers">{t("Teachers","শিক্ষক")}</a><a href="#pricing">{t("Pricing","ফি")}</a></nav>
        <div className="navactions"><button className="lang" onClick={() => setBn(!bn)}>{bn ? "EN" : "বাংলা"}</button><a className="navcta" href={wa} target="_blank">WhatsApp ↗</a></div>
      </header>

      <section className="hero">
        <div className="hero-pattern" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span /> {t("A PERSONAL PATH TO QURAN","কুরআন শিক্ষার ব্যক্তিগত যাত্রা")}</div>
            <h1>{t("Your Journey to the Quran","কুরআনের পথে আপনার") }<em>{t("Starts Here","যাত্রা শুরু হোক এখানেই")}</em></h1>
            <p>{t("Learn with qualified male and female Quran teachers through personalised one-to-one online classes. Welcoming learners of every age, wherever you are in the world.","অভিজ্ঞ পুরুষ ও মহিলা কুরআন শিক্ষকের সঙ্গে ব্যক্তিগত অনলাইন ক্লাসে শিখুন। শিশু থেকে প্রাপ্তবয়স্ক—সবার জন্য, বিশ্বের যেকোনো প্রান্ত থেকে।")}</p>
            <div className="hero-buttons"><a className="button gold" href="#trial">{t("Book Free Trial","ফ্রি ট্রায়াল বুক করুন")} ↗</a><a className="button outline" href="#courses">{t("Explore Courses","কোর্স দেখুন")}</a></div>
            <div className="trustline"><span>✦</span> One-to-one attention <i /> Flexible timings <i /> All ages welcome</div>
          </div>
          <div className="hero-art">
            <div className="art-halo" />
            <div className="arch"><div className="arch-inner"><div className="book">۞<div className="bookline" /><div className="bookline short" /></div><div className="art-caption">LEARN · RECITE · GROW</div></div></div>
            <div className="floating-note note-one">✧ Qualified teachers</div><div className="floating-note note-two">☾ Learn from anywhere</div>
          </div>
        </div>
        <div className="hero-bottom wrap"><span>EST. WITH PURPOSE</span><span>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span><span>LEARN THE QURAN · LIVE THE VALUES</span></div>
      </section>

      <section className="stats wrap"><div><b>1:1</b><span>Personalised classes</span></div><div><b>6</b><span>Learning programmes</span></div><div><b>5 days</b><span>Flexible weekly schedule</span></div><div><b>Worldwide</b><span>Learn from your home</span></div></section>

      <section className="section wrap" id="about"><div className="section-kicker">01 / {t("OUR APPROACH","আমাদের পদ্ধতি")}</div><div className="two-col"><div><h2>{t("Rooted in tradition. Designed for your journey.","ঐতিহ্যের আলোয়, আপনার শেখার উপযোগী করে।")}</h2></div><div><p className="lead">{t("At Adiyan Quran Institute, we make meaningful Quran learning accessible to families and individuals around the world.","Adiyan Quran Institute-এ আমরা বিশ্বের বিভিন্ন প্রান্তের পরিবার ও ব্যক্তিদের জন্য অর্থবহ কুরআন শিক্ষা সহজলভ্য করতে চাই।")}</p><p>{t("Our approach combines personal attention, supportive teachers and a flexible online experience—so every learner can progress with confidence at their own pace.","ব্যক্তিগত যত্ন, সহায়ক শিক্ষক এবং নমনীয় অনলাইন ব্যবস্থার সমন্বয়ে প্রত্যেক শিক্ষার্থী নিজের গতিতে আত্মবিশ্বাসের সঙ্গে এগিয়ে যেতে পারে।")}</p><a className="textlink" href="#trial">{t("Begin your learning journey","শেখার যাত্রা শুরু করুন")} ↗</a></div></div></section>

      <section className="courses-section" id="courses"><div className="wrap"><div className="section-kicker">02 / {t("WHAT YOU CAN LEARN","যা শিখতে পারবেন")}</div><div className="section-head"><h2>{t("A course for every stage.","প্রতিটি ধাপের জন্য উপযুক্ত কোর্স।")}</h2><p>{t("Choose a learning path that matches your goals, experience and pace.","আপনার লক্ষ্য ও অভিজ্ঞতা অনুযায়ী শেখার পথ বেছে নিন।")}</p></div><div className="course-grid">{courses.map(c => <article className="course-card" key={c.n}><div className="course-top"><span>{c.n}</span><span>✧</span></div><h3>{c.title}</h3><p>{c.desc}</p><small>{c.tag}</small></article>)}</div></div></section>

      <section className="section wrap" id="teachers"><div className="section-kicker">03 / {t("OUR TEACHERS","আমাদের শিক্ষক")}</div><div className="two-col"><div><h2>{t("Guidance that makes learning personal.","যত্নশীল শিক্ষকের সঙ্গে ব্যক্তিগত শেখা।")}</h2></div><div><p className="lead">{t("Learn with qualified male and female Quran teachers, matched to your preferences and learning needs.","আপনার পছন্দ ও শেখার প্রয়োজন অনুযায়ী যোগ্য পুরুষ ও মহিলা কুরআন শিক্ষকের সঙ্গে শিখুন।")}</p><p>{t("Teacher profiles will include qualifications, teaching experience, languages and recitation samples, helping families make an informed choice.","শিক্ষকদের প্রোফাইলে যোগ্যতা, অভিজ্ঞতা, ভাষা এবং তিলাওয়াতের নমুনা থাকবে।")}</p><a className="textlink" href={wa} target="_blank">{t("Ask about our teachers","শিক্ষকদের বিষয়ে জানুন")} ↗</a></div></div></section>

      <section className="pricing" id="pricing"><div className="wrap pricing-grid"><div><div className="section-kicker">04 / {t("SIMPLE MONTHLY LEARNING","সহজ মাসিক ব্যবস্থা")}</div><h2>{t("Consistent learning. Clear plans.","নিয়মিত শিক্ষা। সহজ পরিকল্পনা।")}</h2><p>{t("Our standard learning plan is designed around five 30-minute one-to-one classes each week. Contact us for course-specific fees and availability.","আমাদের সাধারণ পরিকল্পনায় সপ্তাহে পাঁচ দিন ৩০ মিনিটের ব্যক্তিগত ক্লাসের ব্যবস্থা রয়েছে। কোর্সভিত্তিক ফি ও সময় জানতে যোগাযোগ করুন।")}</p><a className="button gold" href={wa} target="_blank">{t("Get course fees","কোর্সের ফি জানুন")} ↗</a></div><div className="price-card"><span className="price-label">THE ADIYAN LEARNING PLAN</span><div className="price-number">1:1 <small>LIVE CLASSES</small></div><ul><li>✓ Five days per week</li><li>✓ 30 minutes per class</li><li>✓ Personal learning progress</li><li>✓ Flexible scheduling</li><li>✓ Free assessment & trial</li></ul><small className="price-foot">Monthly subscription · Fees confirmed before enrolment</small></div></div></section>

      <section className="trial-section" id="trial"><div className="wrap trial-inner"><div><div className="section-kicker">05 / YOUR FIRST STEP</div><h2>{t("Start with a free assessment.","ফ্রি অ্যাসেসমেন্ট দিয়ে শুরু করুন।")}</h2><p>{t("Tell us about your learning goals. We’ll help recommend a suitable course and arrange your free 30-minute trial class.","আপনার শেখার লক্ষ্য জানান। আমরা উপযুক্ত কোর্স পরামর্শ দেব এবং ৩০ মিনিটের ফ্রি ট্রায়াল ক্লাসের ব্যবস্থা করব।")}</p></div><div className="trial-actions"><a className="button dark" href={wa} target="_blank">Book on WhatsApp ↗</a><a className="textlink light" href={wa} target="_blank">Chat with our team ↗</a></div></div></section>

      <footer><div className="wrap footer-main"><a className="brand footer-brand" href="#"><span className="brandmark">۞</span><span><b>ADIYAN</b><small>QURAN INSTITUTE</small></span></a><p>{t("A personal path to Quran learning for every age, everywhere.","সব বয়সের শিক্ষার্থীর জন্য, বিশ্বের যেকোনো প্রান্তে কুরআন শিক্ষার ব্যক্তিগত পথ।")}</p><div className="footer-links"><a href="#about">About</a><a href="#courses">Courses</a><a href="#teachers">Teachers</a><a href={wa} target="_blank">WhatsApp</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Adiyan Quran Institute</span><span>بِسْمِ اللَّهِ</span><span>Made for meaningful learning</span></div></footer>
    </main>
  );
}
