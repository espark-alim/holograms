import Photo from "../models/photoModel.js";

export const uploadPhotos = async (req, res) => {
  try {
    if (!req.files?.length) {
      return res.status(400).json({ success: false, message: "No files uploaded." });
    }

    const uploaded_photos = req.files.map((file, index) => {
      const photo_id = Date.now() + index; // simple unique id
      const photo_url = `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;

      const photo = new Photo({
        photo_id,
        filename: file.filename,
        photo_url,
      });

      photo.save(); // save to DB
      return photo;
    });

    res.json({ success: true, uploaded_photos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error uploading photos." });
  }
};

export const getAllPhotos = async (req, res) => {
  try {
    const photos = await Photo.find();
    res.json({ success: true, photos });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching photos." });
  }
};

export const getPhotoById = async (req, res) => {
  try {
    const photo = await Photo.findOne({ photo_id: req.params.id });
    if (!photo) return res.status(404).json({ success: false, message: "Photo not found." });
    res.json({ success: true, photo });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching photo." });
  }
};

export const updatePhoto = async (req, res) => {
  try {
    const photo = await Photo.findOne({ photo_id: req.params.id });
    if (!photo) return res.status(404).json({ success: false, message: "Photo not found." });

    if (req.file) {
      photo.filename = req.file.filename;
      photo.photo_url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }

    await photo.save();
    res.json({ success: true, photo });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error updating photo." });
  }
};

export const deletePhoto = async (req, res) => {
  try {
    const photo = await Photo.findOne({ photo_id: req.params.id });
    if (!photo) return res.status(404).json({ success: false, message: "Photo not found." });

    await Photo.deleteOne({ photo_id: req.params.id });
    res.json({ success: true, message: "Photo deleted." });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting photo." });
  }
};
