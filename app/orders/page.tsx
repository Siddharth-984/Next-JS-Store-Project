import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import LoadingContainer from "@/components/global/LoadingContainer";

const OrdersPage = () => {
  return (
    <Suspense fallback={<LoadingContainer />}>
      <ProtectedOrdersPage />
    </Suspense>
  );
};

async function ProtectedOrdersPage() {
  await auth.protect();

  return <div>OrdersPage</div>;
}

export default OrdersPage;
