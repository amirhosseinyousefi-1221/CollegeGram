import type { Stages } from "@/Types/Profile";
import type { Dispatch, SetStateAction } from "react";

export const handleRegret = (
  setStage: Dispatch<SetStateAction<Stages>>,
  setImagesExist: Dispatch<SetStateAction<boolean>>,
  setImages: Dispatch<SetStateAction<File[]>>,
  setCaption: Dispatch<SetStateAction<string>>,
  setMention: Dispatch<SetStateAction<string>>
) => {
  setStage(1);
  setImagesExist(true);
  setImages([]);
  setCaption("");
  setMention("");
};
