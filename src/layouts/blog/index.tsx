import React from 'react';
import styles from './index.less';
import moment from 'moment';
import { ReactNode } from 'react';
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
  FcImage,
  FcDrawer,
  FcPagination,
} from '@ngfed/fc-components';
import { FcProTable } from '@ngfed/fc-components-pro';
import {
  IWalletOutlined,
  ISelectOutlined,
  ISearchAOutlined,
  IInfoCircleTwoTone,
  IFilterOutlined,
  ICaretUpOutlined,
  ISmileOutlined,
  IMehOutlined,
  IFrownOutlined,
} from '@ngfed/icons-tpl';
import { Table, Input } from 'antd';
import { router } from 'umi';
import { formatMessage } from 'umi-plugin-locale';
import { filter2 as filters, course } from '@/DataRFilters/filter.ts';

class Blog extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    this.state = {
      loading: true,
      spinning: true,
      subTitle:
        '博客笔记通常指的是一个专门用于记录和分享个人或团队知识、经验和见解的网页或网站部分。',
      ccsKeyPad: null,
      value: '',
      options: [],
      query: {
        category: '', //专题分类
        technology: '', //编程技术
        document: '', //资料类型
        reference: '', //行业基准
        ruleSort: '', //规则排序
        timeSort: 0, //更新时间 0降序 1升序
        sizeSort: 0, //占用存储 0降序 1升序
      },
      activeKey: [],
      expandKey: [-1, []],
      results: [],
      details: {},
      dtlsIdx: -1,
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
        results: course.sort((a: { sortNo: number }, b: { sortNo: number }) => {
          return a.sortNo - b.sortNo;
        }),
      });
    }, 3000);
  }
  render() {
    const fcProTable = React.createRef<any>();
    const handleSearch = (valueOri: string) => {
      let value = valueOri.replace(/[^\w\-.&]/gi, '');
      let options = course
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
      let details = course.find((item: { title: string }, index: number) => {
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
      let results = course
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
              technology: string;
              document: string;
              reference: string;
            },
            index: number,
          ) => {
            return (
              (!query.category || item.category == query.category) &&
              (!query.technology || item.technology == query.technology) &&
              (!query.document || item.document == query.document) &&
              (!query.reference || item.reference == query.reference)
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
      fcProTable.current!.reload();
      fcProTable.current!.reset();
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
              <FcProTable.ProTable
                actionRef={fcProTable}
                headerTitle=""
                dateFormatter="string"
                search={{ filterType: 'light' }}
                options={{ fullScreen: true }}
                className={styles.proTable_main}
                scroll={{
                  x: 856,
                  scrollToFirstRowOnChange: true,
                }}
                rowSelection={{
                  type: 'checkbox',
                  selections: [
                    Table.SELECTION_ALL,
                    Table.SELECTION_INVERT,
                    Table.SELECTION_NONE,
                  ],
                }}
                expandable={{
                  expandRowByClick: true,
                  expandedRowKeys:
                    this.state.expandKey[0] == subIdx
                      ? this.state.expandKey[1]
                      : [],
                  onExpand: (expanded: boolean, record: { sortNo: number }) => {
                    this.setState({
                      expandKey:
                        expanded == true ? [subIdx, [record.sortNo]] : [-1, []],
                    });
                  },
                  rowExpandable: (record: { timeSize: [] }) => {
                    return record.timeSize && record.timeSize.length > 0;
                  },
                  expandedRowRender: (record: {
                    title: string;
                    timeSize: [];
                  }) => {
                    return (
                      <FcList
                        loading={this.state.loading}
                        size="small"
                        bordered
                        split={true}
                        dataSource={record.timeSize}
                        className={styles.list}
                        renderItem={(
                          item: { info: string; time: string; size: string },
                          index: number,
                        ) => (
                          <FcList.Item
                            key={index}
                            className={styles.list_item}
                            actions={[
                              <ISmileOutlined />,
                              <IMehOutlined />,
                              <IFrownOutlined />,
                            ].map((item0: ReactNode, index0: number) => {
                              return <div key={index0}>{item0}&nbsp;0</div>;
                            })}
                            extra={<i>{item.time + ' | ' + item.size}</i>}
                          >
                            <FcList.Item.Meta
                              title={
                                <a
                                  onClick={() => {
                                    handleSelect(record.title);
                                    this.setState({ dtlsIdx: index });
                                  }}
                                >
                                  {index + 1 + '. ' + item.info}
                                </a>
                              }
                            />
                          </FcList.Item>
                        )}
                      />
                    );
                  },
                }}
                columns={[
                  ...[
                    {
                      label: '序号',
                      field: 'sortNo',
                      value: [],
                    },
                    {
                      label: '标题',
                      field: 'title',
                      value: [],
                    },
                    {
                      label: '说明',
                      field: 'instructions',
                      value: [],
                    },
                  ]
                    .concat(filters)
                    .filter(
                      (item: { field: string }) =>
                        item.field && item.field != 'ruleSort',
                    )
                    .concat(
                      {
                        label: '更新时间',
                        field: 'time',
                        value: [],
                      },
                      {
                        label: '占用存储',
                        field: 'size',
                        value: [],
                      },
                      {
                        label: '操作',
                        field: 'option',
                        value: [],
                      },
                    )
                    .map(
                      (item: {
                        label: string;
                        field: string;
                        value: string[];
                      }) => ({
                        title: item.label,
                        dataIndex: item.field,
                        hideInSearch:
                          item.field == 'category' ||
                          item.field == 'instructions',
                        valueType:
                          item.field == 'time'
                            ? 'dateRange'
                            : item.field == 'sortNo'
                            ? 'indexBorder'
                            : item.field == 'option'
                            ? 'option'
                            : 'text',
                        valueEnum: !['title', 'size'].includes(item.field)
                          ? item.value.reduce((acc: any, valEn: string) => {
                              var stsObj: any = {
                                入门级: 'Default',
                                熟练级: 'Success',
                                精通级: 'Error',
                              };
                              var status: string =
                                item.field == 'reference'
                                  ? stsObj[valEn]
                                  : null;
                              valEn == '全部'
                                ? (acc['all'] = { text: valEn })
                                : (acc[valEn] = {
                                    text: valEn,
                                    status,
                                  });
                              return acc;
                            }, {})
                          : null,
                        copyable: item.field == 'instructions',
                        ellipsis: item.field == 'instructions',
                        filters: item.field != 'category',
                        onFilter: item.field != 'category',
                        tip:
                          item.field == 'instructions'
                            ? '说明过长会自动收缩'
                            : '',
                        width: ['option', 'sortNo'].includes(item.field)
                          ? '40px'
                          : item.field == 'instructions'
                          ? '147px'
                          : '',
                        align: ['option', 'instructions'].includes(item.field)
                          ? 'right'
                          : 'left',
                        fixed: item.field == 'option' ? 'right' : false,
                        sorter: ['time', 'size'].includes(item.field),
                        render: (
                          text: ReactNode,
                          record: {
                            title: string;
                            subTitle: string;
                            timeSize: [
                              {
                                time: string;
                                size: string;
                              },
                            ];
                          },
                        ) => {
                          return [text].map((textStr: ReactNode, i: number) =>
                            item.field == 'option' ? (
                              <a
                                key={'link' + i}
                                onClick={() => handleSelect(record.title)}
                              >
                                详情
                              </a>
                            ) : (
                              <div key={'text' + i}>
                                {item.field == 'title' ? (
                                  <FcTag>{record.subTitle}</FcTag>
                                ) : null}
                                {item.field == 'time'
                                  ? record.timeSize.length
                                    ? record.timeSize[
                                        record.timeSize.length - 1
                                      ][item.field]
                                    : ''
                                  : item.field == 'size'
                                  ? record.timeSize.length &&
                                    record.timeSize[record.timeSize.length - 1][
                                      item.field
                                    ]
                                    ? record.timeSize.reduce(
                                        (n: number, obj: any) => {
                                          return n + parseFloat(obj.size);
                                        },
                                        0,
                                      ) + 'kb'
                                    : ''
                                  : textStr}
                              </div>
                            ),
                          );
                        },
                      }),
                    ),
                  Table.EXPAND_COLUMN,
                ]}
                request={(params: any, sort: {}, filter: {}) => {
                  return Promise.resolve({
                    data: this.state.results.filter(
                      (resItem: any, resIdx: number) => {
                        var result = true;
                        for (let par in params) {
                          if (
                            (par == 'time' &&
                              (params[par][0] >
                                resItem.timeSize[resItem.timeSize.length - 1][
                                  par
                                ] ||
                                params[par][1] <
                                  resItem.timeSize[resItem.timeSize.length - 1][
                                    par
                                  ])) ||
                            (par == 'size' &&
                              params[par] !=
                                resItem.timeSize.reduce(
                                  (n: number, obj: any) => {
                                    return n + parseFloat(obj.size);
                                  },
                                  0,
                                ) +
                                  'kb')
                          ) {
                            result = false;
                          } else if (
                            !['current', 'pageSize', 'time', 'size'].includes(
                              par,
                            ) &&
                            params[par] != resItem[par]
                          ) {
                            result = false;
                          }
                        }
                        return resItem.category == subItem && result;
                      },
                    ),
                    success: true,
                  });
                }}
                rowKey="sortNo"
                pagination={{
                  showSizeChanger: true,
                  showQuickJumper: true,
                  showTotalSelect: true,
                }}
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
              title={<IWalletOutlined />}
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
                    placeholder="输入博客笔记首字母进行搜索"
                    allowClear
                  />
                </FcAutoComplete>
              </FcCol>
              <FcCol id="filter" span={24} className={styles.col2}>
                <FcDescriptions
                  size="small"
                  title={
                    <div>
                      {formatMessage({ id: 'app.blogAnchorLink2' })}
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
              title={formatMessage({ id: 'app.blogDrawerTitle' })}
              placement="bottom"
              height="calc(100vh - 154px)"
              destroyOnClose
              onClose={() => {
                this.setState({ visible: false });
                this.setState({ dtlsIdx: -1 });
              }}
              className={styles.drawer}
            >
              {this.state.dtlsIdx == -1 ? (
                <FcImage
                  style={{ minHeight: 'calc(100vh - 264px)' }}
                  width="100%"
                  placeholder
                  preview={false}
                  src={process.env.OSSADDR + this.state.details.poster}
                  alt=""
                />
              ) : (
                <iframe
                  style={{ height: '100%', width: '100%' }}
                  src={
                    '/pdf/web/viewer.html?file=' +
                    encodeURIComponent(
                      process.env.OSSADDR2 +
                        this.state.details.albums[this.state.dtlsIdx],
                    )
                  }
                />
              )}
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
export default Blog;
