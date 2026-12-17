import { Result, Button } from 'antd';

export default function ErrorState({ message, onRetry }) {
  return (
    <Result
      status="error"
      title="Something went wrong"
      subTitle={message}
      extra={
        onRetry && (
          <Button type="primary" onClick={onRetry}>
            Retry
          </Button>
        )
      }
    />
  );
}