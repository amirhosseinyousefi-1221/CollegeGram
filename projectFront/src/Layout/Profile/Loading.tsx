import { SyncLoader } from "react-spinners";

function Loading() {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center gap-2">
      <span className="text-xl font-medium">لطفا منتظر بمانید ...</span>
      <SyncLoader color="#EA5A69" />
    </div>
  );
}

export default Loading;
