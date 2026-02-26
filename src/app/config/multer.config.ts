import { CloudinaryStorage } from "multer-storage-cloudinary";
import { cloudinaryUpload } from "./cloudinary.config";
import multer from "multer";

const storage = new CloudinaryStorage({
  cloudinary: cloudinaryUpload,
  params: async (req: Request, file: any) => {
    const originalFilename = file.originalname;
    const extention = originalFilename.split(".").pop().toLowerCase();

    const fileNameWithoutExtention = originalFilename
      .split(".")
      .slice(0, -1)
      .join(".")
      .toLowerCase()
      .replace(/\s/g, "-")
      .replace(/[^a-zA-Z0-9]/g, ""); //My#file.jpg => my-file.jpg

    const uniqueName =
      Math.random().toString(36).substring(2) +
      "-" +
      Date.now() +
      "-" +
      fileNameWithoutExtention;

    const folder = extention === "pdf" ? "pdfs" : "images";

    return {
      folder: `ph-healtcare/${folder}`,
      public_id: uniqueName,
      resource_type: "auto",
    };
  },
});



export const multerUpload = multer({ storage });
