# DaisyXO Shopify Theme

<p align="center">
  <img src="./assets/shoppy-x-ray.svg" alt="DaisyXO theme logo" width="180">
</p>

DaisyXO is a custom Shopify 2.0 theme for a premium fashion and lifestyle brand. It combines soft glassmorphism, editorial layout choices, and a mobile-first structure to create a storefront that feels polished, modern, and easy to shop.

The idea behind the theme is simple: keep the experience luxurious without making it fragile, slow, or hard to edit.

## What’s included

- A floating glass header, footer, and cart drawer
- A homepage built from modular sections for hero, featured products, brand story, journal preview, and newsletter signup
- Premium product, collection, blog, article, search, cart, and contact layouts
- Reusable snippets for buttons, cards, icons, and shared UI pieces
- Shopify Theme Editor support for flexible content and layout updates

## Theme structure

```text
assets/      Static files such as CSS, JavaScript, and icons
blocks/      Reusable block components for flexible sections
config/      Theme settings and editor configuration
layout/      Global page wrappers
locales/     Translation files
sections/    Editable page sections
snippets/    Shared Liquid components
templates/   JSON and Liquid templates
```

## Getting started

### Requirements

- Shopify CLI
- A Shopify store or development store
- VS Code with the Shopify Liquid extension recommended

### Preview locally

```bash
shopify theme dev
```

### Push to Shopify

```bash
shopify theme push
```

## Customization notes

The theme is intended to be edited through the Shopify Theme Editor wherever possible. Most sections expose settings for copy, imagery, links, and layout choices, so you can adapt the storefront without touching code.

If you want to adjust the visual direction, start with:

- `assets/theme.css` for the glass system, spacing, and global UI rules
- `assets/animations.js` for lightweight motion
- `config/settings_schema.json` for global colors and typography
- `sections/` for homepage and template-specific layouts

## Contributing

Keep changes aligned with the existing direction: premium, minimal, and performant. Prefer reusable Liquid patterns, avoid unnecessary dependencies, and keep the storefront easy to maintain.

## License

This project is open-sourced under the [MIT License](./LICENSE.md).
