import { Table } from 'antd';
import { PAGE_SIZE_OPTIONS } from '../../../constants/pagination';

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: 'Name', dataIndex: 'name', key: 'name' },
];

export default function CategoryTable({ data, meta, loading, onPageChange }) {
  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      loading={loading}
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