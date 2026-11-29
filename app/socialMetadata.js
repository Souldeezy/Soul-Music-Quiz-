const siteName = "Soul Music Quiz";

export function withSocialMetadata(metadata, path) {
  const title = typeof metadata.title === "string"
    ? `${metadata.title} | ${siteName}`
    : metadata.title.absolute;

  return {
    ...metadata,
    openGraph: {
      title,
      description: metadata.description,
      url: path,
      siteName,
      locale: "fr_FR",
      type: "website",
      images: [{ url: "/images/shared/logo-smq.png", width: 486, height: 486, alt: "Logo Soul Music Quiz" }],
    },
    twitter: {
      card: "summary",
      title,
      description: metadata.description,
      images: ["/images/shared/logo-smq.png"],
    },
  };
}
