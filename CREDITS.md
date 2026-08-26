# Credits & Licenses

Educave University Template uses the following third-party assets and libraries. Each component is licensed under the terms specified below.

---

## Table of Contents

1. [Libraries & Frameworks](#libraries--frameworks)
2. [Fonts](#fonts)
3. [Icons](#icons)
4. [Images](#images)
5. [License Summary](#license-summary)

---

## Libraries & Frameworks

### React
**Version:** 19.2.0
**License:** MIT License
**Copyright:** Facebook, Inc. and its affiliates
**Website:** https://react.dev
**Description:** A JavaScript library for building user interfaces

> Licensed under the MIT License. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.

---

### Vite
**Version:** 6.2.0
**License:** MIT License
**Copyright:** Evan You (https://github.com/yyx990803)
**Website:** https://vitejs.dev
**Description:** Next generation frontend tooling

> Licensed under the MIT License. See Vite repository for full license text.

---

### TypeScript
**Version:** 5.8.2
**License:** Apache License 2.0
**Copyright:** Microsoft Corporation
**Website:** https://www.typescriptlang.org
**Description:** TypeScript is a strongly typed programming language that builds on JavaScript

> Licensed under the Apache License 2.0. See TypeScript repository for full license text.

---

### Tailwind CSS
**Version:** 3.4.18
**License:** MIT License
**Copyright:** Adam Wathan, Jonathan Reinink, and Tailwind Labs contributors
**Website:** https://tailwindcss.com
**Description:** A utility-first CSS framework for rapidly building custom user interfaces

> Licensed under the MIT License. See Tailwind CSS repository for full license text.

---

### Autoprefixer
**Version:** 10.4.22
**License:** MIT License
**Copyright:** Andrey Sitnik (@ai)
**Website:** https://github.com/postcss/autoprefixer
**Description:** Parse CSS and add vendor prefixes to rules by Can I Use

> Licensed under the MIT License.

---

### PostCSS
**Version:** 8.5.6
**License:** MIT License
**Copyright:** Andrey Sitnik (@ai)
**Website:** https://postcss.org
**Description:** A tool for transforming CSS with JavaScript

> Licensed under the MIT License.

---

### lucide-react
**Version:** 0.554.0
**License:** ISC License
**Copyright:** Eric Fennis (https://ericfennis.com)
**Website:** https://lucide.dev
**Description:** Beautiful & consistent icon toolkit built on React

> Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted.

---

## Fonts

### DM Sans
**Copyright:** 2019-2024 Indian Type Foundry and Colophon Foundry
**License:** Open Font License (OFL) 1.1
**Website:** https://fonts.google.com/specimen/DM+Sans
**Usage:** Body text throughout the template

> This Font Software is licensed under the SIL Open Font License, Version 1.1. This license is available with a FAQ at: https://scripts.sil.org/OFL

**OFL Summary:**
- Free to use for personal and commercial projects
- Can be modified and embedded
- Can be distributed with your project
- Attribution is appreciated but not required

---

### Playfair Display
**Copyright:** 2017-2024, Copyright 2018 The Playfair Display Project Authors (https://github.com/clauseggers/Playfair-Display)
**License:** Open Font License (OFL) 1.1
**Website:** https://fonts.google.com/specimen/Playfair+Display
**Usage:** Headings and serif text throughout the template

> This Font Software is licensed under the SIL Open Font License, Version 1.1.

---

## Icons

### lucide-react Icon Set
**Total Icons Used:** 50+
**License:** ISC License
**Source:** https://lucide.dev/icons
**Usage:** UI icons throughout the template

Common icons used:
- `ChevronDown`, `ChevronRight`, `ChevronLeft`
- `Menu`, `X`, `Search`
- `Phone`, `Mail`, `MapPin`
- `Calendar`, `Clock`
- `BookOpen`, `GraduationCap`
- And 40+ more

**Permission:** Free to use for personal and commercial projects without attribution.

---

## Images

### Unsplash Images
**Total Used:** 38+ images in components
**License:** Unsplash License
**Website:** https://unsplash.com/license
**Usage:** Demo and placeholder images throughout components

#### Unsplash License Summary:

The Unsplash License grants you:

1. **Free to use:** No permission needed
2. **Free to modify:** Crop, resize, and edit
3. **Free to distribute:** In any product or medium
4. **Attribution:** Not required but appreciated

**Important:** Unsplash images are free to use in commercial templates. You can leave them in place or replace with your own images.

**Image Replacements:**
To replace demo images with your own:

1. Navigate to component files (e.g., `components/Hero.tsx`)
2. Find Unsplash URLs (format: `https://images.unsplash.com/photo-...`)
3. Replace with your local image paths from `/public` folder
4. Example: Replace `src="https://images.unsplash.com/..."` with `src="/campus-images/your-image.jpg"`

#### Sample Unsplash Images Used:

**Hero Section:**
- Campus shots, student life, academic buildings
- Photographers: Various (see image URLs for photo IDs)

**Program Pages:**
- Technology, business, arts, science, medical images
- All from Unsplash.com

**Team/Instructor Pages:**
- Professional headshots and portraits
- All from Unsplash.com

**Full Image Credit List:**
For detailed photographer credits and individual photo URLs, please see the inline comments in component files. Each Unsplash image URL contains the photo identifier that can be used to look up the photographer on Unsplash.

---

### Local Images
**Total:** 119 files in `/public` directory
**License:** Custom / Royalty-Free
**Source:** Various stock photography and custom graphics
**Usage:** Campus, gallery, achievements, and UI elements

**Folders:**
- `/public/achievement-images/` - Achievement badges and awards
- `/public/campus-images/` - Campus photography
- `/public/gallery-images/` - Gallery and showcase images
- `/public/home4-images/` - Homepage variant preview images
- `/public/home5-images/` - Homepage variant preview images
- `/public/landing/` - Marketing and preview images
- `/public/menu-previews/` - Navigation menu preview thumbnails
- `/public/team-images/` - Faculty and staff portraits
- `/public/textures/` - Background patterns and textures

**License:** These images are either custom-created or royalty-free stock images licensed for commercial use in this template. You are free to use them in your End Product or replace with your own images.

---

## License Summary

### You MAY:
- ✅ Use all listed assets in one End Product
- ✅ Modify and customize the template
- ✅ Use for commercial or personal projects
- ✅ Use for client projects (one license per End Product)

### You MAY NOT:
- ❌ Redistribute or resell the template
- ❌ Extract assets for use in other templates
- ❌ Claim ownership of third-party assets
- ❌ Remove or alter copyright notices

### Attribution Requirements:

**Required:** None (all assets are either MIT-licensed, OFL-licensed, or permissive enough to not require attribution)

**Appreciated (but not required):**
- Link to Unsplash for images in your project credits
- Link to lucide-react for icons
- Link to the template on ThemeForest

---

## Replacing Demo Content

### To Replace Images:

1. **Replace Unsplash images:**
   ```tsx
   // Find in components (e.g., Hero.tsx):
   <img src="https://images.unsplash.com/photo-..." />

   // Replace with local image:
   <img src="/your-folder/your-image.jpg" />
   ```

2. **Replace local images:**
   - Navigate to `/public` folder
   - Replace image files (keep same filenames or update references)
   - Maintain similar aspect ratios for best results

### To Replace Fonts:

Currently using Google Fonts. To use different fonts:

1. Update `index.html` (lines 9-13) to include new Google Fonts
2. Update `tailwind.config.js` (lines 38-40) font family names
3. Update CSS to apply new fonts

### To Replace Icons:

Currently using lucide-react. To use different icons:

1. Install alternative icon library
2. Replace icon imports in component files
3. Update icon component usage

---

## Support & Questions

For questions about asset licenses or usage:
- Contact via ThemeForest profile page
- See documentation at `/documentation/index.html`
- Review specific license terms at provided URLs

---

## Version Information

**Template Version:** 1.0.0
**Last Updated:** January 2025
**License:** ThemeForest Regular License

For full license terms, see [LICENSE](LICENSE) file in project root.

---

## External License Links

- [MIT License](https://opensource.org/licenses/MIT)
- [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)
- [SIL Open Font License 1.1](https://scripts.sil.org/OFL)
- [Unsplash License](https://unsplash.com/license)
- [ISC License](https://opensource.org/licenses/ISC)

---

*This credits file is part of the Educave University Template. All trademarks and registered trademarks are the property of their respective owners.*
