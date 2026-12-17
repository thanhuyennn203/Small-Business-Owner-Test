import { App as AntdApp, ConfigProvider } from 'antd';
import { CategoriesPage } from './features/categories/pages/CategoriesPage';
import { antdTheme } from './theme/antdTheme';

function App() {
  return (
    <ConfigProvider theme={antdTheme}>
      <AntdApp>
        <CategoriesPage />
      </AntdApp>
    </ConfigProvider>
  );
}

export default App;
