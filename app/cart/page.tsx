import { auth } from "@clerk/nextjs/server";

const CartPage = async () => {
  await auth.protect();

  return <div>CartPage</div>;
};

export default CartPage;
