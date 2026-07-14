import { motion } from "framer-motion";
import { HiOutlinePhotograph, HiOutlineTrash } from "react-icons/hi";

const ImagePreview = ({
  images = [],
  onRemove,
}) => {
  if (!images.length) {
    return (
      <div className="flex h-64 w-full flex-col items-center justify-center rounded-[30px] border-2 border-dashed border-slate-300 bg-white/70 backdrop-blur-xl">
        <HiOutlinePhotograph
          size={60}
          className="text-slate-300"
        />

        <h3 className="mt-5 text-xl font-bold text-slate-700">
          No Images Selected
        </h3>

        <p className="mt-2 text-slate-500">
          Uploaded images will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {images.map((image, index) => {
        const src =
          typeof image === "string"
            ? image
            : URL.createObjectURL(image);

        return (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            whileHover={{
              y: -8,
            }}
            className="group relative overflow-hidden rounded-[28px] border border-white/60 bg-white shadow-xl"
          >
            <img
              src={src}
              alt={`preview-${index}`}
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

            <button
              type="button"
              onClick={() => onRemove(index)}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-500 text-white shadow-lg transition hover:scale-110"
            >
              <HiOutlineTrash size={22} />
            </button>

            <div className="absolute bottom-0 left-0 right-0 p-5 text-white opacity-0 transition duration-300 group-hover:opacity-100">
              <p className="truncate text-sm font-semibold">
                {typeof image === "string"
                  ? image.split("/").pop()
                  : image.name}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default ImagePreview;