import { Alert, Button, Card, Space, Typography } from 'antd';
import CategoryTable from '../components/CategoryTable';
import { useCategories } from '../hooks/useCategories';

function CategoriesPage() {
  const { items, meta, loading, error, changePage, refetch } = useCategories();

  return (
    <Card>
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <Typography.Title level={3} style={{ margin: 0 }}>
          Categories
        </Typography.Title>

        {error && (
          <Alert
            type="error"
            showIcon
            message={error.message}
            description={
              error.errors?.length > 0 && (
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                  {error.errors.map((item) => (
                    <li key={`${item.field}-${item.message}`}>
                      <b>{item.field}</b>: {item.message}
                    </li>
                  ))}
                </ul>
              )
            }
            action={
              <Button size="small" onClick={refetch}>
                Retry
              </Button>
            }
          />
        )}

        <CategoryTable items={items} meta={meta} loading={loading} onPageChange={changePage} />
      </Space>
    </Card>
  );
}

export default CategoriesPage;
