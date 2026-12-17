import PageHeader from '../../../components/layout/PageHeader';
import PageLoader from '../../../components/common/PageLoader';
import EmptyState from '../../../components/common/EmptyState';
import ErrorState from '../../../components/common/ErrorState';
import CategoryTable from '../components/CategoryTable';
import useCategories from '../hooks/useCategories';

export default function CategoriesPage() {
  const { items, meta, loading, error, changePage, refetch } = useCategories();

  const renderContent = () => {
    if (error) return <ErrorState message={error} onRetry={refetch} />;
    if (loading && items.length === 0) return <PageLoader />;
    if (!loading && meta.total === 0) {
      return <EmptyState description="No categories yet" />;
    }
    return (
      <CategoryTable
        data={items}
        meta={meta}
        loading={loading}
        onPageChange={changePage}
      />
    );
  };

  return (
    <>
      <PageHeader
        title="Categories"
        description="Manage ingredient categories"
      />
      {renderContent()}
    </>
  );
}