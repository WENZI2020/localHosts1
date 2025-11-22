import { getUserInfo } from './common';
import { message } from 'antd';
import axios from 'axios';
import qs from 'qs';

axios.interceptors.request.use(
  function(config) {
    const { headers, ...rest } = config;
    return {
      ...rest,
      paramsSerializer: function(params) {
        return qs.stringify(params, { arrayFormat: 'repeat' });
      },
      headers: {
        Authorization: getUserInfo().accessToken
          ? `${getUserInfo().accessToken}`
          : null,
        ...headers,
      },
    };
  },
  function(error) {
    return Promise.reject(error);
  },
);

axios.interceptors.response.use(
  function(response) {
    const data = response.data;
    if (data?.code) {
      if (data.code === 400) {
        message.error(data.message);
      } else if (data.code === 401) {
        //token过期强制刷新页面
        message.error({ content: '请先登陆', key: 'login' });
        return data;
      } else if (data.code === 200) {
        return data;
      }
    }
  },
  function(error) {
    return Promise.reject(error);
  },
);

export default axios;
