import React, { useState } from 'react';
import styles from './index.module.scss';
import ChatbotProject from '../ChatbotProject';
import BIProject from '../BIProject';
import iconjtj3ack from '../../images/mp1nheeo-jtj3ack.svg';
import iconqjqehpe from '../../images/mp1nheeo-qjqehpe.svg';
import imagehq0fb1b from '../../images/mp1nheet-hq0fb1b.png';
import portraitImage from '../../images/mp1nhees-3c4g9x6.png';

// 作品集项目列表
const portfolioTabs = [
  { id: 'chatbot', label: '智能客服Demo', subtitle: 'Customer Service Agent' },
  { id: 'project2', label: '智能问数Demo', subtitle: 'Smart data querying' },
  { id: 'project3', label: '项目三', subtitle: 'Coming Soon' },
];

const Home = ({ onOpenZhiZhu, onOpenPrd, onOpenBiModal, onOpenDataInsight, defaultTab = 'chatbot' }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [showBackTop, setShowBackTop] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const portraitStyle = {
    backgroundImage: `url(${portraitImage})`,
  };

  const handleScrollToDemo = () => {
    const demoElement = document.querySelector(`.${styles.demo}`);
    if (demoElement) {
      demoElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBackToTop = () => {
    const demoElement = document.querySelector(`.${styles.demo}`);
    if (demoElement) {
      demoElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 监听滚动事件，显示/隐藏返回顶部按钮
  React.useEffect(() => {
    const handleScroll = () => {
      const demoElement = document.querySelector(`.${styles.demo}`);
      if (demoElement) {
        const demoTop = demoElement.offsetTop;
        setShowBackTop(window.scrollY > demoTop + 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 渲染当前选中的项目内容
  const renderProjectContent = () => {
    switch (activeTab) {
      case 'chatbot':
        return (
          <ChatbotProject onOpenZhiZhu={onOpenZhiZhu} onOpenPrd={onOpenPrd} />
        );
      case 'project2':
        return <BIProject onOpenBiModal={onOpenBiModal} onOpenDataInsight={onOpenDataInsight} />;
      case 'project3':
        return (
          <div className={styles.comingSoon}>
            <div className={styles.comingSoonIcon}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="30" stroke="#9f3c05" strokeWidth="2" fill="none" />
                <path d="M32 20V36" stroke="#9f3c05" strokeWidth="2" strokeLinecap="round" />
                <circle cx="32" cy="44" r="2" fill="#9f3c05" />
              </svg>
            </div>
            <h3 className={styles.comingSoonTitle}>项目开发中</h3>
            <p className={styles.comingSoonText}>敬请期待更多精彩内容</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.frame23}>
      <div className={styles.main}>
        {/* 个人信息区域 */}
        <div className={styles.frame5}>
          <div className={styles.professionalPortrait} style={portraitStyle}></div>
          <div className={styles.frame4}>
            <div className={styles.frame2}>
              <div className={styles.frame}>
                <p className={styles.text}>袁 梦</p>
                <div className={styles.autoWrapper}>
                  <div className={styles.line2}></div>
                </div>
                <p className={styles.text2}>AI产品经理</p>
              </div>
            </div>
            <p className={styles.text3}>
              感谢您宝贵的时间！
              <br />
              本人拥有多领域工程数字化背景，致力于用AI技术解决真实的商业痛点，
            </p>
            <div className={styles.frame3}>
              <div className={styles.overlay}>
                <p className={styles.text4}>持续学习</p>
              </div>
              <div className={styles.overlay}>
                <p className={styles.text4}>结构化思维</p>
              </div>
              <div className={styles.overlay}>
                <p className={styles.text4}>Vibe coding</p>
              </div>
              <div className={styles.overlay}>
                <p className={styles.text4}>项目管理</p>
              </div>
            </div>
            <div className={styles.button} onClick={handleScrollToDemo}>
              <div className={styles.buttonShadow}>
                <p className={styles.text5}>查看作品</p>
              </div>
            </div>
          </div>
        </div>

        {/* 作品集区域 */}
        <div className={styles.demo}>
          <div className={styles.portfolioHeader}>
            <h2 className={styles.portfolioTitle}>Portfolio | 作品集</h2>
            <p className={styles.portfolioSubtitle}>探索我的项目，了解我的工作方式和成果</p>
          </div>

          {/* 标签页导航 */}
          <div className={styles.tabsContainer}>
            {portfolioTabs.map((tab) => (
              <button
                key={tab.id}
                className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
                onClick={() => {
                  setAnimKey(prev => prev + 1);
                  setActiveTab(tab.id);
                }}
              >
                <span className={styles.tabLabel}>{tab.label}</span>
                <span className={styles.tabSubtitle}>{tab.subtitle}</span>
              </button>
            ))}
          </div>

          {/* 项目内容区域 */}
          <div className={`${styles.projectContent} ${styles.projectContentEnter}`} key={animKey}>
            {renderProjectContent()}
          </div>
        </div>
      </div>

      {/* 联系方式区域 */}
      <div className={styles.frame21}>
        <p className={styles.text6}>Get In Touch | 联系我</p>
        <div className={styles.container12}>
          <div className={styles.background2}>
            <div className={styles.overlay2}>
              <img
                src={iconjtj3ack}
                className={styles.container8}
                alt="电话"
              />
            </div>
            <div className={styles.container9}>
              <p className={styles.text20}>Phone</p>
              <p className={styles.text21}>+86 18883227982</p>
            </div>
          </div>
          <div className={styles.background3}>
            <div className={styles.overlay3}>
              <img
                src={iconqjqehpe}
                className={styles.container10}
                alt="邮箱"
              />
            </div>
            <div className={styles.container11}>
              <p className={styles.text20}>Email</p>
              <a href="mailto:846496079@qq.com" className={styles.link846496079QqCom}>
                846496079@qq.com
              </a>
            </div>
          </div>
          <div className={styles.background4}>
            <div className={styles.backgroundBorder2}>
              <img
                src={imagehq0fb1b}
                className={styles.weChatQrCode}
                alt="微信二维码"
              />
            </div>
            <p className={styles.text22}>微信</p>
          </div>
        </div>
      </div>

      {/* 页脚 */}
      <div className={styles.container13}>
        <p className={styles.a2026Aiproductmanage}>
          © 2026 AI PRODUCT MANAGER. BUILT WITH WARM MINIMALISM.
        </p>
      </div>

      {/* 浮动返回顶部按钮 */}
      {showBackTop && (
        <button
          className={styles.backTopBtn}
          onClick={handleBackToTop}
          aria-label="返回作品集顶部"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5V19M5 12l7-7 7 7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default Home;
