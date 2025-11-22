import React from 'react';
import styles from './index.less';
import moment from 'moment';
import {
  FcSpin,
  FcPageHeader,
  FcRow,
  FcCol,
  FcCard,
  FcSkeleton,
  FcAvatar,
  FcTag,
  FcBadge,
  FcPopover,
  FcCarousel,
  FcTabs,
  FcAlert,
  FcSpace,
  FcCalendar,
  FcDivider,
} from '@ngfed/fc-components';
import {
  FcWordCloud,
  FcScatter,
  FcTreemap,
  FcArea,
  FcAreaMap,
  FcGauge,
  WordCloudConfig,
  ScatterConfig,
  AreaConfig,
  GaugeConfig,
} from '@ngfed/charts';
import { TreemapConfig } from '@ngfed/charts/dist/components/plots/components/fc-treemap';
import { AreaMapConfig } from '@ngfed/charts/dist/components/maps/components/fc-area-map';
import {
  fcScene,
  fcLoader,
  fcCamera,
  fcLight,
  fcSpotLightHelper,
  fcPointLightHelper,
  fcGrid,
  fcAxesHelper,
  fcCss2DRenderer,
  fcOrbitControls,
  fcVisualAngle,
} from 'ngfend';
import {
  IHomeOutlined,
  IMenuOutlined,
  IRedoOutlined,
  ILinkOutlined,
  ILineOutlined,
} from '@ngfed/icons-tpl';
import { Button } from 'antd';
import { CarouselRef } from 'antd/lib/carousel';
import { router } from 'umi';
import { getLocale, formatMessage } from 'umi-plugin-locale';
import {
  website,
  project,
  course,
  adverts,
  filter1,
  filter2,
  career,
} from '@/DataRFilters/filter.ts';
import geo111 from '@/DataRFilters/440111.json';
import geo606 from '@/DataRFilters/440606.json';
import data01 from '@/DataRFilters/data01.json';
import data02 from '@/DataRFilters/data02.json';
import data03 from '@/DataRFilters/data03.json';
import data04 from '@/DataRFilters/data04.json';

