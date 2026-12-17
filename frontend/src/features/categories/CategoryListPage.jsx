import { Alert, Button, Table } from 'antd';
import useCategories from './useCategories';

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Description', dataIndex: 'description', key: 'description' },
];

export default function CategoryListPage() {
  const { categories, loading, error, refetch } = useCategories();

  return (
    <div>
      <h2>Categories</h2>
      {error && (
        <Alert
          type="error"
          showIcon
          message={error}
          action={<Button size="small" onClick={refetch}>Retry</Button>}
          style={{ marginBottom: 16 }}
        />
      )}
      <Table
        rowKey="id"
        columns={columns}
        dataSource={categories}
        loading={loading}
        pagination={false}
        locale={{ emptyText: 'No categories yet' }}
      />
    </div>
  );
}