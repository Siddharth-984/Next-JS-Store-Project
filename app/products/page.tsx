import ProductsContainer from "@/components/products/ProductsContainer";

const ProductsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ layout?: string; search?: string }>;
}) => {
  const { layout, search } = await searchParams;
  const currentSearch = search || "";
  const currentLayout = layout || "grid";

  return <ProductsContainer layout={currentLayout} search={currentSearch} />;
};

export default ProductsPage;
