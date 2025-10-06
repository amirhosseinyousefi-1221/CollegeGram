import React, { type SetStateAction } from "react";
import remove from "@/Assets/Images/removeUploadedPhoto.svg";
import camera from "@/Assets/Images/camera.svg";
const EditPhotoUploader = ({
  setImages,
  images,
  setUrl,
  url,
  setimagesExist,
}: {
  setImages: React.Dispatch<SetStateAction<File[]>>;
  setimagesExist: React.Dispatch<SetStateAction<boolean>>;
  images: File[];
  url: string[];
  setUrl: React.Dispatch<SetStateAction<string[]>>;
}) => {
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    setImages((prev) => [...prev, ...Array.from(files)]);
    setimagesExist(true);
    e.target.value = "";
  };

  const handleRemove = (index: number) => {
    setImages((prev) => [...prev].filter((_, i) => index !== i));
  };
  const handleRemoveUrl = (index: number) => {
    setUrl((prev) => [...prev].filter((_, i) => index !== i));
  };

  return (
    <div className="photo-uploader">
      <div className="grid grid-cols-3 gap-4 mt-4 [direction:rtl]">
        <label className="relative w-28 h-28 rounded-full border border-[#ffa45a]/40 overflow-hidden hover:cursor-pointer grid place-items-center">
          <img
            src={camera}
            alt="Add photo"
            className="w-10 h-10 pointer-events-none"
          />
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
        </label>
        {url.map((url, index) => (
          <div
            key={index}
            className="relative w-28 h-28 rounded overflow-hidden"
          >
            <img
              src={url}
              alt={`preview-${index}`}
              className="w-full h-full object-cover rounded-3xl"
            />
            <button
              type="button"
              onClick={() => handleRemoveUrl(index)}
              className="absolute top-1 left-1 bg-white/80 rounded-full"
            >
              <img src={remove} alt="remove" className="w-6 h-6" />
            </button>
          </div>
        ))}
        {images.map((file, index) => (
          <div
            key={index}
            className="relative w-28 h-28 rounded overflow-hidden"
          >
            <img
              src={URL.createObjectURL(file)}
              alt={`preview-${index}`}
              className="w-full h-full object-cover rounded-3xl"
            />
            <button
              type="button"
              onClick={() => handleRemove(index)}
              className="absolute top-1 left-1 bg-white/80 rounded-full"
            >
              <img src={remove} alt="remove" className="w-6 h-6" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditPhotoUploader;
