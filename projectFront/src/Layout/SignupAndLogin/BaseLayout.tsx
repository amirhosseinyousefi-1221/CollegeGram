import logo from "@/Assets/Images/rahLogo.svg";
import loginbg from "@/Assets/Images/loginbg.jpg";

interface Props {
  children: React.ReactNode;
}

function BaseLayout({ children }: Props) {
  return (
    <div
      className="h-screen w-screen bg-cover flex justify-center"
      style={{ backgroundImage: `url(${loginbg})` }}
    >
      <div className="bg-[#f5f5f5] m-auto h-full sm:w-[400px] w-screen sm:h-auto sm:rounded-3xl shadow-[5px_5px_45px_0px_#00000080] flex flex-col items-center gap-6">
        <img src={logo} alt="logo" className="w-20 h-auto mt-8 " />
        <div className="w-full h-full">{children}</div>
      </div>
    </div>
  );
}

export default BaseLayout;
