import UsersTable from "../components/UsersTable";
import { getUsers } from "../lib/data";

const usersPage = async () => {
  const usersData = await getUsers();

  return (
    <div>
      <h1>Total users :{usersData.length}</h1>
      <UsersTable usersData={usersData}></UsersTable>
    </div>
  );
};

export default usersPage;
