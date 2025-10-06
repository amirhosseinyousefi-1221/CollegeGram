// ModalClosefriend.tsx
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "@/Components/ui/dialogShadcn";
import { UserRoundMinus } from "lucide-react";
import profileImage from "@/Assets/Images/profileAvatar.svg";
import { Button } from "../ui/button";

type ModalClosefriendProps = {
  onConfirm: () => void;
  userId: string;
  followerCount: string;
  profilPic?: string;
};

export default function ModalClosefriend({
  onConfirm,
  userId,
  followerCount,
  profilPic,
}: ModalClosefriendProps) {
  return (
    <Dialog>
      <DialogTrigger>
        <span className="flex gap-2">
          <UserRoundMinus />
          حذف از دوستان نزدیک
        </span>
      </DialogTrigger>

      <DialogContent
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
        className="w-full p-10 flex flex-col"
      >
        <DialogHeader dir="rtl" className="flex flex-row h-20 w-full">
          <header className="flex w-1/12 justify-center min-w-20 aspect-square items-center">
            <img
              src={profilPic ? profilPic : profileImage}
              alt="profileImage"
              className="w-full aspect-square bg-slate-300 rounded-full"
            />
          </header>
          <main className="justify-center items-start gap-1 w-full aspect-square flex flex-col pr-6">
            <span className="text-lg">{userId}</span>
            <span className="text-slate-400">{followerCount} دنبال‌کننده</span>
          </main>
        </DialogHeader>

        <DialogDescription
          className="text-black h-fit flex flex-col gap-3"
          dir="rtl"
        >
          <span className="font-semibold">
            مطمئنی می‌خوای {userId} رو از دوستان نزدینکت حذف کنی؟
          </span>
          <span>
            اگر از دوستان نزدینکت حذفش کنی؛ دیگه نمی‌تونه پیام‌های مخصوص دوستان
            نزدیک رو ببینه اما هنوز دوست تو باقی می‌مونه
          </span>
        </DialogDescription>

        <DialogFooter dir="rtl" className="w-full h-10 items-center">
          <DialogClose asChild>
            <Button onClick={onConfirm}>آره، حتما</Button>
          </DialogClose>

          <DialogClose asChild>
            <Button className="text-black bg-slate-200 hover:bg-slate-300">
              پشیمون شدم
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
