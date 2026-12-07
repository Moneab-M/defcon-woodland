/**
 * @file Gallery.jsx
 * @description React component providing a Rooted-theme visual gallery,
 * parallax headers, backend-fetched images, and upload interface,
 * localized via LanguageContext.
 *
 * @author Mcgregor | Multilingual & Theme: DEFCON
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 */

import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "./Gallery.css";
import { usePageText } from "../context/LanguageContext";
import SectionAudioButton from "../Components/SectionAudioButton";
import DetailDialog from "../Components/DetailDialog";
import DetailTrigger from "../Components/DetailTrigger";
import ImageAudioButton from "../Components/ImageAudioButton";
import { useText } from "../i18n/useText";
import image1 from "../assets/woodland/image1.jpg";
import image2 from "../assets/woodland/image2.jpg";
import image3 from "../assets/woodland/image3.jpg";
import image4 from "../assets/woodland/image4.jpg";



const SHOWCASE_IMAGES = [image1, image2, image3, image4];

// Descriptions of the four inherited woodland photographs.
const SHOWCASE_DESCRIPTIONS = {
  "en": [
    "Slender tree trunks rise through golden autumn foliage. Fallen leaves carpet the forest floor around mossy rocks, stumps and fallen branches.",
    "A large, flat rock fills the foreground beside calm water. Tall grasses grow along the shoreline, beneath a grey, cloud-filled sky. Trees line the distant shore.",
    "A narrow woodland path winds between tree trunks. Exposed roots cross the path, and green moss covers the ground beside it. Branches frame the light farther along the trail.",
    "Evergreen branches fill the foreground between several tree trunks. Broken branches and dead wood form a tangled layer below, with glimpses of light through the trees."
  ],
  "fr": [
    "Des troncs élancés s’élèvent au milieu d’un feuillage doré d’automne. Les feuilles mortes tapissent le sol autour de rochers moussus, de souches et de branches tombées.",
    "Un grand rocher plat occupe le premier plan au bord d’une eau calme. De hautes herbes poussent sur la rive, sous un ciel gris chargé de nuages. Des arbres bordent la rive au loin.",
    "Un sentier étroit serpente entre les troncs. Des racines apparentes traversent le sentier, et de la mousse verte recouvre le sol sur les côtés. Des branches encadrent la lumière plus loin sur le sentier.",
    "Des branches de conifères occupent le premier plan entre plusieurs troncs. Des branches cassées et du bois mort forment un enchevêtrement au sol, avec des percées de lumière entre les arbres."
  ]
};
const CMS_ORIGIN = (import.meta.env.VITE_GALLERY_CMS_ORIGIN || "").replace(/\/+$/, "");
const GALLERY_IMAGES_URL = `${CMS_ORIGIN}/cms-api/v2/images/`;
const galleryPageSize = 20;

