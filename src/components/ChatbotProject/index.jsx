import React from 'react';
import styles from './index.module.scss';
import ChatbotDemo from '../ChatbotDemo';
import DemoVideo from '../DemoVideo';
import icon0nygsr7 from '../../images/mp1nheeo-0nygsr7.svg';
import iconnv4u5wu from '../../images/mp1nheeo-nv4u5wu.svg';
import iconmj200ct from '../../images/mp1nheeo-mj200ct.svg';
import iconi6h9k9t from '../../images/mp1nheeo-i6h9k9t.svg';
import icon0gulu12 from '../../images/mp1nheeo-0gulu12.svg';
import iconxa1viis from '../../images/mp1nheeo-xa1viis.svg';

const ChatbotProject = ({ onOpenZhiZhu, onOpenPrd }) => {
  return (
    <div className={styles.chatbotProject}>
      <div className={styles.projectHeader}>
        <h2 className={styles.projectTitle}>Customer Service Agent | 智能客服Demo</h2>
        <p className={styles.projectDesc}>
          AI驱动的智能客服解决方案，提升效率，优化体验，创造价值。
        </p>
      </div>
      
      {/* 第一部分：设计思路 */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Design Thinking | 设计思路</h3>
        <div className={styles.cardsContainer}>
          <div className={styles.card} onClick={onOpenZhiZhu}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <img src={icon0nygsr7} className={styles.icon} alt="逻辑起点" />
              </div>
              <p className={styles.cardTitle}>逻辑起点</p>
            </div>
            <p className={styles.cardSubtitle}>
              <span className={styles.label}>核心策略：</span>
              <span className={styles.highlight}>"智猪博弈"</span>
            </p>
            <div className={styles.cardContent}>
              <p className={styles.cardText}>
                <span className={styles.bold}>Q：</span>
                <span>AI时代，最有性价比的护城河是什么？</span>
              </p>
              <p className={styles.cardText}>
                <span className={styles.bold}>A：</span>
                <span>模型？算法？专利？基础设施？</span>
              </p>
              <p className={styles.cardText}>
                <span className={styles.bold}>B：数据！</span>
              </p>
              <p className={styles.cardText}>
                基于成熟的技术，以<span className={styles.bold}>数据的收集和治理</span>为核心，构建智能客服机器人。
              </p>
            </div>
            <div className={styles.cardBadge}>01</div>
          </div>

          <img src={iconi6h9k9t} className={styles.arrow} alt="箭头" />

          <div className={styles.card} onClick={onOpenPrd}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <img src={iconnv4u5wu} className={styles.icon} alt="提示词" />
              </div>
              <p className={styles.cardTitle}>提示词</p>
            </div>
            <div className={styles.cardContentCenter}>
              <div className={styles.listItem}>
                <img src={iconmj200ct} className={styles.checkIcon} alt="勾选" />
                <span>以数据的收集和治理为核心</span>
              </div>
              <div className={styles.listItem}>
                <img src={iconmj200ct} className={styles.checkIcon} alt="勾选" />
                <span>构建支持多轮对话的智能客服</span>
              </div>
              <div className={styles.listItem}>
                <img src={iconmj200ct} className={styles.checkIcon} alt="勾选" />
                <span>识别用户意图和情绪状态</span>
              </div>
              <div className={styles.listItem}>
                <img src={iconmj200ct} className={styles.checkIcon} alt="勾选" />
                <span>导向具体的业务路由</span>
              </div>
            </div>
            <div className={styles.cardBadge}>02</div>
          </div>

          <img src={iconi6h9k9t} className={styles.arrow} alt="箭头" />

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
                onClick={() => window.open('https://github.com/846496079-design/Chatbot/releases/download/v1.2/PRD.md', '_blank')}
              >
                <span className={styles.downloadText}>DOWNLOAD</span>
                <img src={iconxa1viis} className={styles.downloadIcon} alt="下载" />
              </div>
            </div>
            <div className={styles.cardBadge}>03</div>
          </div>
        </div>
      </div>

      {/* 第二部分：演示视频 */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Demo Video | 实操演示</h3>
        </div>
        <DemoVideo />
      </div>

      {/* 第三部分：Demo实操 */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Interactive Demo | 实操体验</h3>
          <div className={styles.noticeIcon}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="9" stroke="#e74c3c" strokeWidth="1.5" fill="none" />
              <path d="M10 6V11" stroke="#e74c3c" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="10" cy="14" r="0.75" fill="#e74c3c" />
            </svg>
            <span className={styles.noticeText}>使用前请阅读</span>
            <div className={styles.noticeTooltip}>
              <p>由于Demo后端部署采用Render服务</p>
              <p>Render 免费服务有 15 分钟无请求会休眠的机制</p>
              <p>首次请求可能需要 30-60 秒唤醒服务</p>
              <p>如果长时间无响应，可能是服务在休眠，片刻后再试即可</p>
            </div>
          </div>
        </div>
        <ChatbotDemo />
      </div>
    </div>
  );
};

export default ChatbotProject;
