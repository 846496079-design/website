import React from 'react';
import styles from './index.module.scss';
import dataInsightImage from '../../images/数据即洞察.png';

const DataInsight = ({ onBack, exiting }) => {
  const pageClass = exiting
    ? `${styles.frame2} ${styles.frame2Exit}`
    : `${styles.frame2} ${styles.frame2Enter}`;

  return (
    <div className={pageClass}>
      <div className={styles.backButton} onClick={onBack}>
        ← 返回主页
      </div>
      <div className={styles.frame1}>
        <img 
          src={dataInsightImage}
          className={styles.frame} 
          alt="数据即洞察" 
        />
        <p className={styles.text}>
          数据不是目的，洞察才是价值所在。从数字中发现真相，指导行动。
        </p>
      </div>
    </div>
  );
};

export default DataInsight;
