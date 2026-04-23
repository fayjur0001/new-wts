import React from 'react';
import styles from './ExperienceList.module.css';

const experiences = [
  { role: 'Client Managements - TYInteractive', period: 'Nov, 2022 - Present' },
  { role: 'Web Designer & Developer - TYInteractive', period: 'Nov, 2016 - Present' },
  { role: 'Web Designer & Developer - Fiverr', period: 'Nov, 2016 - Present' },
  { role: 'Freelance Web Designer - Waltzer VM', period: 'Nov, 2019 - Present' },
  { role: 'Web Designer - Freelancer', period: 'Mar, 2015 - 2017' },
  { role: 'Web Designer - Upwork', period: 'Mar, 2015 - 2016' },
  { role: 'Web Designer - WaeBoss', period: 'Nov, 2023 - Mar, 2024' },
  { role: 'Web Designer & Developer - DEFRANCORP', period: 'Feb, 2016 - Oct 2022' },
  { role: 'Web Designer - Tuor and Associates Private Limited', period: 'Nov, 2015 - Oct 2018' },
];

const ExperienceList = () => {
  return (
    <div className={styles.wrapper}>
      <h4 className={styles.heading}>Experiences</h4>
      <ul className={styles.list}>
        {experiences.map((exp, i) => (
          <li key={i} className={styles.item}>
            <span className={styles.role}>{exp.role}</span>
            <span className={styles.period}>{exp.period}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceList;