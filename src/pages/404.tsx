import { history } from '@umijs/max';
import { Button, Result } from 'antd';

export default () => (
  <Result
    status="404"
    title="404"
    extra={
      <Button type="primary" onClick={() => history.push('/')}>
        返回首页
      </Button>
    }
  />
);
