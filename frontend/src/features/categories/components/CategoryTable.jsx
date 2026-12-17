import { Empty, Table } from 'antd';
import { PAGE_SIZE_OPTIONS } from '../../../constants/pagination';

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: 'Category name', dataIndex: 'name', key: 'name' },
];

function CategoryTable({ items, meta, loading, onPageChange }) {
  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={items}
      loading={loading}
      locale={{ emptyText: <Empty description="No categories yet" /> }}
      pagination={{
        current: meta.page,
        pageSize: meta.limit,
        total: meta.total,
        showSizeChanger: true,
        pageSizeOptions: PAGE_SIZE_OPTIONS,
        showTotal: (total) => `${total} categories`,
        onChange: onPageChange,
      }}
    />
  );
}

export default CategoryTable;
