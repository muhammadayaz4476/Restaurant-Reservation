const configureCloudinary = require("../config/cloudinary");

const uploadBufferToCloudinary = async (buffer, folder) => {
  const cloudinary = configureCloudinary();

  if (!cloudinary) {
    throw new Error("Cloudinary is not configured.");
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(result);
      }
    );

    stream.end(buffer);
  });
};

module.exports = uploadBufferToCloudinary;