import React from 'react';
import styles from './AboutContent.module.css';

const bestAtItems = [
  'Server configuration, maintenance and managements',
  'Domain, SSL configuration and maintenance',
  'Digital marketing, SEO',
  'Client management and affiliate marketing',
  'Experienced in Microsoft word, PowerPoint, Excel, TechSmith Camtasia and Almost all text editors',
  'Developing and providing maintenance support for WordPress sites',
  'Migrating websites from other platforms to WordPress',
  'Integrating and setting up plugins like WPML, WooCommerce, Membership, etc.',
  'Optimizing page speed of WordPress sites',
  'Working under tight deadlines',
  'Handling multiple projects at the same time',
  'Producing high-quality work with a strong focus on detail',
];

const AboutContent = () => {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.name}>MD TAREQUE YOUSUF</h1>

      <p className={styles.tagline}>
        <em>
          I have been working on the freelancing platforms since 2014, completed
          over 400+ projects, and worked with hundreds of clients worldwide.
        </em>
      </p>

      <div className={styles.bio}>
        <p>Hi there,</p>

        <p>
          I'm a LICT-Certified Web Developer (<em>Leveraging ICT for Employment and Growth of
          the IT-ITES Industry is a project of the Bangladesh Computer Council (BCC) under the
          Ministry of Posts, Telecommunication and Information Technology</em>). I've also studied
          Computer Science and Engineering.
        </p>

        <p>
          The rest of the skills I've learned is by watching <strong>Lynda</strong> and{' '}
          <strong>Udemy</strong> professional courses. I'm also grateful to some{' '}
          <strong>YouTube</strong> channels. I've worked on freelancing platforms like{' '}
          <strong>Upwork</strong> and <strong>Freelancer</strong>, and currently working on{' '}
          <strong>Fiverr</strong>.
        </p>

        <p>
          I've been working on Fiverr since <strong>2016</strong> and am a level{' '}
          <strong>2 seller</strong>. I completed over <strong>159 projects</strong> and counting
          with all <strong>5-star reviews</strong>. I've also designed and developed about{' '}
          <strong>500+ websites</strong> for clients outside freelancing platforms.
        </p>

        <p>
          I work on different websites like{' '}
          <strong>
            eCommerce, real estate, fitness, gym, blog, business, educational, food, restaurant,
            bar, drop shipping, medical, amazon affiliate, musician portfolio, photographer
            portfolio, tattoo parlor, plumbing
          </strong>
          , and others. And I can easily cover almost any field professionally and bring out the
          best possible output.
        </p>

        <p>
          I always value my client's business and take projects seriously. My clients find me{' '}
          <strong>easy to work with</strong>, <strong>communicate</strong> and be{' '}
          <strong>helpful</strong>. I have a <strong>reputation</strong> among my clients for
          providing <strong>100% completed work</strong>, and <strong>satisfaction</strong>,
          providing in-depth <strong>tutorials</strong> on how to grow their business with free
          consultations.
        </p>

        <p>
          I've worked with the brands like Sonic Relief, Beatstouds, Engreenuity, Ways to Market,
          Wiltzer Wings, Bellezini and Myczak and Partners, and many more.
        </p>

        <p>
          On top of all that, I've Comprehensive and working knowledge of web-based programming
          languages like HTML, CSS, jQuery, JavaScript, Php, MySQL & CMS-based website design and
          development. Always keeping up to date with current and emerging web technologies through
          relevant blogs, Publications, and events.
        </p>

        <p>
          I'm <strong>highly experienced</strong> in customizing WordPress-based themes, plugins,
          and add-ons. I can work with any page builder application like WPBakery Page Builder,
          Elementor and others. Fluent working in GoDaddy, Bluehost, NameCheap, etc. based web
          application dashboard. My experience also includes working in cPanel, Google, Bing search
          console, and related fields. Not to mention, I have a pretty good understanding and
          knowledge of Digital marketing, SEO, and affiliate marketing.
        </p>

        <p>Few more points that <strong>I'm best at</strong>:</p>

        <ul className={styles.bestAtList}>
          {bestAtItems.map((item, i) => (
            <li key={i} className={styles.bestAtItem}>
              {item}
            </li>
          ))}
        </ul>

        <p>
          I am a pretty good graphic designer and have a working knowledge of adobe based
          applications like adobe photoshop, adobe illustrator, etc. Experienced in Designing web
          based Logos, Icons, Banners, and website-related graphics.
        </p>

        <p>
          I'm a fan of Linux-based operating systems since I started using computers. I've used over
          23 Linux Distros and still do whenever I get some free time. I even have a YouTube channel
          that I'm working on for quite a while now. I try to make tutorials on Linux OS and share
          the features with my audience.
        </p>

        <p>
          I've been doing affiliate since 2015. Started with Amazon Affiliate marketing, then
          expanded to more. I have 2 websites with different affiliate programs in number rentals
          and server/hosting and running successfully. I often guide my clients who want to do
          affiliate or looking to start.
        </p>

        <p>
          I have been doing YouTube video tutorials for the audience who wants to learn website
          design and development. The channel is based in Bangladesh for now. I'm planning to
          expand internationally in the next couple of years.
        </p>

        <p>
          I'm always learning something new that can help me add better value to my clients and grow
          my career as a result. I sincerely thank you for taking the time to check out my website.
          I really hope we'll get in touch shortly and get to work on many projects.
        </p>
      </div>
    </div>
  );
};

export default AboutContent;