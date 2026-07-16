import { useRef } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineCloudUpload,
  HiOutlinePhotograph,
} from "react-icons/hi";

const FileUpload = ({
  label = "Upload Images",
  accept = "image/*",
  multiple = true,
  onChange,
  className = "",
}) => {
  const inputRef = useRef(null);

  const openPicker = () => {
    inputRef.current?.click();
  };

  const handleFiles = (e) => {
    if (onChange) {
      onChange(Array.from(e.target.files));
    }
  };

  return (
    <div className={className}>
      <label className="mb-3 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <motion.div
        whileHover={{
          scale: 1.01,
        }}
        whileTap={{
          scale: 0.99,
        }}
        onClick={openPicker}
        className="group cursor-pointer rounded-[30px] border-2 border-dashed border-indigo-200 bg-white/80 p-10 backdrop-blur-3xl transition-all duration-300 hover:border-indigo-500 hover:bg-indigo-50/40"
      >
        <input
          ref={inputRef}
          type="file"
          hidden
          accept={accept}
          multiple={multiple}
          onChange={handleFiles}
        />

        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-xl shadow-indigo-500/30 transition duration-300 group-hover:scale-110">
            <HiOutlineCloudUpload size={46} />
          </div>

          <h2 className="mt-8 text-2xl font-bold text-slate-900">
            Click to Upload Images
          </h2>

          <p className="mt-4 max-w-md text-slate-500">
            Drag & drop files here or click to browse your device.
            Supported formats: JPG, PNG, JPEG.
          </p>

          <div className="mt-8 flex items-center gap-3 rounded-full bg-indigo-100 px-5 py-2 text-indigo-700">
            <HiOutlinePhotograph size={20} />

            <span className="font-semibold">
              Multiple Images Supported
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FileUpload;