import { getUserById } from "@/app/lib/data";
import React from "react";

const userDetailsPage = async ({ params }) => {
  const { userId } = await params;
  const user = await getUserById(userId);

  return (
    <div>
      <h1>this is user details {user.name}</h1>
    </div>
  );
};

export default userDetailsPage;
