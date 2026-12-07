
"use client";

import { useState } from "react";

const courses = [
  ["01", "Quran Reading & Qaida", "Start with Arabic letters, correct pronunciation and confident reading.", "FOUNDATION"],
  ["02", "Quran with Tajweed", "Understand Tajweed rules and bring care and clarity to every recitation.", "RECITATION"],
  ["03", "Hifzul Quran", "A guided memorisation plan with regular revision and personal teacher support.", "MEMORISATION"],
  ["04", "Recitation Improvement", "Build fluency, articulation and confidence through focused practice.", "DEVELOPMENT"],
  ["05", "Islamic Studies for Kids", "Give young learners a warm introduction to Islamic knowledge and manners.", "FOR CHILDREN"],
  ["06", "Daily Duas & Salah", "Learn essential duas, prayer and everyday Islamic practices.", "EVERYDAY LIFE"],
];

export default function Home() {
  const [bn, setBn] = useState(false);
  const t = (en: string, bd: string) => bn ? bd : en;
  const wa = "https://wa.me/8801608634394";

  return (
    <main>
      <div className="announcement">
        <span>✦ PERSONAL ONLINE QURAN LEARNING</span>
        <span>For learners worldwide <b>·</b> One-to-one classes</span>
      </div>

      <header className="site-nav">
        <a className="identity" href="#">
          <span className="identity-seal">۞</span>
          <span className="identity-type">
            <b>ADIYAN</b>
            <small>QURAN INSTITUTE</small>
          </span>
        </a>

        <nav className="desktop-nav">
          <a href="#about">{t("Our Story","আমাদের পরিচয়")}</a>
          <a href="#founder">{t("Founder","প্রতিষ্ঠাতা")}</a>
          <a href="#courses">{t("Courses","কোর্স")}</a>
          <a href="#teachers">{t("Teachers","শিক্ষক")}</a>
          <a href="#pricing">{t("Pricing","ফি")}</a>
        </nav>

        <div className="nav-tools">
          <button className="language-switch" onClick={() => setBn(!bn)}>
            {bn ? "EN" : "বাংলা"}
          </button>
          <a className="nav-contact" href={wa} target="_blank" rel="noreferrer">
            WhatsApp <span>↗</span>
          </a>
        </div>
      </header>

      <section className="hero-v3">
        <div className="hero-ornament ornament-a">۞</div>
        <div className="hero-ornament ornament-b">۞</div>

        <div className="hero-inner">
          <div className="hero-content">
            <div className="overline"><i /> A PERSONAL PATH TO THE QURAN</div>

            <h1>
              {t("Your Journey to the Quran","কুরআনের পথে আপনার")}
              <span>{t("Starts Here.","যাত্রা শুরু হোক এখানেই।")}</span>
            </h1>

            <p className="hero-description">
              {t(
                "Meaningful Quran learning, guided by qualified male and female teachers. Personal one-to-one online classes for children, teens and adults—wherever you call home.",
                "যোগ্য পুরুষ ও মহিলা শিক্ষকের তত্ত্বাবধানে অর্থবহ কুরআন শিক্ষা। শিশু, কিশোর ও প্রাপ্তবয়স্ক সবার জন্য ব্যক্তিগত অনলাইন ক্লাস—বিশ্বের যেকোনো প্রান্ত থেকে।"
              )}
            </p>

            <div className="hero-actions">
              <a className="btn-primary" href="#trial">
                {t("Book a Free Trial","ফ্রি ট্রায়াল বুক করুন")} <span>↗</span>
              </a>
              <a className="btn-secondary" href="#courses">
                {t("Explore Courses","কোর্স দেখুন")}
              </a>
            </div>

            <div className="hero-assurance">
              <span>✦</span> Qualified teachers <b /> Flexible schedules <b /> All ages welcome
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-arch">
              <div className="arch-star">۞</div>
              <div className="arch-arabic">بِسْمِ اللَّهِ</div>
              <div className="arch-rule" />
              <div className="arch-book">ٱلْقُرْآن</div>
              <div className="arch-caption">READ · REFLECT · GROW</div>
            </div>

            <div className="visual-label label-top">
              <span>✧</span> PERSONAL GUIDANCE
            </div>
            <div className="visual-label label-bottom">
              <span>☾</span> LEARN FROM ANYWHERE
            </div>
          </div>
        </div>

        <div className="hero-footer">
          <span>LEARN WITH PURPOSE</span>
          <span className="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
          <span>YOUR QURAN JOURNEY BEGINS</span>
        </div>
      </section>

      <section className="proof-strip">
        <div><strong>1:1</strong><span>Personal attention</span></div>
        <div><strong>06</strong><span>Learning programmes</span></div>
        <div><strong>5 days</strong><span>Weekly class rhythm</span></div>
        <div><strong>Global</strong><span>Learn from home</span></div>
      </section>

      <section className="intro-section section-shell" id="about">
        <div className="section-index">01 <span>/</span> OUR APPROACH</div>

        <div className="intro-grid">
          <div>
            <p className="eyebrow-gold">KNOWLEDGE WITH CARE</p>
            <h2>{t("Rooted in tradition. Made for your journey.","ঐতিহ্যের আলোয়, আপনার শেখার যাত্রায়।")}</h2>
          </div>

          <div className="intro-copy">
            <p className="intro-lead">
              {t("Every learner deserves patient guidance and a path that fits their life.","প্রত্যেক শিক্ষার্থীর প্রয়োজন ধৈর্যশীল দিকনির্দেশনা এবং নিজের জীবনের সঙ্গে মানানসই শেখার পথ।")}
            </p>
            <p>
              {t(
                "At Adiyan Quran Institute, we bring personal Quran education to learners and families around the world through supportive teachers, one-to-one lessons and flexible online learning.",
                "Adiyan Quran Institute-এ আমরা যত্নশীল শিক্ষক, ব্যক্তিগত ক্লাস এবং নমনীয় অনলাইন ব্যবস্থার মাধ্যমে বিশ্বের বিভিন্ন প্রান্তের শিক্ষার্থী ও পরিবারের কাছে কুরআন শিক্ষা পৌঁছে দিতে চাই।"
              )}
            </p>
            <a className="under-link" href="#trial">
              START YOUR JOURNEY <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="founder-section section-shell" id="founder">
        <div className="section-index">02 <span>/</span> OUR FOUNDER</div>

        <div className="founder-grid">
          <div className="founder-photo-wrap">
            <div className="founder-photo-frame">
              <img
                src="/founder.png"
                alt="Hafiz Md Shihab Uddin Joy, Founder and Director"
                className="founder-photo"
              />
            </div>
            <div className="founder-photo-stamp">
              FOUNDER<br />& DIRECTOR
            </div>
          </div>

          <div className="founder-content">
            <p className="eyebrow-gold">A MESSAGE FROM OUR FOUNDER</p>

            <h2>
              {t("A vision built around the Quran.","কুরআনকে ঘিরেই আমাদের স্বপ্ন।")}
            </h2>

            <h3>Hafiz Md Shihab Uddin Joy</h3>
            <span className="founder-role">Founder & Director</span>

            <p>
              {t(
                "As a Hafiz of the Holy Quran and an experienced Hifz teacher, I believe every learner deserves patient guidance, quality Quran education and a supportive learning environment.",
                "পবিত্র কুরআনের একজন হাফেজ ও অভিজ্ঞ হিফজ শিক্ষক হিসেবে আমি বিশ্বাস করি, প্রত্যেক শিক্ষার্থীর জন্য প্রয়োজন ধৈর্যশীল দিকনির্দেশনা, মানসম্মত কুরআন শিক্ষা এবং সহায়ক শিক্ষার পরিবেশ।"
              )}
            </p>

            <p>
              {t(
                "My vision is to make authentic and personal Quran learning accessible to students and families around the world.",
                "বিশ্বের বিভিন্ন প্রান্তের শিক্ষার্থী ও পরিবারের কাছে বিশুদ্ধ ও ব্যক্তিগত কুরআন শিক্ষা পৌঁছে দেওয়াই আমার লক্ষ্য।"
              )}
            </p>

            <div className="founder-signature">
              <span>Hafiz Md Shihab Uddin Joy</span>
              <small>FOUNDER · ADIYAN QURAN INSTITUTE</small>
            </div>
          </div>
        </div>
      </section>

      <section className="programme-section" id="courses">
        <div className="section-shell">
          <div className="section-index">03 <span>/</span> LEARNING PATHWAYS</div>

          <div className="programme-heading">
            <div>
              <p className="eyebrow-gold">FIND YOUR STARTING POINT</p>
              <h2>{t("A course for every stage.","প্রতিটি ধাপের জন্য উপযুক্ত কোর্স।")}</h2>
            </div>
            <p>
              {t(
                "Whether you are beginning with the basics or refining your recitation, there is a learning path for you.",
                "আপনি একেবারে শুরু করুন কিংবা তিলাওয়াত আরও সুন্দর করতে চান—আপনার জন্য রয়েছে উপযুক্ত শেখার পথ।"
              )}
            </p>
          </div>

          <div className="programme-grid">
            {courses.map(([number, title, description, label]) => (
              <article className="programme-card" key={number}>
                <div className="programme-meta">
                  <span>{number}</span>
                  <span className="card-symbol">✳</span>
                </div>

                <div className="programme-content">
                  <small>{label}</small>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>

                <a href={wa} target="_blank" rel="noreferrer" aria-label={`Ask about ${title}`}>
                  ASK ABOUT THIS COURSE <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="teacher-section section-shell" id="teachers">
        <div className="section-index">04 <span>/</span> YOUR TEACHERS</div>

        <div className="teacher-grid">
          <div className="teacher-art">
            <div className="teacher-frame">
              <div className="teacher-placeholder">
                <span>۞</span>
                <small>MEET OUR TEACHERS</small>
              </div>
            </div>
            <div className="teacher-stamp">LEARN<br/>TOGETHER</div>
          </div>

          <div className="teacher-copy">
            <p className="eyebrow-gold">GUIDANCE THAT MATTERS</p>
            <h2>
              {t("Learn with teachers who care about your progress.","যারা আপনার অগ্রগতিকে গুরুত্ব দেন, তাঁদের কাছ থেকে শিখুন।")}
            </h2>
            <p>
              {t(
                "Choose from qualified male and female Quran teachers. Teacher profiles will help you explore their qualifications, experience, languages and recitation samples.",
                "যোগ্য পুরুষ ও মহিলা কুরআন শিক্ষকদের মধ্য থেকে বেছে নিন। শিক্ষকদের প্রোফাইলে থাকবে যোগ্যতা, অভিজ্ঞতা, ভাষা ও তিলাওয়াতের নমুনা।"
              )}
            </p>
            <a className="under-link" href={wa} target="_blank" rel="noreferrer">
              ASK ABOUT OUR TEACHERS <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="pricing-section" id="pricing">
        <div className="section-shell pricing-grid">
          <div className="pricing-copy">
            <div className="section-index">05 <span>/</span> A CLEAR PLAN</div>
            <p className="eyebrow-gold">CONSISTENT LEARNING</p>
            <h2>
              {t("A steady rhythm for meaningful progress.","অর্থবহ অগ্রগতির জন্য নিয়মিত শেখা।")}
            </h2>
            <p>
              {t(
                "Our standard learning rhythm includes five individual 30-minute classes each week. Contact us for course-specific monthly fees and available schedules.",
                "আমাদের সাধারণ ব্যবস্থায় সপ্তাহে পাঁচ দিন ৩০ মিনিটের ব্যক্তিগত ক্লাস রয়েছে। কোর্সভিত্তিক মাসিক ফি ও সময় জানতে যোগাযোগ করুন।"
              )}
            </p>
            <a className="btn-primary" href={wa} target="_blank" rel="noreferrer">
              {t("Ask for course fees","কোর্সের ফি জানুন")} ↗
            </a>
          </div>

          <div className="plan-card">
            <div className="plan-top">
              <span>THE ADIYAN PLAN</span><span>✧</span>
            </div>
            <div className="plan-title">
              One-to-one
              <span>ONLINE LEARNING</span>
            </div>
            <div className="plan-divider" />
            <ul>
              <li><b>✓</b> Five classes each week</li>
              <li><b>✓</b> 30 minutes per class</li>
              <li><b>✓</b> Personal learning progress</li>
              <li><b>✓</b> Flexible scheduling</li>
              <li><b>✓</b> Free assessment and trial</li>
            </ul>
            <div className="plan-note">
              MONTHLY SUBSCRIPTION · FEES CONFIRMED BEFORE ENROLMENT
            </div>
          </div>
        </div>
      </section>

      <section className="trial-section" id="trial">
        <div className="trial-pattern">۞</div>
        <div className="section-shell trial-grid">
          <div>
            <p className="eyebrow-dark">YOUR FIRST STEP</p>
            <h2>{t("Begin with a free assessment.","ফ্রি অ্যাসেসমেন্ট দিয়ে শুরু করুন।")}</h2>
            <p>
              {t(
                "Share your learning goals with us. We will recommend a suitable course and arrange your free 30-minute trial class.",
                "আপনার শেখার লক্ষ্য আমাদের জানান। আমরা উপযুক্ত কোর্সের পরামর্শ দেব এবং ৩০ মিনিটের ফ্রি ট্রায়াল ক্লাসের ব্যবস্থা করব।"
              )}
            </p>
          </div>

          <div className="trial-cta">
            <a className="btn-dark" href={wa} target="_blank" rel="noreferrer">
              BOOK YOUR FREE TRIAL <span>↗</span>
            </a>
            <span>
              Prefer to talk first? <a href={wa} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
            </span>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-upper">
          <a className="identity footer-identity" href="#">
            <span className="identity-seal">۞</span>
            <span className="identity-type">
              <b>ADIYAN</b>
              <small>QURAN INSTITUTE</small>
            </span>
          </a>

          <p>A personal path to Quran learning for every age, everywhere.</p>

          <div className="footer-nav">
            <a href="#about">Our Story</a>
            <a href="#founder">Founder</a>
            <a href="#courses">Courses</a>
            <a href="#teachers">Teachers</a>
            <a href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>

        <div className="section-shell footer-lower">
          <span>© {new Date().getFullYear()} ADIYAN QURAN INSTITUTE</span>
          <span>بِسْمِ اللَّهِ</span>
          <span>LEARN · RECITE · GROW</span>
        </div>
      </footer>
    </main>
  );
}
