import React, { useState } from "react";

export default function ImageCompress() {
  const [originalFile, setOriginalFile] = useState(null);
  const [originalImage, setOriginalImage] = useState(null);
  const [compressedImage, setCompressedImage] = useState(null);

  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);

  const [targetSize, setTargetSize] = useState(200); // KB
  const [loading, setLoading] = useState(false);

  /* 📤 Upload */
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setOriginalFile(file);
    setOriginalSize((file.size / 1024).toFixed(2));
    setOriginalImage(URL.createObjectURL(file));
    setCompressedImage(null);
  };

  /* 🔧 Compress to Target Size */
  const compressToTargetSize = () => {
    if (!originalImage || !originalFile) return;

    setLoading(true);

    const img = new Image();
    img.src = originalImage;

    img.onload = async () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      let quality = 0.95;
      let blob = null;

      // 🔁 Reduce quality until target size reached
      while (quality > 0.05) {
        blob = await new Promise((resolve) =>
          canvas.toBlob(
            resolve,
            "image/jpeg",
            quality
          )
        );

        if (blob.size / 1024 <= targetSize) break;
        quality -= 0.05;
      }

      setCompressedSize((blob.size / 1024).toFixed(2));
      setCompressedImage(URL.createObjectURL(blob));
      setLoading(false);
    };
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-2">Image Compression Tool</h2>
        <p className="text-gray-400 mb-10">
          Compress images to a specific file size without changing dimensions.
        </p>

        {/* Upload Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
          <label className="block border-2 border-dashed border-gray-700 rounded-lg p-6 text-center cursor-pointer hover:border-gray-500 transition">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
            />
            <p className="text-gray-400">
              {originalFile ? originalFile.name : "Click to upload image"}
            </p>
          </label>

          {/* Target Size */}
          <div className="mt-6">
            <label className="text-sm text-gray-400">
              Target Compress Size (KB)
            </label>
            <input
              type="number"
              min="20"
              value={targetSize}
              onChange={(e) => setTargetSize(e.target.value)}
              className="mt-2 w-full bg-black border border-gray-700 p-2 rounded"
            />
          </div>

          <button
            onClick={compressToTargetSize}
            disabled={loading}
            className="mt-6 bg-white text-black px-6 py-2 rounded font-semibold disabled:opacity-50"
          >
            {loading ? "Compressing..." : "Compress Image"}
          </button>
        </div>

        {/* Loading Animation */}
        {loading && (
          <div className="flex justify-center items-center mb-8">
            <div className="w-10 h-10 border-4 border-gray-600 border-t-white rounded-full animate-spin"></div>
            <span className="ml-4 text-gray-400">
              Optimizing image quality...
            </span>
          </div>
        )}

        {/* Preview */}
        {originalImage && (
          <div className="grid md:grid-cols-2 gap-8">

            {/* Original */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold mb-2">Original Image</h3>
              <img src={originalImage} alt="Original" className="rounded mb-3" />
              <p className="text-sm text-gray-400">
                Size: {originalSize} KB
              </p>
            </div>

            {/* Compressed */}
            {compressedImage && (
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <h3 className="font-semibold mb-2">Compressed Image</h3>
                <img src={compressedImage} alt="Compressed" className="rounded mb-3" />
                <p className="text-sm text-gray-400">
                  Size: {compressedSize} KB
                </p>

                <a
                  href={compressedImage}
                  download="compressed-image.jpg"
                  className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded"
                >
                  Download
                </a>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
