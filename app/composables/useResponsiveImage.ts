/**
 * Attributs responsive (src, srcset, sizes) générés par @nuxt/image,
 * pour les composants qui n'utilisent pas <NuxtImg> (ex : <v-img> de Vuetify).
 */
export const useResponsiveImage = () => {
  const image = useImage();

  return (src: string, sizes = "xs:100vw md:50vw lg:600px") => {
    const responsive = image.getSizes(src, {
      sizes,
      modifiers: { format: "webp", quality: 85 },
    });

    return {
      src: responsive.src,
      srcset: responsive.srcset,
      sizes: responsive.sizes,
    };
  };
};
