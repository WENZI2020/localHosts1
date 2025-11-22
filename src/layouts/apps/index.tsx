import React from 'react';
import styles from './index.less';
import moment from 'moment';
import QRCode from 'qrcodejs2';
import {
  FcSpin,
  FcPageHeader,
  FcRow,
  FcCol,
  FcAnchor,
  FcAutoComplete,
  FcTooltip,
  FcEmpty,
  FcDescriptions,
  FcRadio,
  FcCollapse,
  FcList,
  FcCard,
  FcTag,
  FcAvatar,
  FcDrawer,
  FcPagination,
} from '@ngfed/fc-components';
import {
  IAppstoreOutlined,
  ISelectOutlined,
  ISearchAOutlined,
  IInfoCircleTwoTone,
  IFilterOutlined,
  ICaretUpOutlined,
} from '@ngfed/icons-tpl';
import { Input } from 'antd';
import { router } from 'umi';
import { formatMessage } from 'umi-plugin-locale';
import { filter1 as filters, project } from '@/DataRFilters/filter.ts';
import Details from '@/components/details/index';

class Apps extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    this.state = {
      loading: true,
      spinning: true,
      subTitle:
        '项目作品是指在网站或应用程序中专门用于展示个人或团队的项目作品、案例研究、设计成果等的页面。',
      ccsKeyPad: null,
      value: '',
      options: [],
      query: {
        category: '', //专题分类
        framework: '', //语言框架
        component: '', //布局排版
        platform: '', //系统平台
        ruleSort: '', //规则排序
        timeSort: 0, //更新时间 0降序 1升序
        sizeSort: 0, //占用存储 0降序 1升序
      },
      activeKey: [],
      results: [],
      details: {},
      visible: false,
    };
  }
  componentDidMount() {
    ($ as any).ccsk_ready(() => {
      var ccsKeyPad = ($ as any)
        .getCCSKeyPad(process.env.CCSKURL, 'Normal')
        .init({
          autoFocus: false,
          stickWhenComplete: false,
          elementId: 'searchIpt',
          placeholder: '输入进行搜索',
          input_style: {
            width: '100%',
          },
        });
      ccsKeyPad.onload(() => {
        console.log('键盘加载完成');
      });
      ccsKeyPad.onchange(() => {});
      ccsKeyPad.complete((password: string) => {
        console.log(password);
      });
      this.setState({ ccsKeyPad });
    });
    const timer = window.setTimeout(() => {
      window.clearTimeout(timer);
      this.setState({
        loading: false,
        spinning: false,
        activeKey: filters
          .find((item: { field: string }, _: number) => {
            return item.field == 'category';
          })
          .value.map((_: string, subIdx: number) => {
            if (subIdx != 0) return String(subIdx);
          }),
        results: project.sort(
          (a: { sortNo: number }, b: { sortNo: number }) => {
            return a.sortNo - b.sortNo;
          },
        ),
      });
    }, 3000);
  }
  render() {
    const handleSearch = (valueOri: string) => {
      let value = valueOri.replace(/[^\w\-.&]/gi, '');
      let options = project
        .sort((a: { sortNo: number }, b: { sortNo: number }) => {
          return a.sortNo - b.sortNo;
        })
        .filter((item: { keywords: string }, index: number) => {
          if (!value) {
            return index <= 2;
          } else {
            return item.keywords.indexOf(value.toLowerCase()) != -1;
          }
        })
        .map((item: { title: string }, index: number) => {
          return {
            value: item.title,
            label: (
              <div className={styles.divOpts}>
                <div>
                  {index <= 2 ? (
                    <img
                      src={require(`@/assets/${
                        index == 2 ? 'third' : index == 1 ? 'second' : 'first'
                      }.png`)}
                      alt=""
                    />
                  ) : (
                    <p>{index + 1}</p>
                  )}
                  {item.title}
                </div>
                <ISelectOutlined />
              </div>
            ),
          };
        });
      this.setState({
        value,
        options: [
          {
            options,
            label: !value ? '搜索推荐' : '搜索结果',
          },
        ],
      });
    };
    const handleSelect = (valueOri: string) => {
      let details = project.find((item: { title: string }, index: number) => {
        return item.title == valueOri;
      });
      this.setState({ details, visible: true });
    };
    const handleClick1 = (itemIpt: { field: string }, e: any) => {
      let query = {
        ...this.state.query,
        [itemIpt.field]: e.target.value,
      };
      e.target.value == '更新时间' &&
        (query.timeSort = query.timeSort == 1 ? 0 : 1);
      e.target.value == '占用存储' &&
        (query.sizeSort = query.sizeSort == 1 ? 0 : 1);
      let results = project
        .sort(
          (
            a: { sortNo: number; timeSize: [{ time: string; size: string }] },
            b: { sortNo: number; timeSize: [{ time: string; size: string }] },
          ) => {
            var x = a.timeSize.length
              ? a.timeSize[a.timeSize.length - 1]
              : { time: '', size: '' };
            var y = b.timeSize.length
              ? b.timeSize[b.timeSize.length - 1]
              : { time: '', size: '' };
            if (!query.ruleSort) {
              query.timeSort = 0;
              query.sizeSort = 0;
              return a.sortNo - b.sortNo;
            } else if (query.ruleSort == '更新时间') {
              query.sizeSort = 0;
              return (
                (query.timeSort == 1 ? 1 : -1) *
                (moment(x.time).unix() - moment(y.time).unix())
              );
            } else if (query.ruleSort == '占用存储') {
              query.timeSort = 0;
              return (
                (query.sizeSort != 1 ? -1 : 1) *
                ((y.size
                  ? b.timeSize.reduce((n: number, obj: any) => {
                      return n + parseFloat(obj.size);
                    }, 0)
                  : 0) -
                  (x.size
                    ? a.timeSize.reduce((n: number, obj: any) => {
                        return n + parseFloat(obj.size);
                      }, 0)
                    : 0) -
                  0)
              );
            }
          },
        )
        .filter(
          (
            item: {
              category: string;
              framework: string;
              component: string;
              platform: string[];
            },
            index: number,
          ) => {
            return (
              (!query.category || item.category == query.category) &&
              (!query.framework || item.framework == query.framework) &&
              (!query.component || item.component == query.component) &&
              (!query.platform || item.platform.indexOf(query.platform) != -1)
            );
          },
        );
      let activeKey = filters
        .find((item: { field: string }, index: number) => {
          return item.field == 'category';
        })
        .value.map((subItem: string, subIdx: number) => {
          if (subIdx != 0) {
            return results.some(
              (resItem: { category: string }, resIdx: number) => {
                return resItem.category == subItem;
              },
            )
              ? String(subIdx)
              : '';
          }
        });
      this.setState({
        query,
        activeKey,
        results,
      });
    };
    const fcAnchLink = filters
      .find((item: { field: string }, index: number) => {
        return item.field == 'category';
      })
      .value.map((subItem: string, subIdx: number) => {
        if (subIdx == 0) {
          return (
            <div key={subIdx}>
              <FcAnchor.Link href="#search" title="搜索" />
              <FcAnchor.Link href="#filter" title="筛选" />
            </div>
          );
        } else {
          return (
            <div key={subIdx}>
              <FcAnchor.Link href={'#kindIs' + subIdx} title={subItem} />
            </div>
          );
        }
      });
    const fcDescItem = filters.map(
      (
        item: {
          label: string;
          field: string;
          value: string[];
        },
        index: number,
        arr: [],
      ) => {
        return (
          <FcDescriptions.Item key={index} label={item.label}>
            {index != arr.length - 1 ? (
              <FcRadio.Group
                size="middle"
                buttonStyle={
                  !this.state.query[item.field] ||
                  this.state.query[item.field] == '更新时间' ||
                  this.state.query[item.field] == '占用存储'
                    ? 'outline'
                    : 'solid'
                }
                value={this.state.query[item.field]}
                className={styles.radio_group}
              >
                {item.value.map((subItem: string, subIdx: number) => {
                  return (
                    <FcRadio.Button
                      key={subIdx}
                      value={!['全部', '综合'].includes(subItem) ? subItem : ''}
                      onClick={$event => handleClick1(item, $event)}
                      className={styles.radio_button}
                    >
                      {subItem}
                      {item.field == 'ruleSort' &&
                      ['更新时间', '占用存储'].includes(subItem) ? (
                        <>
                          <div className={styles.divPart}>
                            <ICaretUpOutlined
                              style={{
                                color:
                                  (subItem == '更新时间' &&
                                    this.state.query['ruleSort'] ==
                                      '更新时间' &&
                                    this.state.query['timeSort'] == 1) ||
                                  (subItem == '占用存储' &&
                                    this.state.query['ruleSort'] ==
                                      '占用存储' &&
                                    this.state.query['sizeSort'] == 1)
                                    ? '#1890ff'
                                    : '#bfbfbf',
                              }}
                            />
                            <ICaretUpOutlined
                              rotate={180}
                              style={{
                                color:
                                  (subItem == '更新时间' &&
                                    this.state.query['ruleSort'] ==
                                      '更新时间' &&
                                    this.state.query['timeSort'] == 0) ||
                                  (subItem == '占用存储' &&
                                    this.state.query['ruleSort'] ==
                                      '占用存储' &&
                                    this.state.query['sizeSort'] == 0)
                                    ? '#1890ff'
                                    : '#bfbfbf',
                              }}
                            />
                          </div>
                          {subItem == '更新时间' &&
                            (this.state.query['ruleSort'] == '更新时间'
                              ? this.state.query['timeSort'] == 1
                                ? '最前'
                                : '最近'
                              : '默认')}
                          {subItem == '占用存储' &&
                            (this.state.query['ruleSort'] == '占用存储'
                              ? this.state.query['sizeSort'] == 1
                                ? '最大'
                                : '最小'
                              : '默认')}
                        </>
                      ) : null}
                    </FcRadio.Button>
                  );
                })}
              </FcRadio.Group>
            ) : (
              this.state.results.length + '个'
            )}
          </FcDescriptions.Item>
        );
      },
    );
    const fcColPanel = filters
      .find((item: { field: string }, index: number) => {
        return item.field == 'category';
      })
      .value.map((subItem: string, subIdx: number) => {
        if (subIdx != 0) {
          return (
            <FcCollapse.Panel
              id={'kindIs' + subIdx}
              header={subItem}
              key={subIdx}
              className={styles.collapse_panel}
            >
              <FcList
                loading={this.state.loading}
                size="small"
                grid={{ gutter: 0 }}
                bordered
                split={false}
                dataSource={this.state.results.filter(
                  (resItem: { category: string }, resIdx: number) => {
                    return resItem.category == subItem;
                  },
                )}
                className={styles.list}
                renderItem={(
                  item: {
                    keywords: string;
                    title: string;
                    subTitle: string;
                    category: string;
                    framework: string;
                    component: string;
                    platform: string[];
                    matrixCd: string[];
                    picUrl: string;
                    picClr: string;
                    picBgClr: string;
                    poster: string;
                  },
                  index: number,
                ) => (
                  <FcList.Item key={index} className={styles.list_item}>
                    <FcCard
                      size="small"
                      hoverable
                      onClick={() => handleSelect(item.title)}
                      className={styles.card}
                      style={{
                        backgroundImage: `url(${process.env.OSSADDR +
                          item.poster})`,
                      }}
                    >
                      <div>{item.category}</div>
                      <div>
                        {item.platform.map(
                          (strItem: string, strIdx: number) => {
                            return (
                              <FcTag color="warning" key={strIdx}>
                                {strItem}
                              </FcTag>
                            );
                          },
                        )}
                      </div>
                      <div>
                        <FcAvatar
                          size="large"
                          shape="square"
                          src={item.picUrl || ''}
                          alt=""
                          style={{
                            marginRight: 12,
                            color: item.picClr,
                            backgroundColor: item.picBgClr,
                          }}
                        >
                          {item.title.slice(2)}
                        </FcAvatar>
                        <i
                          id={item.keywords}
                          onMouseEnter={(e: any) => {
                            e.target.className = styles.zoomIt;
                          }}
                          onMouseLeave={(e: any) => {
                            e.target.className = null;
                          }}
                        >
                          <img
                            src=""
                            alt=""
                            onError={() => {
                              let QRCodeEle = window.document.getElementById(
                                item.keywords,
                              );
                              if (QRCodeEle && !QRCodeEle.title) {
                                new QRCode(QRCodeEle, {
                                  text: `${window.location.origin}/${item.keywords}/dist`,
                                  width: 40,
                                  height: 40,
                                  correctLevel: QRCode.CorrectLevel.H,
                                });
                              }
                            }}
                          />
                        </i>
                        {item.matrixCd.map(
                          (strItem: string, strIdx: number, arr: string[]) => {
                            return (
                              <img
                                key={strIdx}
                                src={process.env.OSSADDR + strItem}
                                alt=""
                                onMouseEnter={(e: any) => {
                                  e.target.className = styles.zoomIt;
                                }}
                                onMouseLeave={(e: any) => {
                                  e.target.className = null;
                                }}
                              />
                            );
                          },
                        )}
                      </div>
                      <div>
                        {[item.framework, item.component].map(
                          (strItem: string, strIdx: number) => {
                            return (
                              <span key={strIdx}>
                                <p>{strItem}</p>
                                <p>{strIdx == 1 ? '布局排版' : '语言框架'}</p>
                              </span>
                            );
                          },
                        )}
                      </div>
                      <div>
                        <p>{item.title}</p>
                        <p>{item.subTitle}</p>
                      </div>
                    </FcCard>
                    <div>{item.title}</div>
                  </FcList.Item>
                )}
              />
            </FcCollapse.Panel>
          );
        }
      });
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
          <FcAnchor
            offsetTop={58}
            onClick={(e: Event) => {
              e.preventDefault();
            }}
            className={styles.anchor}
          >
            {fcAnchLink}
          </FcAnchor>
          <div className={styles.divMain}>
            <FcPageHeader
              onBack={() => router.goBack()}
              breadcrumb={{
                routes: [
                  {
                    path: '/',
                    breadcrumbName: formatMessage({
                      id: 'app.indexBreadcrumb1',
                    }),
                  },
                  {
                    path: '/',
                    breadcrumbName: formatMessage({
                      id: 'app.indexBreadcrumb2',
                    }),
                  },
                  {
                    path: this.props.route.path,
                    breadcrumbName: formatMessage({
                      id: this.props.route.title,
                    }),
                  },
                ],
              }}
              subTitle={this.state.subTitle}
              title={<IAppstoreOutlined />}
              className={styles.pageHeader}
            />
            <FcRow
              gutter={0}
              align="middle"
              justify="start"
              className={styles.row1}
            >
              <FcCol id="search" span={12} offset={6} className={styles.col1}>
                <FcAutoComplete
                  // id="searchIpt"
                  value={this.state.value}
                  options={this.state.options}
                  notFoundContent={<FcEmpty />}
                  onFocus={() => handleSearch('')}
                  onSearch={handleSearch}
                  onSelect={handleSelect}
                  className={styles.autoComplete}
                >
                  <Input
                    type="text"
                    name="searchIpt"
                    prefix={<ISearchAOutlined />}
                    suffix={
                      <FcTooltip
                        placement="top"
                        arrowPointAtCenter
                        title="首字母"
                      >
                        <IInfoCircleTwoTone />
                      </FcTooltip>
                    }
                    placeholder="输入项目作品首字母进行搜索"
                    allowClear
                  />
                </FcAutoComplete>
              </FcCol>
              <FcCol id="filter" span={24} className={styles.col2}>
                <FcDescriptions
                  size="small"
                  title={
                    <div>
                      {formatMessage({ id: 'app.appsAnchorLink2' })}
                      <IFilterOutlined />
                    </div>
                  }
                  column={1}
                  className={styles.descriptions}
                >
                  {fcDescItem}
                </FcDescriptions>
              </FcCol>
            </FcRow>
            <FcCollapse
              scene="credit"
              ghost
              bordered={false}
              activeKey={this.state.activeKey}
              onChange={(value: string[]) => {
                this.setState({ activeKey: value });
              }}
              className={styles.collapse}
            >
              {fcColPanel}
            </FcCollapse>
            <FcDrawer
              visible={this.state.visible}
              title={formatMessage({ id: 'app.appsDrawerTitle' })}
              placement="bottom"
              height="calc(100vh - 154px)"
              destroyOnClose
              onClose={() => {
                this.setState({ visible: false });
              }}
              className={styles.drawer}
            >
              <Details data={this.state.details} />
            </FcDrawer>
            <FcPagination
              current={1}
              pageSize={100}
              pageSizeOptions={[]}
              total={this.state.results.length}
              showSizeChanger
              showQuickJumper
              showTotalSelect
              showTotal={(total: number) => `共 ${total}条数据`}
              className={styles.pagination}
            />
          </div>
        </FcSpin>
      </div>
    );
  }
}
export default Apps;
