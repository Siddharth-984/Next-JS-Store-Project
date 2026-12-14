import { auth } from "@clerk/nextjs/server";

const FavoritePage = async () => {
  await auth.protect();

  return <div>FavoritePage</div>;
};

export default FavoritePage;
