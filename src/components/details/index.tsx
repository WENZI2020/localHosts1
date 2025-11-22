import React from 'react';
import styles from './index.less';
import {
  FcRow,
  FcCol,
  FcAvatar,
  FcTypography,
  FcAmountSplit,
  FcTag,
  FcMessage,
  FcTabs,
  FcImage,
  FcDescriptions,
  FcStatistic,
  FcRate,
  FcProgress,
  FcTimeline,
  FcDivider,
} from '@ngfed/fc-components';
import {
  ISafetyCertificateOutlined,
  ISecurityScanOutlined,
} from '@ngfed/icons-tpl';
import { Button, InputNumber } from 'antd';
import { formatMessage } from 'umi-plugin-locale';
import { filter1 as filters } from '@/DataRFilters/filter.ts';

class Details extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    this.state = {};
  }
  componentDidMount() {}
  render() {
    const { data } = this.props;
    const { Title, Text, Link, Paragraph } = FcTypography;
    const fcImage = data.albums.map((item: string, index: number) => {
      return (
        <FcImage
          key={index}
          height="100%"
          width={data.platform.includes('移动网站') ? 141 : 446}
          placeholder
          src={process.env.OSSADDR + item}
          alt=""
        />
      );
    });
    const fcTimeTtem = data.timeSize.map(
      (
        item: {
          time: string;
          size: string;
          info: string;
        },
        index: number,
      ) => {
        return (
          <FcTimeline.Item key={index} label={item.info}>
            {`${item.time} | ${item.size}`}
          </FcTimeline.Item>
        );
      },
    );
    const fcDescItem = filters.map(
      (
        item: {
          label: string;
          field: string;
        },
        index: number,
      ) => {
        return item.field ? (
          <FcDescriptions.Item
            key={index}
            label={item.field == 'ruleSort' ? '功能模块' : item.label}
          >
            <Paragraph
              type="secondary"
              ellipsis={{ expandable: true, tooltip: '详细信息', rows: 2 }}
            >
              {item.field == 'ruleSort'
                ? data['instructions']
                : !Array.isArray(data[item.field])
                ? data[item.field]
                : data[item.field].join('、')}
            </Paragraph>
          </FcDescriptions.Item>
        ) : null;
      },
    );
    const divRight = [0, 0, 0, 0, 0].map(
      (item: number, index: number, arr: number[]) => {
        return (
          <div key={index} className={styles.divRight}>
            <FcRate disabled value={arr.length - index} />
            <InputNumber
              size="small"
              bordered={false}
              readOnly
              value={arr.length - index}
            />
            <FcProgress status="normal" percent={item} showInfo={false} />
          </div>
        );
      },
    );
    return (
      <div className={styles.div}>
        <FcRow
          gutter={10}
          align="bottom"
          justify="start"
          className={styles.row1}
        >
          <FcCol span={24} className={styles.col1}>
            <FcAvatar
              size="large"
              shape="square"
              src={data.picUrl || ''}
              alt=""
              className={styles.avatar}
              style={{
                color: data.picClr,
                backgroundColor: data.picBgClr,
              }}
            >
              {data.title.slice(2)}
            </FcAvatar>
            <div className={styles.divMore}>
              <Title level={3}>{data.title}</Title>
              <Text strong code type="secondary">
                {data.subTitle}
              </Text>
              <FcAmountSplit
                value={`更新时间：${(data.timeSize.length
                  ? data.timeSize[data.timeSize.length - 1].time
                  : '') || '--'} | 占用存储：${(data.timeSize.length &&
                data.timeSize[data.timeSize.length - 1].size
                  ? data.timeSize.reduce((n: number, obj: any) => {
                      return n + parseFloat(obj.size);
                    }, 0) + 'kb'
                  : '') || '--'}`}
              />
              <div>
                <FcTag
                  icon={<ISafetyCertificateOutlined />}
                  color="#108ee9"
                  className={styles.tag1}
                >
                  安全无病毒
                </FcTag>
                通过瑞星ESM查杀
                <FcTag
                  icon={<ISecurityScanOutlined />}
                  color="#87d068"
                  className={styles.tag2}
                >
                  纯净无广告
                </FcTag>
                通过瑞星ESM拦截
              </div>
            </div>
          </FcCol>
          <FcCol span={24} className={styles.col2}>
            <Button
              size="large"
              type="primary"
              onClick={() => {
                window.open(
                  `${window.location.origin}/${data.keywords}/dist`,
                  '_blank',
                );
                FcMessage.success('网站运行至新窗口');
              }}
            >
              运行网站
            </Button>
            <Button
              size="large"
              type="default"
              onClick={() => {
                var crtIpt = window.document.createElement('input');
                window.document.body.appendChild(crtIpt);
                crtIpt.value = `${window.location.origin}/${data.keywords}/dist`;
                crtIpt.select();
                window.document.execCommand('copy');
                window.document.body.removeChild(crtIpt);
                FcMessage.success('链接复制至剪贴板');
              }}
            >
              复制链接
            </Button>
          </FcCol>
          <FcCol span={24} className={styles.col3}>
            <FcTabs
              size="default"
              type="line"
              tabPosition="top"
              tabBarGutter={0}
              activeKey="1"
              className={styles.tabs}
            >
              <FcTabs.TabPane
                tab="预览截图"
                key="1"
                className={styles.tabs_tabPane}
              >
                <FcImage.PreviewGroup>{fcImage}</FcImage.PreviewGroup>
              </FcTabs.TabPane>
            </FcTabs>
          </FcCol>
          <FcCol span={24} className={styles.col4}>
            <FcDescriptions
              size="small"
              column={2}
              className={styles.descriptions}
            >
              {fcDescItem}
            </FcDescriptions>
          </FcCol>
          <FcCol span={24} className={styles.col5}>
            <FcTabs
              size="default"
              type="line"
              tabPosition="top"
              tabBarGutter={0}
              activeKey="1"
              className={styles.tabs}
            >
              <FcTabs.TabPane
                tab="评分评价"
                key="1"
                className={styles.tabs_tabPane}
              >
                <div>
                  <FcStatistic
                    value={0}
                    precision={1}
                    className={styles.statistic}
                  />
                  <FcRate
                    disabled
                    value={0}
                    allowHalf
                    className={styles.rate}
                  />
                  <div>{`${0}个评分`}</div>
                </div>
                <div>{divRight}</div>
              </FcTabs.TabPane>
            </FcTabs>
          </FcCol>
          <FcCol span={24} className={styles.col6}>
            <FcTabs
              size="default"
              type="line"
              tabPosition="top"
              tabBarGutter={0}
              activeKey="1"
              className={styles.tabs}
            >
              <FcTabs.TabPane
                tab="历史版本"
                key="1"
                className={styles.tabs_tabPane}
              >
                <FcTimeline reverse mode="alternate">
                  {fcTimeTtem}
                </FcTimeline>
              </FcTabs.TabPane>
            </FcTabs>
          </FcCol>
        </FcRow>
        <FcDivider plain className={styles.divider}>
          {formatMessage({ id: 'app.homeDivider' })}
        </FcDivider>
      </div>
    );
  }
}
export default Details;
