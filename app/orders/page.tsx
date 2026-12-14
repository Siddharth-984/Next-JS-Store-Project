import { auth } from "@clerk/nextjs/server";

const OrdersPage = async () => {
  await auth.protect();

  return <div>OrdersPage</div>;
};

export default OrdersPage;
