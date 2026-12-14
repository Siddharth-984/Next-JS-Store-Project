import { auth } from "@clerk/nextjs/server";

const ReviewsPage = async () => {
  await auth.protect();

  return <div>ReviewsPage</div>;
};

export default ReviewsPage;
