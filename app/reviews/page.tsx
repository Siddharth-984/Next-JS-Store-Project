import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import LoadingContainer from "@/components/global/LoadingContainer";

const ReviewsPage = () => {
  return (
    <Suspense fallback={<LoadingContainer />}>
      <ProtectedReviewsPage />
    </Suspense>
  );
};

async function ProtectedReviewsPage() {
  await auth.protect();

  return <div>ReviewsPage</div>;
}

export default ReviewsPage;
