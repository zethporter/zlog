// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import catppuccin from "@catppuccin/starlight";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "Zeth Porter",
      favicon: "/favicon.ico",
      logo: {
        src: "./src/assets/charmander.png",
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/zethporter",
        },
        {
          icon: "x.com",
          label: "x.com",
          href: "https://x.com/zethwp",
        },
        {
          icon: "instagram",
          label: "Instagram",
          href: "https://instagram.com/zethporter",
        },
        {
          icon: "blueSky",
          label: "bluesky",
          href: "https://bsky.app/profile/zeth.lol",
        },
      ],
      sidebar: [
        //   {        //     label: "Guides",
        //     items: [
        //       // Each item here is one entry in the navigation menu.
        //       { label: "Example Guide", slug: "guides/example" },
        //     ],
        //   },
        //   {
        //     label: "Reference",
        //     autogenerate: { directory: "reference" },
        //   },
        {
          label: "Movie Reviews",
          autogenerate: { directory: "movie-reviews" },
        },
      ],
      plugins: [catppuccin()],
    }),
  ],
});
