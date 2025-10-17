import { UseAuth } from "../context/AuthContext";

function ProfilePage() {
  const { user } = UseAuth();
  return (
    <div className="container bg-zinc-700 mx-auto p-4 rounded-md">
      <h1 className="text-3xl font-bold">Information</h1>
      <h1 className="text-2xl font-bold py-4">Username: {user.username}</h1>
      <h1 className="text-2xl font-bold py-4">Email: {user.email}</h1>
      <h1 className="text-2xl font-bold py-4">Created At: {new Date(user.createdAt).toLocaleDateString()}</h1>
    </div>
  );
}

export default ProfilePage;
