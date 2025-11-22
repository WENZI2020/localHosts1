import React from 'react';
import styles from './index.less';
import { FcLiquid, LiquidConfig } from '@ngfed/charts';
import { router } from 'umi';
const Index = () => {
  const [percent, setpercent] = React.useState(0.0001);
  const config = {
    percent: percent, //指标比例
    radius: 1, //外半径
    statistic: {
      content: {
        style: {
          fontSize: '32px',
          fill: '#fff',
          opacity: 1,
          lineWidth: 2,
          shadowColor: '#000',
          shadowBlur: 10,
        },
        offsetY: 2,
      }, //内容
    }, //指标文本组件
    outline: {
      border: 4, //外环的宽度
      distance: 8, //内外的边距
    }, //外环轮廓
    wave: {
      count: 3, //波形的数量
      length: 128, //波形的长度
    }, //波的配置
    shape: 'circle', //形状配置
    pattern: {
      type: 'dot',
      cfg: {
        size: 30,
      },
    }, //模式配置
  };
  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      if (percent >= 1.0) {
        window.clearTimeout(timer);
        window.document.title = '标题';
        router.replace('/index');
        return;
      }
      if (percent >= 0.0099) {
        setpercent(percent + 0.01);
        window.document.title = `${(percent * 100).toFixed(2)}%`;
      } else {
        setpercent(percent + 0.0001);
        window.document.title = `${(percent * 100).toFixed(2)}%`;
      }
    }, 10);
  }, [percent]);
  return (
    <div className={styles.liquid}>
      <FcLiquid {...(config as LiquidConfig)} />
      <p>PERSONAL RESUME</p>
      <div className={styles.contrast}>
        <div className={styles.blackHole} />
        <div className={styles.lithium}>
          {[0, 0, 0, 0].map((_, i) => {
            return <i key={i} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Index;
