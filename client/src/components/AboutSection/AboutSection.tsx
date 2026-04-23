import styles from './AboutSection.module.css';

export default function AboutSection() {
  const experiences = [
    { title: 'Client Managements – TVInteractive', period: 'Nov 2021 – Present' },
    { title: 'Web Designer & Developer – TVInteractive', period: 'Nov 2016 – Present' },
    { title: 'Web Designer & Developer – Fiverr', period: 'Nov 2016 – Present' },
    { title: 'Freelance Web Developer – Welizer VM', period: 'Nov 2020 – Present' },
    { title: 'Web Designer – Freelancer', period: 'Mar 2015 – 2017' },
    { title: 'Web Designer – Upwork', period: 'Mar 2015 – 2016' },
    { title: 'Web Designer – MadBros', period: 'Mar 2015 – 2024' },
    { title: 'Web Designer & Developer – DCFRANCORP', period: 'Feb 2016 – Oct 2022' },
    { title: 'Web Designer – Tsar and Associates Private Limited', period: 'Nov 2015 – Oct 2018' },
  ];

  const certifications = [
    { title: 'Certified PHP Developer – LICT', period: 'May 2014 – Feb 2017' },
    { title: 'Web Development Courses – Udemy', period: 'Jan 2014 – Jan 2016' },
    { title: 'Web Development Courses – Lynda', period: 'Jan 2014 – July 2016' },
    { title: 'Web Design & Development Courses – YouTube', period: 'Since 2011' },
  ];

  const skills = [
    'Server configuration, maintenance and managements',
    'Domains, SSL configuration and maintenance',
    'Digital marketing, SEO',
    'Client management and affiliate marketing',
    'Experienced in Microsoft word, Powerpoint and Excel, TechSmith Camtasia and Almost all text editors',
    'Developing and providing maintenance support for WordPress sites',
    'Migrating websites from other platforms to WordPress',
    'Integrating and setting up plugins like WPML, WooCommerce, Membership, etc.',
    'Optimizing page speed of WordPress sites',
    'Working under tight deadlines',
    'Handling multiple projects at the same time',
    'Producing high-quality work with a strong focus on detail',
  ];

  return (
    <section className={styles.aboutSection}>
      <div className={styles.wrapper}>

        {/* ── SIDEBAR ── */}
        <aside className={styles.sidebar}>

          {/* Photo — square, no border-radius */}
          <div className={styles.photoBox}>
            <div className={styles.photoPlaceholder}>
              <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.photoSvg}>
                <circle cx="40" cy="28" r="16" stroke="#b0b0b0" strokeWidth="2" />
                <path d="M8 74c0-17.673 14.327-32 32-32s32 14.327 32 32" stroke="#b0b0b0" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <p className={styles.photoCaption}>Tareque Yousuf</p>
          </div>

          {/* Name & Role */}
          <h2 className={styles.sidebarName}>MD TAREQUE YOUSUF</h2>
          <p className={styles.sidebarRole}>Professional Web Designer &amp; Developer</p>

          <hr className={styles.hr} />

          {/* Experiences */}
          <div className={styles.sideBlock}>
            <h3 className={styles.sideBlockTitle}>Experiences</h3>
            {experiences.map((e, i) => (
              <div key={i} className={styles.sideEntry}>
                <span className={styles.sideEntryTitle}>{e.title}</span>
                <span className={styles.sideEntryPeriod}>{e.period}</span>
              </div>
            ))}
          </div>

          <hr className={styles.hr} />

          {/* Certifications */}
          <div className={styles.sideBlock}>
            <h3 className={styles.sideBlockTitle}>Certifications</h3>
            {certifications.map((c, i) => (
              <div key={i} className={styles.sideEntry}>
                <span className={styles.sideEntryTitle}>{c.title}</span>
                <span className={styles.sideEntryPeriod}>{c.period}</span>
              </div>
            ))}
          </div>

          <hr className={styles.hr} />

          {/* Contact */}
          <div className={styles.sideBlock}>
            <h3 className={styles.sideBlockTitle}>Contact</h3>
            <p className={styles.contactLine}>
              <strong>WhatsApp: </strong>
              <a href="https://tvinteractive.com" className={styles.contactLink} target="_blank" rel="noopener noreferrer">
                Tareque Yousuf
              </a>
            </p>
            <p className={styles.contactLine}>
              <strong>Email: </strong>
              <a href="mailto:projects@tvinteractive.com" className={styles.contactLink}>
                projects@tvinteractive.com
              </a>
            </p>
          </div>

          <hr className={styles.hr} />

          {/* Resume */}
          <div className={styles.sideBlock}>
            <h3 className={styles.sideBlockTitle}>My Resume</h3>
            <a href="#" className={styles.resumeBtn}>DOWNLOAD RESUME</a>
          </div>

        </aside>

        {/* ── MAIN ── */}
        <main className={styles.main}>
          <h1 className={styles.mainName}>MD TAREQUE YOUSUF</h1>

          <p className={styles.tagline}>
            I have been working on the freelancing platforms since 2014, completed over{' '}
            <strong>400+ projects</strong>, and worked with hundreds of clients worldwide.
          </p>

          <div className={styles.bioContent}>
            <p>Hi there,</p>

            <p>
              I&apos;m a LICT-Certified Web Developer (Leveraging ICT for Employment and Growth of the IT-ITES
              Industry is a project of the Bangladesh Computer Council (BCC) under the Ministry of Posts,
              Telecommunication and Information Technology). I&apos;ve also studied Computer Science and
              Engineering.
            </p>

            <p>
              The rest of the skills I&apos;ve learned is by watching <strong>Lynda</strong> and{' '}
              <strong>Udemy</strong> professional courses. I&apos;m grateful to some <strong>YouTube</strong>{' '}
              channels. I&apos;ve worked on freelancing platforms like <strong>Upwork</strong> and{' '}
              <strong>Freelancer</strong>, and currently working on <strong>Fiverr</strong>.
            </p>

            <p>
              I&apos;ve been working on Fiverr since <strong>2016</strong> and am a level{' '}
              <strong>2 seller</strong>. I completed over <strong>195 projects</strong> and counting with all{' '}
              <strong>5-star reviews</strong>. I&apos;ve also designed and developed about{' '}
              <strong>500+ websites</strong> for clients outside freelancing platforms.
            </p>

            <p>
              I work on different websites like{' '}
              <strong>
                eCommerce, real estate, fitness, gym, blog, business, educational, food, restaurant, bar, drop
                shipping, medical, amazon affiliate, modern portfolio, photographer portfolio, tattoo parlor,
                plumbing
              </strong>
              , and others. And I can easily cover almost any field professionally and bring out the best
              possible output.
            </p>

            <p>
              I always value my client&apos;s business and take projects seriously. My clients find me{' '}
              <strong>easy to work</strong> with, <strong>communicate</strong> and be{' '}
              <strong>helpful</strong>. I have a <strong>reputation</strong> among my clients for providing{' '}
              <strong>100% completed</strong> work, and <strong>satisfaction</strong>, providing in-depth
              tutorials on how to grow their business with free consultations.
            </p>

            <p>
              I&apos;ve worked with the brands like Sonic Belief, Beatclouds, Engeunity, Ways to Market,
              Wilton Tyre, Medallion and Myrak and Partners, and many more.
            </p>

            <p>
              On top of all that, I&apos;ve comprehensive and working knowledge of web-based programming
              languages like HTML, CSS, jQuery, JavaScript, Php, MySQL &amp; CMS-based website design and
              development. Always keeping up to date with current and emerging web technologies through relevant
              blogs, Publications, and events.
            </p>

            <p>
              I&apos;m <strong>highly experienced</strong> in customizing WordPress-based themes, plugins, and
              add-ons. I can work with any page builder application like WPBakery Page Builder, Elementor and
              others. Fluent working in GoDaddy, Bluehost, NameCheap, etc based web application dashboard. My
              expertise also includes working in cPanel, Google, Bing search console, and related fields. Not
              to mention, I have a pretty good understanding and knowledge of Digital marketing, SEO, and
              affiliate marketing.
            </p>

            <p className={styles.skillsLabel}>Few more points that I&apos;m best at:</p>
            <ul className={styles.skillsList}>
              {skills.map((s, i) => (
                <li key={i} className={styles.skillsItem}>
                  <span className={styles.checkMark}>✓</span>
                  {s}
                </li>
              ))}
            </ul>

            <p>
              I am a pretty good graphic designer and have a working knowledge of adobe-based applications like
              Adobe Photoshop, Adobe Illustrator, etc. Experienced in Designing web-based Logos, Icons,
              Banners, and website-related graphics.
            </p>

            <p>
              I&apos;m a fan of Linux-based operating systems since I started using computers. I&apos;ve used
              over 25 Linux Distros and still do whenever I get some free time. I even have a YouTube channel
              that I&apos;m working on for quite a while now. I try to make tutorials on Linux OS and share
              the features with my audience.
            </p>

            <p>
              I&apos;ve been doing affiliate since 2013. Started with Amazon Affiliate marketing, then
              expanded to more. I have 2 websites with different affiliate programs on number rentals and
              apps/hosting and running successfully. I often guide my clients who want to do affiliate or
              looking to start.
            </p>

            <p>
              I have been doing YouTube video tutorials for the audience who wants to learn website design and
              development. The channel is based in Bangladesh for now. I&apos;m planning to expand
              internationally in the next couple of years.
            </p>

            <p>
              I&apos;m always learning something new that can help me add better value to my clients and grow
              my career as a result. I sincerely thank you for taking the time to check out my website. I
              really hope we&apos;ll get in touch shortly and get to work on many projects.
            </p>
          </div>
        </main>

      </div>
    </section>
  );
}