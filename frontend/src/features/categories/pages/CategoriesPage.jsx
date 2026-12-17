import { ReloadOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Result, Space, Tag, Typography } from 'antd';
import { CategoryTable } from '../components/CategoryTable';
import { useCategories } from '../hooks/useCategories';

const { Title, Text } = Typography;
const IS_MOCK_MODE = import.meta.env.VITE_USE_MOCK === 'true';

export function CategoriesPage() {
  const { categories, meta, isLoading, error, handlePageChange, refetch } = useCategories();

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 24px' }}>
      <Space orientation="vertical" size="large" style={{ width: '100%' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            <Title level={3} style={{ margin: 0 }}>
              Categories
            </Title>
            <Text type="secondary">
              Boba Tea&amp;Coffee — Sample GET /api/categories implementation
            </Text>
          </div>

          <Space>
            <Tag color={IS_MOCK_MODE ? 'gold' : 'green'}>
              {IS_MOCK_MODE ? 'Mock Mode' : 'Live API Mode'}
            </Tag>
            <Button type="primary" icon={<ReloadOutlined />} onClick={refetch} loading={isLoading}>
              Refresh
            </Button>
          </Space>
        </div>

        {IS_MOCK_MODE && (
          <Alert
            type="info"
            showIcon
            title="Currently displaying mock categories matching dbdiagram.io"
            description="Set VITE_USE_MOCK=false in frontend/.env to connect directly to GET /api/categories on the Express backend."
          />
        )}

        <Card>
          {error ? (
            <Result
              status="error"
              title="Failed to load categories"
              subTitle={error}
              extra={
                <Button type="primary" onClick={refetch}>
                  Try Again
                </Button>
              }
            />
          ) : (
            <CategoryTable
              categories={categories}
              meta={meta}
              isLoading={isLoading}
              onPageChange={handlePageChange}
            />
          )}
        </Card>
      </Space>
    </div>
  );
}
