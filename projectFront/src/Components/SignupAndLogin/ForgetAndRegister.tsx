import arrowBack from "@/Assets/Images/arrow.svg";
import { useLoginSignupStore } from "@/Stores/LoginAndSignupStore";
function ForgetAndRegister() {
  const { setpageState } = useLoginSignupStore();

  const handleSignIn = () => {
    setpageState("signup");
  };
  return (
    <div className="flex flex-col gap-4 -mb-3 ">
      <div className="flex items-center">
        <img src={arrowBack} className="w-2 h-2 my-[6px] ml-[6px]" />
        <a className="text-primary text-sm font-light ">فراموشی رمز عبور</a>
      </div>
      <div className="flex items-center">
        <img src={arrowBack} className="w-2 h-2 my-[6px] ml-[6px]" />
        <span
          className="text-primary text-sm font-light hover:cursor-pointer"
          onClick={handleSignIn}
        >
          ثبت نام در کالج گرام
        </span>
      </div>
    </div>
  );
}

export default ForgetAndRegister;
