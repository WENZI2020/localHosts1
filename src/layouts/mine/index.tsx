import React from 'react';
import styles from './index.less';
import moment from 'moment';
import {
  FcSpin,
  FcPageHeader,
  FcRow,
  FcCol,
  FcComment,
  FcImage,
} from '@ngfed/fc-components';
import {
  FcRadar,
  FcRadialBar,
  RadarConfig,
  RadialBarConfig,
} from '@ngfed/charts';
import {
  FbTitle,
  FbBanner,
  FbPhoenCard,
  FbProcess,
  FbRepaymentProgress,
  FbList,
} from '@ngfed/fb-business';
import {
  ICrownOutlined,
  IIdcardTwoTone,
  IPhoneOutlined,
  ISendOutlined,
} from '@ngfed/icons-tpl';
import { router } from 'umi';
import { getLocale, formatMessage } from 'umi-plugin-locale';
import { career, diploma } from '@/DataRFilters/filter.ts';
import data05 from '@/DataRFilters/data05.json';
import data06 from '@/DataRFilters/data06.json';
import data07 from '@/DataRFilters/data07.json';
import data08 from '@/DataRFilters/data08.json';

class Mine extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    this.state = {
      loading: true,
      spinning: true,
      subTitle:
        '个人简介通常是指一个展示个人信息、成就、技能以及兴趣等内容的网页或网站部分。',
      activeKey: '1',
    };
  }
  componentDidMount() {
    const timer = window.setTimeout(() => {
      window.clearTimeout(timer);
      this.setState({
        loading: false,
        spinning: false,
      });
    }, 3000);
  }
  render() {
    const options = {
      data: [
        {
          title: formatMessage({ id: 'app.mineBannerData' }),
          '': (
            <FbPhoenCard
              tipIcon={<IIdcardTwoTone />}
              title="姓名ID"
              total="我一直在努力成为更好的自己"
              content={[
                formatMessage({ id: 'app.homeCardMeta1' }),
                formatMessage({ id: 'app.homeCardMeta2' }),
              ]}
              date="⇵ github | gitee.com/wenzi2020"
            />
          ),
        },
        {
          求职岗位: 'Web前端工程师',
          意向城市: '中国境内',
          期望薪资: '按市场面议',
          性别民族: '男性汉族',
          教育学历: '大学专科',
          技能水平: '1+X中级',
          出生年龄: `${'98'}年, 至今${moment().diff('199804', 'years')}岁`,
          毕业工龄: `${'21'}年, 至今${moment().diff('202103', 'years')}年`,
          联系电话: (
            <a href="tel:+8617160371614">
              <IPhoneOutlined className={styles.popoverCnt} />
              +86171 **** 1614
            </a>
          ),
          邮箱: (
            <a href="mailto:wenzi2020@163.com">
              <ISendOutlined className={styles.popoverCnt} />
              wen ***@163.com
            </a>
          ),
        },
      ],
      labelStyle: { color: '#438edb', whiteSpace: 'nowrap' },
      contentStyle: {
        color: '#000000',
        whiteSpace: 'nowrap',
        display: 'block',
      },
      onPress: () => {},
    };
    const fbProcess = career.map((item: { node: [] }, index: number) => {
      return {
        ...item,
        node: item.node.map(
          (item0: { nodeTitle: string; nodeContent: string }) => {
            var title0 = item0.nodeTitle.split('-')[0];
            var title1 = item0.nodeTitle.split('-')[1];
            return {
              nodeTitle: `${moment(title0).format(
                'YYYY年MM月DD日',
              )} 至 ${moment(title1).format('YYYY年MM月DD日')}, 实施${moment(
                title1,
              ).diff(title0, 'weeks')}周`,
              nodeContent:
                (index < 2 ? '主修课程：' : '主责项目：') + item0.nodeContent,
            };
          },
        ),
      };
    });
    const fbRpmProgress = diploma.map(
      (item: { color: string; placement: string }, index: number) => {
        return {
          ...item,
          contentRender: (record: {
            title: string;
            interestPayable: string;
          }) => {
            return (
              <div className={styles.rpmPrgrCnt}>
                <span>{record.title}</span>
                <FcImage
                  height={88}
                  width="100%"
                  placeholder
                  src={process.env.OSSADDR + record.interestPayable}
                  alt=""
                />
              </div>
            );
          },
          placement: index % 2 == 0 ? 'top' : 'bottom',
        };
      },
    );
    const fcComL05 = data05.map((item: { name: string }) => {
      return item['name'];
    });
    const fbList08 =
      data08
        .map((item: { name: string }) => {
          return item['name'];
        })
        .join('，') + '。';
    const config06 = {
      theme: 'light', //主题
      locale: getLocale(), //国际化
      data: data06, //数据
      autoFit: true, //自适应
      supportCSSTransform: true, //是否支持css变换
      legend: {
        position: 'top',
      }, //图例
      label: {
        formatter: (item: any) => {
          return item['category'];
        }, //数据标签
      },
      xField: 'name', //x 轴字段
      yField: 'value', //y 轴字段
      colorField: 'value', //颜色字段
      maxAngle: 315, //最大旋转角度
      radius: 0.8, //圆半径
      innerRadius: 0.2, //圆内半径
      shape: 'interval', //玉珏图形状
      barStyle: {
        lineCap: 'round',
      }, //样式
      barBackground: {}, //条形图背景
    };
    const config07 = {
      theme: 'light', //主题
      locale: getLocale(), //国际化
      data: data07, //数据
      autoFit: true, //自适应
      supportCSSTransform: true, //是否支持css变换
      xAxis: {
        line: null,
        tickLine: null,
      }, //角度轴配置
      yAxis: {
        grid: {
          line: {
            type: 'line',
          },
          alternateColor: 'rgba(0, 0, 0, 0.04)',
          alignTick: false,
        },
      }, //径向轴配置
      label: {
        formatter: (item: any) => {
          return item['category'];
        }, //数据标签
      },
      radius: 0.8, //雷达图半径
      xField: 'name', //x 轴字段
      yField: 'value', //y 轴字段
      area: {}, //area 图形样式
      point: {}, //数据点图形样式
      meta: {
        value: {
          alias: '%',
          min: 0,
          max: 100,
        },
      }, //数据字段元信息
    };
    return (
      <div
        className={styles.div}
        style={{ minHeight: window.innerHeight - 106 }}
      >
        <FcSpin
          size="large"
          spinning={this.state.spinning}
          tip={formatMessage({ id: 'app.indexSpin' })}
          className={styles.spin}
        >
          <FcPageHeader
            onBack={() => router.goBack()}
            breadcrumb={{
              routes: [
                {
                  path: '/',
                  breadcrumbName: formatMessage({ id: 'app.indexBreadcrumb1' }),
                },
                {
                  path: '/',
                  breadcrumbName: formatMessage({ id: 'app.indexBreadcrumb2' }),
                },
                {
                  path: this.props.route.path,
                  breadcrumbName: formatMessage({ id: this.props.route.title }),
                },
              ],
            }}
            subTitle={this.state.subTitle}
            title={<ICrownOutlined />}
            className={styles.pageHeader}
          />
          <FcRow
            gutter={10}
            align="bottom"
            justify="space-between"
            className={styles.row1}
          >
            <FcCol
              span={24}
              className={styles.col1}
              style={{
                backgroundImage: `url(${process.env.OSSADDR +
                  '1755087622371idCard.png'})`,
              }}
            >
              <FbBanner {...options} />
            </FcCol>
          </FcRow>
          <FcRow
            gutter={10}
            align="bottom"
            justify="space-between"
            className={styles.row2}
          >
            <FcCol flex="auto" className={styles.col1}>
              <FcComment
                className={styles.comment}
                author={formatMessage({ id: 'app.mineCommentAuthor' })}
                content={
                  <ul className={styles.comment_ul}>
                    {fcComL05.map((item, index) => (
                      <li key={index} className="ant-typography">
                        {item.split(/\{|\}/g).map((item0, index0) => {
                          if (item0.startsWith('#')) {
                            return <span key={index0}>{item0.slice(1)}</span>;
                          } else if (item0.startsWith('>')) {
                            return <kbd key={index0}>{item0.slice(1)}</kbd>;
                          } else if (item0.startsWith('_')) {
                            return <mark key={index0}>{item0.slice(1)}</mark>;
                          } else {
                            return item0;
                          }
                        })}
                      </li>
                    ))}
                  </ul>
                }
              />
            </FcCol>
            <FcCol flex="800px" className={styles.col2}>
              <div className={styles.radialBar}>
                <FcRadialBar {...(config06 as RadialBarConfig)} />
              </div>
              <div className={styles.radar}>
                <FcRadar {...(config07 as RadarConfig)} />
              </div>
            </FcCol>
          </FcRow>
          <FbTitle.Expand
            level={2}
            title={formatMessage({ id: 'app.mineProcessTitle1' })}
            active
            icon="ovalLine"
            expandPostion="right"
            underline="default"
            underlineDivider
          >
            <FbProcess processList={fbProcess.slice(0, 2)} />
          </FbTitle.Expand>
          <FbTitle.Expand
            level={2}
            title={formatMessage({ id: 'app.mineProcessTitle2' })}
            active
            icon="ovalLine"
            expandPostion="right"
            underline="default"
            underlineDivider
          >
            <FbProcess processList={fbProcess.slice(2, fbProcess.length)} />
          </FbTitle.Expand>
          <FbTitle.Expand
            level={2}
            title={formatMessage({ id: 'app.mineRepaymentProgressTitle' })}
            active
            icon="ovalLine"
            expandPostion="right"
            underline="default"
            underlineDivider
          >
            <FbRepaymentProgress
              lineWidth={114}
              style={{ marginBottom: 60 }}
              data={fbRpmProgress}
              config={fbRpmProgress}
            />
          </FbTitle.Expand>
          <FbList
            title={formatMessage({ id: 'app.mineListTitle' })}
            data={[
              {
                status: 'urgent',
                statusDesc: '工作流',
                title: fbList08,
                type: '内向 | 认真&谨慎',
              },
            ]}
            toJump={() => {}}
            paginationOption={{ total: 1 }}
          />
        </FcSpin>
      </div>
    );
  }
}
export default Mine;
