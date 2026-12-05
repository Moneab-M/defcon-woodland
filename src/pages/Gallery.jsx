/**
 * @file Gallery.jsx
 * @description React component providing a Rooted-theme visual gallery,
 * parallax headers, backend-fetched images, and upload interface,
 * localized via LanguageContext.
 *
 * @author Mcgregor | Multilingual & Theme: DEFCON
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 */

import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Gallery.css";
import { usePageText } from "../context/LanguageContext";
import SectionAudioButton from "../Components/SectionAudioButton";

import image1 from "../assets/woodland/image1.jpg";
import image2 from "../assets/woodland/image2.jpg";
import image3 from "../assets/woodland/image3.jpg";
import image4 from "../assets/woodland/image4.jpg";

const SHOWCASE_IMAGES = [image1, image2, image3, image4];
const CMS_ORIGIN = (import.meta.env.VITE_GALLERY_CMS_ORIGIN || "").replace(/\/+$/, "");
const GALLERY_IMAGES_URL = `${CMS_ORIGIN}/cms-api/v2/images/?fields=*`;

async function loadGalleryImages() {
  const { data } = await axios.get(GALLERY_IMAGES_URL);
  if (!Array.isArray(data?.items)) return [];
  return data.items.filter((image) => {
    const tags = image.meta?.tags ?? image.tags;
    return Array.isArray(tags) && tags.includes("gallery") && tags.includes("allowed");
  });
}

function getUploadedImageSrc(image) {
  const path = image.meta?.download_url;
  if (typeof path !== "string" || !path.trim()) return null;
  try {
    const base = CMS_ORIGIN || window.location.origin;
    const url = new URL(path, base);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (["127.0.0.1", "localhost", "[::1]"].includes(url.hostname)) {
      return new URL(url.pathname + url.search, base).href;
    }
    return url.href;
  } catch {
    return null;
  }
}

function UploadedImage({ src, alt, unavailable }) {
  const [failed, setFailed] = useState(false);
  return src && !failed ? (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-full h-52 object-cover rounded-xl transition-all duration-300 transform hover:scale-105"
    />
  ) : (
    <p className="text-sm text-neutral-600 dark:text-neutral-300">{unavailable}</p>
  );
}

function Gallery() {
  const { pageText, language } = usePageText("gallery");
  const captions = pageText.captions || [];

  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadGalleryImages().then((items) => {
      if (mounted) setImages(items);
    }).catch(() => {
      // The built-in gallery remains available when the CMS is offline.
    });
    return () => { mounted = false; };
  }, []);

  // === Upload to backend ===
  const handleFileChange = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    setUploading(true);

    try {
      const formData = new FormData();
      files.forEach((file) => formData.append("file", file));

      await axios.post(
        `${CMS_ORIGIN}/api/upload-gallery-image/`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setImages(await loadGalleryImages());
    } catch (error) {
      console.error("Image upload failed:", error);
    }

    setUploading(false);
    event.target.value = "";
  };

  return (
    <div
      className="Gallery min-h-screen bg-[#f4f6f4] text-neutral-900 dark:bg-[#0d0f0e] dark:text-neutral-100"
      data-cy="gallery-page"
    >
      {/* Misty Hero Header */}
      <section
        className="relative w-full bg-cover bg-center -mt-20 pt-28 pb-16 px-6 text-center"
        style={{ backgroundImage: `url(${image1})` }}
      >
        <div
          className="absolute inset-0 pointer-events-none hidden dark:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.75) 55%, rgba(10,12,11,1) 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none dark:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.75) 55%, rgba(238,241,238,1) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-700 mb-2">
            {pageText.badge || "VISUAL ARCHIVE"}
          </p>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-tight text-neutral-950">
            {pageText.title || "Gallery"}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-800 max-w-2xl mx-auto">
            {pageText.subtitle}
          </p>
          {pageText.featuredPhotoNote && (
            <p className="mt-2 text-xs text-neutral-700">{pageText.featuredPhotoNote}</p>
          )}
          {language !== "mic" && (
            <div className="mt-3 text-neutral-900">
              <SectionAudioButton pageId="gallery" sectionId="intro" sectionTitle={pageText.title} tone="light" />
            </div>
          )}
        </div>
      </section>

      {/* Featured Woodland Photography Grid (Rooted Card Style) */}
      <section className="bg-[#eef1ee] text-neutral-950 dark:bg-[#0a0c0b] dark:text-white py-16 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHOWCASE_IMAGES.map((src, idx) => {
            const cap = captions[idx] || {};
            return (
              <div
                key={idx}
                className="group relative h-80 sm:h-96 rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-xl"
              >
                <img
                  src={src}
                  alt={cap.alt || cap.title || ""}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <h2 className="text-xl font-medium text-white">
                    {cap.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-300 mt-1">
                    {cap.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ADD IMAGE SECTION */}
      <section className="bg-[#e6eae6] text-neutral-950 dark:bg-[#121513] dark:text-white py-12 px-6 text-center border-t border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-normal mb-2">
            {pageText.addImageTitle || "Add Your Own Image"}
          </h2>
          <p className="mb-6 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            {pageText.addImageSubtitle ||
              "Uploaded images are stored on the backend."}
          </p>

          <label className="inline-flex items-center justify-center rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-6 py-2.5 text-xs sm:text-sm font-medium cursor-pointer shadow transition">
            {uploading
              ? pageText.uploadingBtn || "Uploading…"
              : pageText.chooseImagesBtn || "Choose Image(s)"}
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
        </div>
      </section>

      {/* GALLERY GRID (Backend Uploaded Images) */}
      <section className="py-14 px-6 mx-auto max-w-6xl">
        <h2 className="text-2xl sm:text-3xl font-normal mb-6 text-center">
          {pageText.uploadedImagesTitle || "Uploaded Images"}
        </h2>

        {images.length === 0 ? (
          <p className="text-center text-sm text-neutral-500">
            {pageText.noImagesFound || "No images found."}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((image, index) => {
              const src = getUploadedImageSrc(image);
              const fallbackAlt = pageText.uploadedImageAlt?.replace("{n}", index + 1) || pageText.uploadedImagesTitle;
              return (
                <div
                  key={image.id ?? index}
                  className="overflow-hidden rounded-2xl shadow-sm bg-white dark:bg-[#151816] border border-black/10 dark:border-white/10 p-3"
                >
                  <UploadedImage
                    key={src}
                    src={src}
                    alt={image.alt || fallbackAlt}
                    unavailable={pageText.imageUnavailable || pageText.noImagesFound}
                  />
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default Gallery;
