import React from 'react';
import styles from './index.module.scss';
import closeIcon from '../../images/mp1nheey-fajpxx2.svg';

const BiModal = ({ onClose, exiting }) => {
  const handleClose = () => {
    onClose();
  };

  const overlayClass = exiting
    ? `${styles.modalOverlay} ${styles.modalOverlayExit}`
    : styles.modalOverlay;

  const frameClass = exiting
    ? `${styles.frame} ${styles.frameExit}`
    : `${styles.frame} ${styles.frameEnter}`;

  return (
    <div className={overlayClass} onClick={handleClose}>
      <div className={frameClass} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <p className={styles.text}>PRD的提示词</p>
          <div className={styles.button} onClick={handleClose}>
            <img src={closeIcon} className={styles.container} alt="关闭" />
          </div>
        </div>
        <div className={styles.modalBodyScrollable}>
          <div className={styles.heading3}>
            <p className={styles.text5}>
              <span className={styles.text2}>
                # 自然语言问数理解
                <br />
              </span>
              <span className={styles.text3}>
                识别用户在充电运营分析场景下的真实问数需求，并将自然语言问题转化为可执行的数据分析任务。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 问数意图识别</span>
              <span className={styles.text3}>
                <br />
                系统需要识别用户问题属于哪类运营分析意图，并匹配对应的数据处理流程。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 结构化理解</span>
              <span className={styles.text3}>
                <br />
                系统需要将用户问题解析为结构化字段，作为后续 Schema 匹配、SQL 生成和图表展示的依据。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 澄清交互</span>
              <span className={styles.text3}>
                <br />
                当用户问题缺少关键条件或存在歧义时，系统需要主动澄清，而不是直接生成不可靠结果。
                <br />
                澄清时需要给出 2 到 4 个可选口径或追问按钮，帮助用户快速进入分析流程。
                <br />
                <br />
              </span>
              <span className={styles.text2}># 数据分析链路</span>
              <span className={styles.text3}>
                <br />
                围绕用户问题，完成从问题理解到数据结果输出的完整智能问数链路。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## Schema 匹配</span>
              <span className={styles.text3}>
                <br />
                系统根据用户问题匹配相关数据表、字段和指标口径。
                <br />
                <br />
                匹配结果需要展示命中的表、字段、指标口径、匹配理由和置信度，作为结果可信解释的一部分。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 查询执行</span>
              <span className={styles.text3}>
                <br />
                系统使用 SQLite 或 DuckDB 执行查询，并返回结构化结果。
                <br />
                <br />
                需要处理以下情况：
                <br />
                - 正常返回数据
                <br />
                - 查询无结果
                <br />
                - 查询超时
                <br />
                - SQL 生成失败
                <br />
                - 模型调用失败
                <br />
                - 数据范围不支持
                <br />
                <br />
                异常时不暴露原始错误堆栈，需要给出友好的原因说明和下一步可问方向。
                <br />
                <br />
              </span>
              <span className={styles.text2}># 结果生成与展示</span>
              <span className={styles.text3}>
                <br />
                系统不仅返回数据，还需要把数据解释成业务人员能理解的运营结论。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 业务结论生成</span>
              <span className={styles.text3}>
                <br />
                根据查询结果生成可读的分析总结。
                <br />
                <br />
                结论需要包括：
                <br />
                - 核心发现
                <br />
                - 关键指标数值
                <br />
                - 排名或变化方向
                <br />
                - 可能原因
                <br />
                - 业务影响
                <br />
                - 下一步分析建议
                <br />
                <br />
                避免只输出"数据如下"或空泛建议，结论必须和具体数据结果相关。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 图表与表格展示</span>
              <span className={styles.text3}>
                <br />
                根据问题类型自动选择合适的展示方式。
                <br />
                - 趋势类问题使用折线图
                <br />
                - 排名类问题使用柱状图
                <br />
                - 对比类问题使用分组柱状图
                <br />
                - 占比类问题使用环形图
                <br />
                - 时段类问题使用小时热力图
                <br />
                - 异常类问题使用表格 + 地图高亮
                <br />
                - 预测类问题使用折线图 + 预测虚线
                <br />
                <br />
                表格默认展示聚合后的查询结果，最多展示 20 行，并统一金额、百分比和时间格式。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 地图联动</span>
              <span className={styles.text3}>
                <br />
                系统需要在地图上展示上海都市圈示例充电站点。
                <br />
                <br />
              </span>
              <span className={styles.text2}># 多轮对话与上下文管理</span>
              <span className={styles.text3}>
                <br />
                支持用户围绕同一个分析问题连续追问，保证问数过程自然流畅。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 上下文记忆</span>
              <span className={styles.text3}>
                <br />
                系统需要维护当前对话中的关键上下文：
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 追问支持</span>
              <span className={styles.text3}>
                <br />
                系统需要支持至少 3 轮连续追问。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 意图切换与恢复</span>
              <span className={styles.text3}>
                <br />
                当用户从一个分析方向切换到另一个方向时，系统需要识别新的分析意图，并保留原有上下文。
                <br />
                <br />
                当用户再次回到原问题时，系统应能恢复之前的时间、指标、区域或结果集合，不要求用户重新描述。
                <br />
                <br />
              </span>
              <span className={styles.text2}># 预测与运营建议</span>
              <span className={styles.text3}>
                <br />
                在基础查询之外，系统需要提供轻量预测和运营建议能力。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 简单预测</span>
              <span className={styles.text3}>
                <br />
                系统支持基于近 30 天或近 8 周数据做趋势外推。
                <br />
                <br />
                预测结果必须标注为估算结果，避免被误解为生产级预测模型。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 运营建议</span>
              <span className={styles.text3}>
                <br />
                系统根据规则和查询结果生成运营建议。
                <br />
                <br />
                建议必须关联具体数据原因，例如收入下降、故障率升高、利用率偏低或高峰压力增加，不能输出泛泛建议。
                <br />
                <br />
              </span>
              <span className={styles.text2}># 异常与边界处理</span>
              <span className={styles.text3}>
                <br />
                系统需要稳定处理无法回答、不能回答或不应该回答的问题。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 超范围问题</span>
              <span className={styles.text3}>
                <br />
                当用户询问非充电运营分析问题时，系统应说明当前支持范围，并推荐可问问题。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 隐私与敏感信息</span>
              <span className={styles.text3}>
                <br />
                当用户查询手机号、车牌、个人充电记录等敏感个人信息时，系统需要拒绝查询。
                <br />
                <br />
              </span>
              <span className={styles.text2}>## 查询失败兜底</span>
              <span className={styles.text3}>
                <br />
                当查询失败、无结果或模型调用失败时，系统需要说明原因，并给出下一步建议。
                <br />
                <br />
              </span>
              <span className={styles.text2}># 可信解释</span>
              <span className={styles.text3}>
                <br />
                系统需要让用户理解 AI 是如何得到答案的，而不是只展示最终结论。
                <br />
                <br />
                可信解释应包括：
                <br />
                - 系统如何理解用户问题
                <br />
                - 使用了哪些指标
                <br />
                - 匹配了哪些表和字段
                <br />
                - 采用了什么统计口径
                <br />
                - 生成了什么 SQL
                <br />
                - 查询结果如何支撑最终结论
                <br />
                <br />
                目标是让 ChargeBI 不只是一个聊天框，而是一个可解释、可追问、可验证的智能问数工作台。
              </span>
            </p>
          </div>
          <div className={styles.modalFooterActions}>
            <div className={styles.button2} onClick={handleClose}>
              <p className={styles.text6}>CLOSE</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiModal;
