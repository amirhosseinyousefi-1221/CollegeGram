import UserInfo from "@/Components/Profile/UserInfo";
import UserPosts from "@/Components/Profile/UserPosts";
import ProfileLayout from "@/Layout/Profile/ProfileLayout";

function UserProfile() {
  return (
    <ProfileLayout>
      <UserInfo />
      <div className="border-b border-[#A5A5A5] my-7"></div>
      <UserPosts />
    </ProfileLayout>
  );
}

export default UserProfile;
