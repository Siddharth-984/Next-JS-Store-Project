import { auth } from "@clerk/nextjs/server";

const AdminPage = async () => {
  await auth.protect();

  return <div>AdminPage</div>;
};

export default AdminPage;
