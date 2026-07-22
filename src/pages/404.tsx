import { history } from '@umijs/max';
import { Button, Result } from 'antd';

/** 路由未匹配时的兜底页:展示 404 结果,并提供返回首页的按钮。 */
const NoFoundPage = () => {
  return (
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
};

export default NoFoundPage;
