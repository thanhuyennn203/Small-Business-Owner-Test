import { Layout, Menu, Typography } from 'antd';
import { AppstoreOutlined } from '@ant-design/icons';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

const menuItems = [
  { key: ROUTES.CATEGORIES, icon: <AppstoreOutlined />, label: 'Categories' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <Layout.Sider width={220} theme="light">
      <div style={{ padding: 20 }}>
        <Typography.Title level={5} style={{ margin: 0 }}>
          Boba Tea&Coffee
        </Typography.Title>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
      />
    </Layout.Sider>
  );
}