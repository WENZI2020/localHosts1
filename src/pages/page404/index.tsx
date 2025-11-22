import React from 'react';
import styles from './index.less';

const Index = () => {
  const message = () => {
    return 'The webmaster said that you can not enter this page...';
  };
  return (
    <div className={styles['wscn-http404-container']}>
      <div className={styles['wscn-http404']}>
        <div className={styles['pic-404']}>
          <img
            className={styles['pic-404__parent']}
            src={require('@/assets/404_images.png')}
            alt="404"
          />
          <img
            className={[styles['pic-404__child'], styles.left].join(' ')}
            src={require('@/assets/404_cloud.png')}
            alt="404"
          />
          <img
            className={[styles['pic-404__child'], styles.mid].join(' ')}
            src={require('@/assets/404_cloud.png')}
            alt="404"
          />
          <img
            className={[styles['pic-404__child'], styles.right].join(' ')}
            src={require('@/assets/404_cloud.png')}
            alt="404"
          />
        </div>
        <div className={styles['bullshit']}>
          <div className={styles['bullshit__oops']}>OOPS!</div>
          <div className={styles['bullshit__info']}>
            All rights reserved
            <a
              style={{ color: '#20a0ff' }}
              href="https://wallstreetcn.com"
              target="_blank"
            >
              wallstreetcn
            </a>
          </div>
          <div className={styles['bullshit__headline']}>{message}</div>
          <div className={styles['bullshit__info']}>
            Please check that the URL you entered is correct, or click the
            button below to return to the homepage.
          </div>
          <a href="/" className={styles['bullshit__return-home']}>
            Back to home
          </a>
        </div>
      </div>
    </div>
  );
};
export default Index;
