import type { MenuDataItem } from '@ant-design/pro-layout';
import { DefaultFooter, getMenuData, getPageTitle } from '@ant-design/pro-layout';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import type { ConnectProps } from 'umi';
import { Link, useIntl, connect } from 'umi';
import React from 'react';
import type { ConnectState } from '@/models/connect';
import logo from '../assets/new-logo.svg';
import styles from './UserLayout.less';

export type UserLayoutProps = {
  breadcrumbNameMap: Record<string, MenuDataItem>;
} & Partial<ConnectProps>;

const UserLayout: React.FC<UserLayoutProps> = (props) => {
  const {
    route = {
      routes: [],
    },
  } = props;
  const { routes = [] } = route;
  const {
    children,
    location = {
      pathname: '',
    },
  } = props;
  const { formatMessage } = useIntl();
  const { breadcrumb } = getMenuData(routes);
  const brandTitle = formatMessage({
    id: 'pages.layouts.userLayout.title',
    defaultMessage: '门店装修业务平台',
  });
  const isRegisterPage = location.pathname.indexOf('/user/register') === 0;
  const isRegisterResultPage = location.pathname.indexOf('/user/register-result') === 0;
  const pageDescription = isRegisterPage
    ? '创建账号后即可开始使用系统'
    : '欢迎回来，请登录后继续使用系统';
  let contentTitle = '账号登录';
  if (isRegisterResultPage) {
    contentTitle = '注册结果';
  } else if (isRegisterPage) {
    contentTitle = '注册账号';
  }
  const title = getPageTitle({
    pathname: location.pathname,
    formatMessage,
    breadcrumb,
    ...props,
  });
  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={pageDescription} />
      </Helmet>

      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.content}>
            <div className={styles.top}>
              <div className={styles.header}>
                <a
                  href="/user/login"
                  className={styles.brand}
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = '/user/login';
                  }}
                />
                <img alt="logo" className={styles.logo} src={logo} />
                <div className={styles.brandText}>
                  <div className={styles.title}>{brandTitle}</div>
                  <div className={styles.subtitle}>{pageDescription}</div>
                </div>
              </div>
              <div className={styles.desc}>{contentTitle}</div>
            </div>
            <div className={styles.panel}>{children}</div>
          </div>
        </div>
        <div className={styles.footer}>
          <DefaultFooter copyright={`${new Date().getFullYear()} 侯家大院`} links={false} />
        </div>
      </div>
    </HelmetProvider>
  );
};

export default connect(({ settings }: ConnectState) => ({ ...settings }))(UserLayout);