class Home extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    this.state = {
      loading: true,
      spinning: true,
      subTitle:
        '精选推荐是指在网站或应用程序中专门展示经过挑选的、优质内容或产品的页面。',
      activeKey: '1',
    };
  }
  componentDidMount() {
    this.model3d();
    const timer = window.setTimeout(() => {
      window.clearTimeout(timer);
      this.setState({
        loading: false,
        spinning: false,
      });
    }, 3000);
  }
  dom: HTMLDivElement | null = null;
  mount: HTMLDivElement | null = null;
  using: {
    renderer: any;
    scene: any;
    camera: any;
    css2DRer: any;
    controls: any;
  } | null = null;
  model3d = () => {
    let { scene, renderer } = fcScene({
      renderDom: this.mount,
      backgroundArr: [
        require('@/assets/posx.jpg'),
        require('@/assets/negx.jpg'),
        require('@/assets/posy.jpg'),
        require('@/assets/negy.jpg'),
        require('@/assets/posz.jpg'),
        require('@/assets/negz.jpg'),
      ],
    }) || { scene: null, renderer: null }; //场景
    fcLoader({
      scene,
      name: process.env.OSSADDR + '1757565600054model2.glb',
      veinImg: '',
      scale: 30,
      position: { x: -15, y: 15 },
      vein: false,
      animation: false,
    }); //模型1
    fcLoader({
      scene,
      name: process.env.OSSADDR + '1757565600054model1.glb',
      veinImg: '',
      scale: 30,
      position: { x: 15, y: 15 },
      vein: false,
      animation: false,
    }); //模型2
    let camera = fcCamera({
      scene,
      type: 'PerspectiveCamera', //摄像机: 透视相机
      cameraProp: [75, window.innerWidth / window.innerHeight, 1, 1000],
      position: [0, 30, 60],
    });
    let light0 = fcLight({
      scene,
      type: 'SpotLight', //灯光: 聚光灯
      lightProp: [0xffffff, 6],
      position: [0, 30, -30],
    });
    let light1 = fcLight({
      scene,
      type: 'PointLight', //灯光: 点光源
      lightProp: [0xffffff, 4],
      position: [30, 30, 30],
    });
    let light2 = fcLight({
      scene,
      type: 'PointLight', //灯光: 点光源
      lightProp: [0xffffff, 6],
      position: [-30, 30, 30],
    });
    fcSpotLightHelper({
      scene,
      spotLight: light0,
      helper: true,
    }); //聚光灯辅助线
    fcPointLightHelper({
      scene,
      pointLight: light1,
      helper: true,
    }); //点光源辅助线1
    fcPointLightHelper({
      scene,
      pointLight: light2,
      helper: true,
    }); //点光源辅助线2
    fcGrid({ scene }); //网格线
    fcAxesHelper({
      scene,
      helper: true,
    }); //坐标轴辅助线
    let css2DRer = fcCss2DRenderer({
      sceneOrModel: scene,
      domElement: this.mount,
      twodElement: `<div class=${styles.cssTwoDTag}>
          <img src=${process.env.OSSADDR + '1757565600054g2.jpg'} alt />
          <img src=${process.env.OSSADDR + '1757565600054g1.jpg'} alt />
        </div>`,
      position: [0, -22, 0],
    }); //2D渲染
    let controls = fcOrbitControls({
      camera,
      domElement: this.mount,
    }); //轨道
    fcVisualAngle({
      controls: controls,
      debugTool: this.dom,
      speed: 5,
      autoRotate: false,
    }); //自由视角
    this.using = { renderer, scene, camera, css2DRer, controls };
    this.animate();
  };
  animate = () => {
    requestAnimationFrame(this.animate);
    let { renderer, scene, camera, css2DRer, controls } = this.using || {};
    renderer.render(scene, camera);
    css2DRer.render(scene, camera);
    controls ? controls.update() : null;
  };
  dataOthr(vals: []) {
    var data: object[] = [];
    vals.forEach((item: { title: string; timeSize: [] }) => {
      item.timeSize.forEach((item0: { time: string; size: string }) => {
        data = data.concat({
          title: item.title,
          time: item0.time,
          size: parseFloat(item0.size) / 1000 || 0,
        });
      });
    });
    data.sort((a: any, b: any) => {
      return moment(a.time).unix() - moment(b.time).unix();
    });
    return data;
  }
  render() {
    const fcCarousel = React.createRef<CarouselRef>();
    const fcCardActs = website.map(
      (
        item: { name: string; iconVal: any; iconClr: string },
        index: number,
      ) => {
        return (
          <FcPopover
            key={index}
            placement="top"
            arrowPointAtCenter
            title={item.name}
            content={
              <a
                href={
                  item.name != 'Mysite'
                    ? `https://${item.name.toLowerCase()}.com/wenzi2020`
                    : window.location.origin
                }
                target="_blank"
              >
                <ILinkOutlined className={styles.popoverCnt} />
                {item.name != 'Mysite'
                  ? `https://${item.name.toLowerCase()}.com/wenzi2020`
                  : window.location.origin}
              </a>
            }
          >
            <item.iconVal style={{ color: item.iconClr }} />
          </FcPopover>
        );
      },
    );
    const fcCardGrid1 = project
      .sort((a: { sortNo: number }, b: { sortNo: number }) => {
        return a.sortNo - b.sortNo;
      })
      .map(
        (
          item: {
            title: string;
            picUrl: string;
            picClr: string;
            picBgClr: string;
            category: string;
          },
          index: number,
        ) => {
          if (index <= 2) {
            var subIdx = filter1
              .find((aimItem: { field: string }) => {
                return aimItem.field == 'category';
              })
              .value.findIndex((subItem: string) => {
                return subItem == item.category;
              });
            return (
              <FcCard.Grid
                key={index}
                hoverable={false}
                onClick={() => router.replace('/index/apps#kindIs' + subIdx)}
                className={styles.card2_grid1}
              >
                <FcSkeleton
                  loading={this.state.loading}
                  active
                  avatar={{
                    size: 'large',
                    shape: 'square',
                  }}
                  title={false}
                  paragraph={false}
                >
                  <FcAvatar
                    size="large"
                    shape="square"
                    src={item.picUrl || ''}
                    alt=""
                    style={{
                      color: item.picClr,
                      backgroundColor: item.picBgClr,
                    }}
                  >
                    {item.title.slice(2)}
                  </FcAvatar>
                </FcSkeleton>
                <div>{this.state.loading ? '……' : item.title}</div>
              </FcCard.Grid>
            );
          }
        },
      );
    const fcCardGrid2 = course
      .sort((a: { sortNo: number }, b: { sortNo: number }) => {
        return a.sortNo - b.sortNo;
      })
      .map(
        (
          item: { title: string; subTitle: string; category: string },
          index: number,
        ) => {
          if (index <= 2) {
            var subIdx = filter2
              .find((aimItem: { field: string }) => {
                return aimItem.field == 'category';
              })
              .value.findIndex((subItem: string) => {
                return subItem == item.category;
              });
            return (
              <FcCard.Grid
                key={index}
                hoverable={false}
                onClick={() => router.replace('/index/blog#kindIs' + subIdx)}
                className={styles.card2_grid2}
              >
                <FcSkeleton
                  loading={this.state.loading}
                  active
                  title={{ width: 100 }}
                  avatar={false}
                  paragraph={false}
                >
                  <FcTag>{item.subTitle}</FcTag>
                </FcSkeleton>
                <div>{this.state.loading ? '……' : item.title}</div>
              </FcCard.Grid>
            );
          }
        },
      );
    const fcTabsPane = adverts
      .sort((a: { sortNo: number }, b: { sortNo: number }) => {
        return a.sortNo - b.sortNo;
      })
      .map((item: { title: string }, index: number) => {
        return (
          <FcTabs.TabPane
            tab={
              <div>
                <IMenuOutlined
                  rotate={90}
                  style={{
                    display:
                      String(index + 1) != this.state.activeKey ? 'none' : '',
                  }}
                />
                {item.title}
                <IRedoOutlined
                  spin
                  style={{
                    marginLeft: 12,
                    marginRight: 0,
                    animationDuration: '2s',
                    display:
                      String(index + 1) != this.state.activeKey ? 'none' : '',
                  }}
                />
              </div>
            }
            key={index + 1}
          />
        );
      });
    const fcCarC01 =
      data01
        .map((item: { name: string }) => {
          return item['name'];
        })
        .join('，') + '。';
    const config02 = {
      theme: 'light', //主题
      locale: getLocale(), //国际化
      data: data02, //数据
      autoFit: true, //自适应
      supportCSSTransform: true, //是否支持css变换
      legend: {
        position: 'top',
      }, //图例
      wordField: 'name', //词条内容字段
      weightField: 'value', //词条权重字段
      colorField: 'name', //根据该字段进行颜色映射
      spiral: 'rectangular', //词云图形状
      wordStyle: {
        fontSize: 24,
      }, //……
    };
    const config03 = {
      theme: 'light', //主题
      locale: getLocale(), //国际化
      data: data03, //数据
      autoFit: true, //自适应
      supportCSSTransform: true, //是否支持css变换
      legend: {
        position: 'top',
      }, //图例
      xAxis: false, //横坐标
      yAxis: false, //纵坐标
      label: {
        offsetY: 13,
        formatter: (item: any) => {
          return item['name'];
        },
      }, //数据标签
      appendPadding: 30, //画布宽度
      size: 28,
      xField: 'X', //x 轴字段
      yField: 'Y', //y 轴字段
      sizeField: 'value', //点大小映射对应的数据字段名
      shapeField: 'name', //点形状映射对应的数据字段名
      colorField: 'name', //点颜色映射对应的数据字段名
    };
    const config04 = {
      theme: 'light', //主题
      locale: getLocale(), //国际化
      data: data04, //数据
      autoFit: true, //自适应
      supportCSSTransform: true, //是否支持css变换
      legend: {
        position: 'top',
      }, //图例
      colorField: 'name', //颜色
    };
    const config07 = {
      theme: 'light', //主题
      locale: getLocale(), //国际化
      percent: moment().seconds() / 60, //指标比例
      autoFit: true, //自适应
      supportCSSTransform: true, //是否支持css变换
      axis: {
        label: {
          formatter: (v: string) => {
            var num = Number(v) * 12;
            var sgn = Number(v) == 0.2 || Number(v) == 0.8 ? '\n' : '\t';
            return !Number(v)
              ? 12
              : Number(v) != 0.2
              ? Math.ceil(num) + sgn + Math.floor(num)
              : Math.floor(num) + sgn + Math.ceil(num);
          },
        },
        subTickLine: {
          count: 11,
        },
      },
      startAngle: 1.5 * Math.PI,
      endAngle: 3.5 * Math.PI,
      radius: 0.8, //外半径
      statistic: {
        title: {
          offsetY: -213,
          offsetX: -11,
          formatter: () => {
            return 'o—›';
          },
          style: {
            fontSize: '38px',
            fontWeight: 'bold',
            transformOrigin: '11px',
            transform: `rotate(${((moment().minutes() +
              moment().seconds() / 60) *
              360) /
              60 -
              90}deg)`,
          },
        }, //标题
        content: {
          offsetY: -221,
          offsetX: -11,
          formatter: () => {
            return 'o-»';
          },
          style: {
            fontSize: '38px',
            fontWeight: 'bold',
            transformOrigin: '11px',
            transform: `rotate(${(((moment().hours() % 12) +
              moment().minutes() / 60) *
              360) /
              12 -
              90}deg)`,
          },
        }, //内容
      }, //指标文本组件
      gaugeStyle: {
        lineCap: 'round',
      },
    };
    const config05 = (vals: []) => ({
      theme: 'light', //主题
      locale: getLocale(), //国际化
      data: this.dataOthr(vals), //数据
      autoFit: true, //自适应
      supportCSSTransform: true, //是否支持css变换
      legend: {
        position: 'top',
      }, //图例
      xAxis: {}, //横坐标
      yAxis: {
        title: {
          text:
            vals == project
              ? formatMessage({ id: 'app.homeCardTitle2' })
              : vals == course
              ? formatMessage({ id: 'app.homeCardTitle3' })
              : '',
        },
        label: {
          formatter: (v: string) => v + 'MB',
        },
      }, //纵坐标
      label: {}, //数据标签
      xField: 'time', //x 轴字段
      yField: 'size', //y 轴字段
      seriesField: 'title', //分组字段
      smooth: true, //是否配置平滑
      slider: {}, //缩略轴
      pattern: (item: any) => ({
        type:
          item.size <= 0.5
            ? 'line'
            : item.size <= 1
            ? 'dot'
            : item.size <= 2
            ? 'square'
            : '',
      }), //配置
    });
    const config06 = (vals: {}) => ({
      theme: 'light', //主题
      locale: getLocale(), //国际化
      autoFit: true, //自适应
      supportCSSTransform: true, //是否支持css变换
      zoom: {
        position: 'rightcenter',
      }, //zoom 配置
      scale: {
        position: 'bottomcenter',
      }, //scale配置
      map: {
        type: 'mapbox',
        style: 'blank',
      }, //地图配置
      source: {
        data: vals,
        parser: {
          type: 'geojson',
        },
      }, //具体的数据
      label: {
        field: 'name',
        visible: true,
      }, //数据标签配置
      color: {
        field: 'id',
        value: (data: any) => {
          var aim = career.find((item: any) => item.id == data.id);
          return !aim ? '#6baed6' : '#08519c';
        },
        scale: {
          type: 'quantile',
        },
      }, //图形颜色
      state: {
        active: true,
        select: true,
      }, //交互反馈
      tooltip: {
        showTitle: true,
        customTitle: (data: any) => {
          var aim = career.find((item: any) => item.id == data.id);
          return !aim ? '未点亮' : aim.title.split(/\s/g)[0];
        },
        items: ['name', 'id'],
      }, //tooltip配置项
    });
    return (
      <div
        className={styles.div}
        style={{ minHeight: window.innerHeight - 406 }}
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
            title={<IHomeOutlined />}
            className={styles.pageHeader}
          />
          <FcRow
            gutter={10}
            align="bottom"
            justify="space-between"
            className={styles.row1}
          >
            <FcCol span={6} className={styles.col1}>
              <FcCard
                size="small"
                hoverable
                title={formatMessage({ id: 'app.homeCardTitle1' })}
                extra={
                  <Button
                    size="small"
                    type="link"
                    onClick={() => router.replace('/index/mine')}
                  >
                    {formatMessage({ id: 'app.homeCardExtra' })}
                  </Button>
                }
                actions={fcCardActs}
                className={styles.card1}
              >
                <FcSkeleton
                  loading={this.state.loading}
                  active
                  avatar={{
                    size: 'large',
                    shape: 'circle',
                  }}
                  title={{ width: 90 }}
                  paragraph={false}
                >
                  <FcCard.Meta
                    avatar={
                      <FcAvatar
                        size="large"
                        src={process.env.OSSADDR + '1723687322107avatar.png'}
                        alt=""
                      />
                    }
                    title={formatMessage({ id: 'app.homeCardMeta1' })}
                    description={formatMessage({ id: 'app.homeCardMeta2' })}
                  />
                </FcSkeleton>
              </FcCard>
              <FcCard
                size="small"
                hoverable
                title={formatMessage({ id: 'app.homeCardTitle2' })}
                extra={
                  <div onClick={() => router.replace('/index/apps')}>
                    <FcBadge
                      showZero
                      count={String(project.length).padStart(2, '0')}
                    />
                  </div>
                }
                className={styles.card2}
              >
                {fcCardGrid1}
              </FcCard>
              <FcCard
                size="small"
                hoverable
                title={formatMessage({ id: 'app.homeCardTitle3' })}
                extra={
                  <div onClick={() => router.replace('/index/blog')}>
                    <FcBadge
                      showZero
                      count={String(course.length).padStart(2, '0')}
                    />
                  </div>
                }
                className={styles.card2}
              >
                {fcCardGrid2}
              </FcCard>
            </FcCol>
            <FcCol span={18} className={styles.col2}>
              <FcCard size="small" hoverable className={styles.card1}>
                <FcSkeleton
                  loading={this.state.loading}
                  active
                  title={false}
                  paragraph={{ width: 1400, rows: 15 }}
                >
                  <FcCarousel
                    ref={fcCarousel}
                    autoplay
                    dotPosition="right"
                    afterChange={(current: number) => {
                      this.setState({ activeKey: String(current + 1) });
                    }}
                    className={styles.carousel}
                  >
                    <div className={styles.express}>
                      {fcCarC01}
                      <ILineOutlined className={styles.expressEnd} />
                    </div>
                    <div className={styles.wordCloud}>
                      <FcWordCloud {...(config02 as WordCloudConfig)} />
                    </div>
                    <div className={styles.scatter}>
                      <FcScatter {...(config03 as ScatterConfig)} />
                    </div>
                    <div className={styles.treemap}>
                      <FcTreemap {...(config04 as TreemapConfig)} />
                    </div>
                  </FcCarousel>
                  <FcTabs
                    size="large"
                    type="card"
                    tabPosition="right"
                    tabBarGutter={0}
                    activeKey={this.state.activeKey}
                    onChange={(activeKey: string) => {
                      this.setState({ activeKey });
                      fcCarousel.current!.goTo(Number(activeKey) - 1);
                    }}
                    className={styles.tabs}
                  >
                    {fcTabsPane}
                  </FcTabs>
                  <div className={styles.divOthr}>
                    {
                      adverts.find((item: { sortNo: number }) => {
                        return String(item.sortNo) == this.state.activeKey;
                      }).instructions
                    }
                  </div>
                </FcSkeleton>
              </FcCard>
            </FcCol>
          </FcRow>
          <FcRow
            gutter={10}
            align="bottom"
            justify="space-between"
            className={styles.row2}
          >
            <FcCol span={24} className={styles.col1}>
              {[project, course].map((vals, idx) => {
                return (
                  <div className={styles.area} key={idx}>
                    <FcArea {...(config05(vals) as AreaConfig)} />
                  </div>
                );
              })}
            </FcCol>
          </FcRow>
          <FcAlert
            type="info"
            showIcon
            className={styles.alert}
            message={formatMessage({ id: 'app.homeAlertMessage1' })}
            description={[geo111, geo606].map((vals, idx) => {
              return (
                <div className={styles.areaMap} key={idx}>
                  <FcAreaMap {...(config06(vals) as AreaMapConfig)} />
                </div>
              );
            })}
            action={
              <div className={styles.alertActs}>
                <span>广东省广州市白云区</span>
                <span>广东省佛山市顺德区</span>
              </div>
            }
          />
          <FcAlert
            type="info"
            showIcon
            className={styles.alert}
            message={formatMessage({ id: 'app.homeAlertMessage2' })}
            description={
              <>
                <div className={styles.gauge}>
                  <FcGauge {...(config07 as GaugeConfig)} />
                </div>
                <div className={styles.calendar}>
                  <FcCalendar fullscreen={false} />
                </div>
              </>
            }
            action={
              <div className={styles.alertActs}>
                <span>{moment().format('hh时mm分ss秒 A')}</span>
                <span>{moment().format('YYYY年MM月DD日')}</span>
              </div>
            }
          />
          <FcSpace
            size={10}
            align="center"
            className={styles.space}
            direction="vertical"
          >
            <div
              ref={ref => {
                this.dom = ref;
              }}
            >
              <div
                ref={ref => {
                  this.mount = ref;
                }}
              />
            </div>
          </FcSpace>
          <FcDivider plain className={styles.divider}>
            {formatMessage({
              id: this.state.loading ? 'app.indexSpin' : 'app.homeDivider',
            })}
          </FcDivider>
        </FcSpin>
      </div>
    );
  }
}
export default Home;
