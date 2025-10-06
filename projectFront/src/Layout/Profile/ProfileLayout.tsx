import ModalNewPost from "@/Components/Posts/ModalNewPost";
import ProfileSidebar from "@/Components/Profile/ProfileSidebar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/Components/ui/card";
import SearchAndExplore from "@/Components/Profile/SearchAndExplore";
import ModalEditProfile from "@/Components/Posts/ModalNewPost";
import { HamburgerMenu } from "@/Components/Profile/HamburgerMenu";
import { DropdownExit } from "./DropdownExit";

interface Props {
  children: React.ReactNode;
}

export default function ProfileLayout({ children }: Props) {
  return (
    <Card className="h-screen w-full relative bg-background overflow-hidden sm:py-0">
      <CardHeader className="h-1/12 max-w-screen flex mt-3 justify-between items-center border-b-2 border-[#A5A5A5] sm:border-none pb-4">
        <div className="basis-xs w-full h-full hidden sm:flex ">
          <ModalNewPost />
        </div>
        <DropdownExit />
        <HamburgerMenu />
      </CardHeader>
      <CardContent className="flex sm:flex-row flex-col justify-between h-11/12 gap-4">
        <div className=" basis-xs min-w-[20%] border h-full bg-[#FFFFFF] border-[#A5A5A5] rounded-3xl hidden sm:flex sm:flex-col">
          <ProfileSidebar />
        </div>

        <div className="sm:w-full w-full h-[98%] sm:max-h-[640px] flex flex-col items mx-auto z-0 p-3 sm:p-0">
          {children}
        </div>
      </CardContent>
      <CardFooter className="sm:hidden fixed bottom-5 w-full">
        <div className=" bottom-2 mx-auto flex h-full relative w-10/12 bg-white rounded-full">
          <div className="flex flex-row-reverse justify-between mx-auto w-full border border-[#A5A5A5] rounded-full shadow-2xl px-7">
            <SearchAndExplore />
          </div>
          <div className="w-15 h-15 rounded-full absolute bottom-6 left-[calc(50%-1.875rem)]">
            <ModalEditProfile />
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
