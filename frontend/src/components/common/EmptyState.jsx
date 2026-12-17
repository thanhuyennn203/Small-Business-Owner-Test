import { Empty, Button } from 'antd';

export default function EmptyState({ description, actionText, onAction }) {
  return (
    <Empty description={description}>
      {actionText && (
        <Button type="primary" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </Empty>
  );
}