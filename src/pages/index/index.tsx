import React from 'react';
import styles from './index.less';
import {
  FcConfigProvider,
  FcLayout,
  FcMenu,
  FcBadge,
  FcSpace,
  FcModal,
  FcForm,
  FcSwitch,
  FcCarousel,
  FcBackTop,
} from '@ngfed/fc-components';
import { FbRichText, FbSignature } from '@ngfed/fb-business';
import {
  IUpCircleFilled,
  ISettingTwoTone,
  IPlusCircleTwoTone,
} from '@ngfed/icons-tpl';
import { Button, Upload } from 'antd';
import zh_CN from 'antd/lib/locale/zh_CN';
import en_US from 'antd/lib/locale/en_US';
import { CarouselRef } from 'antd/lib/carousel';
import { router } from 'umi';
import { setLocale, formatMessage } from 'umi-plugin-locale';
import { uploadFile } from '@/DataRFilters/data.ts';

const BasicLayout: React.FC = (props: any) => {
  type Theme = 'light' | 'dark' | undefined;
  const fcCarousel = React.useRef<CarouselRef | null>();
  const [form] = FcForm.useForm();
  const [former, setformer] = React.useState({
    lang: true,
    mode: true,
    wall: '',
  });
  const [locale, setlocale] = React.useState(zh_CN);
  const [themes, setthemes] = React.useState('dark' as Theme);
  const [bgimgs, setbgimgs] = React.useState({});
  const [collapsed, setcollapsed] = React.useState(true);
  const [selected, setselected] = React.useState('1');
  const [visibled, setvisibled] = React.useState(false);
  const [translate, settranslate] = React.useState(0);
  const routes = require('../../../routes.ts').routes;
  const { Header, Sider, Content, Footer } = FcLayout;
  const handleMouse = (bool: boolean) => {
    setcollapsed(!!bool);
  };
  const handleClick = (e: { key: string }) => {
    setselected(e.key);
  };
  const handleClose = (bool: boolean) => {
    setvisibled(!!bool);
  };
  const fcMenuItem = routes[1].routes.map(
    (item: { path: string; title: string }, index: number, arr: []) => {
      if (index != 0) {
        return (
          <FcMenu.Item key={index}>
            <div
              onClick={() => {
                fcCarousel.current!.goTo(index - 1);
                router.replace(item.path);
                settranslate((arr.length - 1) / 2 + 0.5 - index);
              }}
            >
              <FcBadge dot={false} className={styles.badge}>
                {formatMessage({ id: item.title })}
              </FcBadge>
            </div>
          </FcMenu.Item>
        );
      }
    },
  );
  const routeLength = routes[1].routes.length;
  const routeIndex = routes[1].routes.findIndex((item: { path: string }) => {
    return item.path == props.history.location.pathname;
  });
  const fcCarChild = routes[1].routes.map(
    (item: { component: string }, index: number) => {
      if (index != 0) {
        if (/home/.test(item.component)) {
          var LayoutComponent = require('../../layouts/home/index').default;
        }
        if (/apps/.test(item.component)) {
          var LayoutComponent = require('../../layouts/apps/index').default;
        }
        if (/blog/.test(item.component)) {
          var LayoutComponent = require('../../layouts/blog/index').default;
        }
        if (/mine/.test(item.component)) {
          var LayoutComponent = require('../../layouts/mine/index').default;
        }
        return (
          <div key={index}>
            <LayoutComponent route={item} />
          </div>
        );
      }
    },
  );
  React.useEffect(() => {
    let isEnglish = window.localStorage.getItem('umi_locale')
      ? window.localStorage.getItem('umi_locale') != 'zh-CN'
      : window.navigator.language &&
        window.navigator.language.toLowerCase().indexOf('en') != -1;
    setlocale(isEnglish ? en_US : zh_CN);
    setLocale(isEnglish ? 'en-US' : 'zh-CN');
    setformer({ ...former, lang: !isEnglish });
    fcCarousel.current!.goTo(routeIndex - 1);
    setselected(String(routeIndex));
    settranslate((routeLength - 1) / 2 + 0.5 - routeIndex);
  }, [props.history.location.pathname]);
  return (
    <FcConfigProvider locale={locale}>
      <FcLayout className={styles.layout}>
        <Sider
          className={styles.sider}
          theme={themes}
          collapsed={collapsed}
          collapsedWidth={0}
          onClick={() => handleMouse(false)}
          onMouseOver={() => handleMouse(false)}
          onMouseOut={() => handleMouse(true)}
        >
          <FcMenu
            theme={themes}
            mode="vertical"
            selectedKeys={[selected]}
            onClick={handleClick}
            className={styles.menu}
            style={{
              transform: `translate(0, ${translate * 70}px)`,
            }}
          >
            {fcMenuItem}
          </FcMenu>
        </Sider>
        <FcLayout onClick={() => handleMouse(true)}>
          <Header className={styles.header}>
            <FcMenu
              theme={themes}
              mode="horizontal"
              selectedKeys={[selected]}
              onClick={handleClick}
              className={styles.menu}
            >
              {fcMenuItem}
            </FcMenu>
            <FcSpace
              size={20}
              align="center"
              className={styles.space}
              direction="vertical"
            >
              <Button
                size="middle"
                type="dashed"
                shape="circle"
                onClick={() => handleClose(true)}
                icon={<ISettingTwoTone />}
              />
            </FcSpace>
          </Header>
          <Content className={styles.content} style={{ ...bgimgs }}>
            <FcCarousel
              ref={ref => {
                fcCarousel.current = ref;
              }}
              dots={false}
              dotPosition="top"
              className={styles.carousel}
              beforeChange={(_, to) => {
                handleClick({ key: selected });
              }}
            >
              {props.children}
            </FcCarousel>
            {selected == '1' ? (
              <div className={styles.divHomeEnd}>
                <FbRichText
                  value="标题+正文："
                  append="——来自您的心愿反馈"
                  zIndex={1}
                />
                <FbSignature
                  velocityFilterWeight={0}
                  minWidth={0.5}
                  maxWidth={2.5}
                  {...({
                    canvasProps: { width: 140, height: 300 },
                  } as any)}
                />
              </div>
            ) : null}
            <FcBackTop>
              <IUpCircleFilled className={styles.backTopVal} />
            </FcBackTop>
          </Content>
          <FcModal
            title={formatMessage({ id: 'app.indexModalTitle' })}
            visible={visibled}
            onOk={() => form.submit()}
            onCancel={() => handleClose(false)}
          >
            <FcForm
              form={form}
              preserve={false}
              layout="inline"
              labelAlign="left"
              size="large"
              verticalSpace="small"
              onValuesChange={(changedValues: {
                lang: boolean;
                mode: boolean;
              }) => {
                setformer({
                  ...former,
                  lang: changedValues.lang,
                  mode: changedValues.mode,
                });
              }}
              onFinish={(values: { lang: boolean; mode: boolean }) => {
                setlocale(!values.lang ? en_US : zh_CN);
                setLocale(!values.lang ? 'en-US' : 'zh-CN');
                setthemes(!values.mode ? 'light' : 'dark');
                setbgimgs({ backgroundImage: `url(${former.wall})` });
                handleClose(false);
              }}
              scrollToFirstError
            >
              <FcForm.Item
                label="多国语言"
                name="lang"
                initialValue={locale == zh_CN}
                extra={!former.lang ? 'English' : '简体中文'}
                hasFeedback
                required
                valuePropName="checked"
              >
                <FcSwitch
                  size="default"
                  activeColor="#2888ff"
                  inActiveColor="#ee5d55"
                />
              </FcForm.Item>
              <FcForm.Item
                label="菜单布局"
                name="mode"
                initialValue={themes == 'dark'}
                extra={!former.mode ? '明亮浅色' : '暗黑深色'}
                hasFeedback
                required
                valuePropName="checked"
              >
                <FcSwitch
                  size="default"
                  activeColor="#343434"
                  inActiveColor="#f5f5f5"
                />
              </FcForm.Item>
              <FcForm.Item
                label="主题壁纸"
                name="wall"
                initialValue={''}
                extra="背景图片"
                hasFeedback
                required
                valuePropName=""
              >
                <Upload
                  listType="picture-card"
                  showUploadList={false}
                  beforeUpload={async (file: File) => {
                    setformer({
                      ...former,
                      wall: await uploadFile(
                        file,
                        'image/jpeg|image/png',
                        2048,
                      ),
                    });
                  }}
                  fileList={[]}
                >
                  {former.wall ? (
                    <img
                      style={{
                        width: '100%',
                        height: '100%',
                        objectPosition: 'top',
                        objectFit: 'cover',
                      }}
                      src={former.wall}
                      alt=""
                    />
                  ) : (
                    <div>
                      <IPlusCircleTwoTone />
                      <div style={{ marginTop: 8, color: '#1890ff' }}>
                        选择上传
                      </div>
                    </div>
                  )}
                </Upload>
              </FcForm.Item>
            </FcForm>
          </FcModal>
          <Footer className={styles.footer}>
            版权所有 Copyright All Rights Reserved. 粤ICP备-1号
          </Footer>
        </FcLayout>
      </FcLayout>
    </FcConfigProvider>
  );
};

export default BasicLayout;
