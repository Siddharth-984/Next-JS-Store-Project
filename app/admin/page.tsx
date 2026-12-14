import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import LoadingContainer from "@/components/global/LoadingContainer";

const AdminPage = () => {
  return (
    <Suspense fallback={<LoadingContainer />}>
      <ProtectedAdminPage />
    </Suspense>
  );
};

async function ProtectedAdminPage() {
  await auth.protect();

  return <div>AdminPage</div>;
}

export default AdminPage;
