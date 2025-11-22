import './global.less';
import 'antd/dist/antd.css';
import '@ngfed/fc-components/dist/ngfed.min.css';
export const dva = {
  config: {
    onError(err: ErrorEvent) {
      err.preventDefault();
      console.error(err.message);
    },
  },
};
