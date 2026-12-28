<div align="center">
  <img src="./src/assets/images/karbonly.svg" />

  <br />

  <br />

# Calculate how much carbon footprint you have.

  <br/>

    Built with:

[![Astro](https://img.shields.io/badge/Astro-0f1712?style=for-the-badge&logo=astro&logoColor=75CA83)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-0f1712?style=for-the-badge&logo=typescript&logoColor=75CA83)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-0f1712?style=for-the-badge&logo=tailwindcss&logoColor=75CA83)](https://tailwindcss.com)
[![Bun](https://img.shields.io/badge/Bun-0f1712?style=for-the-badge&logo=bun&logoColor=75CA83)](https://bun.sh)

[live demo](https://jaydev-1510.github.io/karbonly/)

</div>

# What is this?

It is a carbon footprint calculator. You tell about your home, energy, travel, food and clothes data in a year and karbonly will tell:

- your CO2 footprint in tonnes per year
- how much trees would need to absorb that
- breakdown of footprint into categories and
- the biggest contributor for the footprint.

All calculated on your machine. No backed innvolved

# How does it calculate

Every field you enter is multiplied a by a factor e.g. 0.71 kg for each unit of electricity. then all the categories are added and divided by 1000 to get value in tonnes.

All the formulas and the factors with examples are mentioned in [Calculation.md](./calculations.md)

NOTE: These are estimated values so the result is a rough estimate and not a perfect exact measurement.

# Local development

This project uses Bun.

```
1. Clone the repo
2. Install the dependencies
3. bun run dev! # site live at localhost:4321
```

# Structure of the project

```
src/
 - assets/images # for image assets
 - components    # Astro components
 - data          # TS object regarding the fields
 - layouts       # layout templates
 - pages         # the main site pages
 - scripts       # external ts modules
 - styles        # css files
```

## Factors

All the factors are present in the [`./src/data/factors.ts`](./src/data/factors.ts) which the entire site depends on.

## Deployment

The astro config has a base /karbonly for the gh pages deployment. so keep that in mind

# License

This project is licensed under [MIT License](./LICENSE)

# Zine cover

![Zine](./assets/zine.png)