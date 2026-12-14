import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import LoadingContainer from "@/components/global/LoadingContainer";

const CartPage = () => {
  return (
    <Suspense fallback={<LoadingContainer />}>
      <ProtectedCartPage />
    </Suspense>
  );
};

async function ProtectedCartPage() {
  await auth.protect();

  return <div>CartPage</div>;
}

export default CartPage;
