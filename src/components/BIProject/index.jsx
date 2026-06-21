import React from 'react';
import styles from './index.module.scss';
import icon0nygsr7 from '../../images/mp1nheeo-0nygsr7.svg';
import iconnv4u5wu from '../../images/mp1nheeo-nv4u5wu.svg';
import iconmj200ct from '../../images/mp1nheeo-mj200ct.svg';
import iconi6h9k9t from '../../images/mp1nheeo-i6h9k9t.svg';
import icon0gulu12 from '../../images/mp1nheeo-0gulu12.svg';
import iconxa1viis from '../../images/mp1nheeo-xa1viis.svg';

const BIProject = ({ onOpenBiModal, onOpenDataInsight }) => {
  return (
    <div className={styles.biProject}>
      <div className={styles.projectHeader}>
        <h2 className={styles.projectTitle}>Smart Data Querying | 智能问数Demo</h2>
        <p className={styles.projectDesc}>
          基于自然语言的智能数据分析方案，让数据查询更简单、更高效。
        </p>
      </div>
      
      {/* 第一部分：设计思路 */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Design Thinking | 设计思路</h3>
        <div className={styles.cardsContainer}>
          {/* 卡片1：逻辑起点 */}
          <div className={styles.card} onClick={onOpenDataInsight}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <img src={icon0nygsr7} className={styles.icon} alt="逻辑起点" />
              </div>
              <p className={styles.cardTitle}>逻辑起点</p>
            </div>
            <p className={styles.cardSubtitle}>
              <span className={styles.label}>核心思想：</span>
              <span className={styles.highlight}>"数据即洞察"</span>
            </p>
            <div className={styles.cardContent}>
              <p className={styles.cardText}>
                <span className={styles.bold}>Q：</span>
                <span>业务人员如何不依赖 SQL，也能快速获得可信数据答案？</span>
              </p>
              <p className={styles.cardText}>
                <span className={styles.bold}>A：</span>
                <span>多维表格？权限管理？可视化图表？</span>
              </p>
              <p className={styles.cardText}>
                <span className={styles.bold}>B：</span>
                <span>智能问数助手！</span>
              </p>
              <p className={styles.cardText}>
                基于自然语言理解、指标口径管理和数据查询能力，让用户用提问的方式完成数据探索与分析。
              </p>
            </div>
            <div className={styles.cardBadge}>01</div>
          </div>

          <img src={iconi6h9k9t} className={styles.arrow} alt="箭头" />

          {/* 卡片2：提示词 */}
          <div className={styles.card} onClick={onOpenBiModal}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <img src={iconnv4u5wu} className={styles.icon} alt="提示词" />
              </div>
              <p className={styles.cardTitle}>提示词</p>
            </div>
            <div className={styles.cardContentCenter}>
              <div className={styles.listItem}>
                <img src={iconmj200ct} className={styles.checkIcon} alt="勾选" />
                <span>以业务问题识别和数据语义理解为核心</span>
              </div>
              <div className={styles.listItem}>
                <img src={iconmj200ct} className={styles.checkIcon} alt="勾选" />
                <span>将自然语言转化为可执行的数据查询</span>
              </div>
              <div className={styles.listItem}>
                <img src={iconmj200ct} className={styles.checkIcon} alt="勾选" />
                <span>自动匹配指标、维度、时间范围与筛选条件</span>
              </div>
              <div className={styles.listItem}>
                <img src={iconmj200ct} className={styles.checkIcon} alt="勾选" />
                <span>输出结构化答案、图表建议与分析结论</span>
              </div>
            </div>
            <div className={styles.cardBadge}>02</div>
          </div>

          <img src={iconi6h9k9t} className={styles.arrow} alt="箭头" />

          {/* 卡片3：PRD */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <img src={icon0gulu12} className={styles.icon} alt="PRD" />
              </div>
              <p className={styles.cardTitle}>控制开发的PRD</p>
            </div>
            <div className={styles.cardBottomCenter}>
              <p className={styles.cardSubtitleCenter}>人工审核，细节把控</p>
              <div 
                className={styles.downloadBtn}
                onClick={() => window.open('https://github.com/846496079-design/ChargeBI/releases/download/prd-doc/ChargeBI-PRD.md', '_blank')}
              >
                <span className={styles.downloadText}>DOWNLOAD</span>
                <img src={iconxa1viis} className={styles.downloadIcon} alt="下载" />
              </div>
            </div>
            <div className={styles.cardBadge}>03</div>
          </div>
        </div>
      </div>

      {/* 第二部分：演示视频（待添加） */}
      <div className={styles.section} style={{ display: 'none' }}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Demo Video | 实操演示</h3>
        </div>
        <div className={styles.placeholderContainer}>
          <div className={styles.placeholderIcon}></div>
          <p className={styles.placeholderText}>演示视频待添加</p>
          <p className={styles.placeholderSubtext}>请在此处添加智能问数Demo的演示视频</p>
        </div>
      </div>

      {/* 第三部分：Demo实操 */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Interactive Demo | 实操体验</h3>
        </div>
        <iframe
          className={styles.demoIframe}
          src="https://chargebi.aiplayerzero.cn/"
          title="智能问数Demo"
          frameBorder="0"
          allow="clipboard-read; clipboard-write"
        />
      </div>
    </div>
  );
};

export default BIProject;
