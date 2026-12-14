import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import LoadingContainer from "@/components/global/LoadingContainer";

const FavoritePage = () => {
  return (
    <Suspense fallback={<LoadingContainer />}>
      <ProtectedFavoritePage />
    </Suspense>
  );
};

async function ProtectedFavoritePage() {
  await auth.protect();

  return <div>FavoritePage</div>;
}

export default FavoritePage;