async function loadGalleryImages(signal) {
  const images = [];
  let resultCount;
  do {
    const { data } = await axios.get(GALLERY_IMAGES_URL, {
      signal,
      params: { fields: "*", limit: galleryPageSize, offset: images.length },
    });
    if (!Array.isArray(data?.items)) throw new Error("Invalid gallery response");
    if (!data.items.length) break;
    images.push(...data.items);
    resultCount = data.meta?.total_count;
  } while (Number.isSafeInteger(resultCount) && images.length < resultCount);
  return images.filter(image => {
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
    <p className="woodland-copy woodland-ink ">{unavailable}</p>
  );
}

function Gallery() {
  const { pageText, language } = usePageText("gallery");
  const captions = pageText.captions || [];
  const t = useText();
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const closePhoto = useCallback(() => setSelectedPhoto(null), []);
  const selectedCaption = selectedPhoto ? captions[selectedPhoto.index] || {} : null;
  const selectedDescription = selectedPhoto ? SHOWCASE_DESCRIPTIONS[language]?.[selectedPhoto.index] : null;

  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loadState, setLoadState] = useState("loading");
  const [uploadState, setUploadState] = useState(null);

  useEffect(() => {
    const request = new AbortController();
    loadGalleryImages(request.signal).then((items) => {
      setImages(items);
      setLoadState("ready");
    }).catch(() => {
      if (!request.signal.aborted) setLoadState("unavailable");
    });
    return () => request.abort();
  }, []);

  // === Upload to backend ===
  const handleFileChange = async (event) => {
    const files = Array.from(event.target.files || []);
    if (uploading || !files.length) return;

    setUploading(true);
    setUploadState(null);

    try {
      const formData = new FormData();
      files.forEach((file) => formData.append("file", file));

      const { status, data } = await axios.post(`${CMS_ORIGIN}/api/upload-gallery-image/`, formData);
      if (status !== 201 || data?.moderation !== "pending" || data.count !== files.length) {
        throw new Error("Invalid upload response");
      }
      setUploadState("uploadPending");
    } catch {
      setUploadState("uploadFailed");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  return (
    <div
      className="Gallery woodland-content min-h-screen woodland-page"
      data-cy="gallery-page"
    >
      {/* Misty Hero Header */}
      <section
        className="relative w-full bg-cover bg-center -mt-20 pt-28 pb-16 px-6 text-center"
        style={{ backgroundImage: `url(${image1})` }}
      >
        <div className="absolute inset-0 pointer-events-none woodland-photo-overlay" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="woodland-copy uppercase tracking-[0.22em] woodland-ink mb-2">
            {pageText.badge || "VISUAL ARCHIVE"}
          </p>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-tight woodland-ink">
            {pageText.title || "Gallery"}
          </h1>
          <p className="mt-4 woodland-copy woodland-ink max-w-2xl mx-auto">
            {pageText.subtitle}
          </p>
          {pageText.featuredPhotoNote && (
            <p className="mt-2 woodland-copy woodland-ink">{pageText.featuredPhotoNote}</p>
          )}
          {language !== "mic" && (
            <div className="mt-3 woodland-ink">
              <SectionAudioButton pageId="gallery" sectionId="intro" sectionTitle={pageText.title} tone="light" />
            </div>
          )}
        </div>
      </section>

      {/* Featured Woodland Photography Grid (Rooted Card Style) */}
      <section className="woodland-page py-16 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {captions.map((cap, idx) => {
            const src = SHOWCASE_IMAGES[idx];
            return (
              <div
                key={idx}
                className="group relative min-h-80 sm:min-h-96 flex flex-col justify-end rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-xl p-5"
              >
                <DetailTrigger
                  title={cap.title || cap.alt || `${pageText.title || "Gallery"} ${idx + 1}`}
                  data-cy={`gallery-photo-${idx + 1}`}
                  onClick={(event) => setSelectedPhoto({ index: idx, opener: event.currentTarget })}
                  className="absolute inset-0 w-full cursor-zoom-in rounded-2xl focus-visible:-outline-offset-4"
                >
                  <img
                    src={src}
                    alt={cap.alt || cap.title || ""}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </DetailTrigger>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="pointer-events-none relative z-10 woodland-photo-copy rounded-xl p-3">
                  <h2 className="text-xl font-normal woodland-ink">
                    {cap.title}
                  </h2>
                  <p className="woodland-copy woodland-ink mt-1">
                    {cap.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ADD IMAGE SECTION */}
      <section className="woodland-page py-12 px-6 text-center border-t border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-normal mb-2">
            {pageText.addImageTitle || "Add Your Own Image"}
          </h2>
          <p className="mb-6 woodland-copy woodland-ink ">
            {pageText.addImageSubtitle ||
              "Uploaded images are stored on the backend."}
          </p>

          <label className="inline-flex items-center justify-center rounded-full woodland-action woodland-upload-control px-6 py-2.5 cursor-pointer shadow transition">
            {uploading
              ? pageText.uploadingBtn || "Uploading…"
              : pageText.chooseImagesBtn || "Choose Image(s)"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              multiple
              disabled={uploading}
              className="sr-only"
              onChange={handleFileChange}
            />
          </label>
          {uploadState && (
            <p role={uploadState === "uploadFailed" ? "alert" : "status"} className="woodland-copy mt-3">
              {t(`gallery.${uploadState}`)}
            </p>
          )}
        </div>
      </section>

      {/* GALLERY GRID (Backend Uploaded Images) */}
      <section className="py-14 px-6 mx-auto max-w-6xl">
        <h2 className="text-2xl sm:text-3xl font-normal mb-6 text-center">
          {pageText.uploadedImagesTitle || "Uploaded Images"}
        </h2>

        {loadState === "loading" && <p role="status" className="woodland-copy text-center">{t("gallery.loadingPhotos")}</p>}
        {loadState === "unavailable" && <p role="status" className="woodland-copy text-center">{t("gallery.photosUnavailable")}</p>}
        {loadState === "ready" && (images.length === 0 ? (
          <p className="text-center woodland-copy woodland-ink">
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
                  className="overflow-hidden rounded-2xl shadow-sm woodland-surface border border-black/10 dark:border-white/10 p-3"
                >
                  <UploadedImage
                    key={src}
                    src={src}
                    alt={image.alt || image.description || image.title || fallbackAlt}
                    unavailable={pageText.imageUnavailable || pageText.noImagesFound}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </section>
      {selectedPhoto && (
        <DetailDialog
          dialogId="gallery-photo-dialog"
          opener={selectedPhoto.opener}
          onClose={closePhoto}
          closeLabel={t("common.tts.close")}
          title={selectedCaption?.title || selectedCaption?.alt || `${pageText.title || "Gallery"} ${selectedPhoto.index + 1}`}
          image={SHOWCASE_IMAGES[selectedPhoto.index]}
          imageAlt={selectedCaption?.alt || selectedCaption?.title || ""}
          largeImage
          imageUnavailable={pageText.imageUnavailable}
          paragraphs={[selectedDescription || selectedCaption?.subtitle]}
          note={pageText.featuredPhotoNote}
          narration={language !== "mic" && (
            <ImageAudioButton
              imageId={`gallery-${selectedPhoto.index + 1}`}
              imageTitle={selectedCaption?.title || selectedCaption?.alt || pageText.title}
              localReview
            />
          )}
        />
      )}
    </div>
  );
}

export default Gallery;
