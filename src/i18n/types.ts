export interface LocaleStrings {
  // Meta
  siteTitle: string;
  siteDescription: string;

  // Navigation
  nav: {
    capabilities: string;
    products: string;
    facility: string;
    process: string;
    contact: string;
    langSwitch: string;
  };

  // Hero
  hero: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    locationBadge: string;
  };

  // Tags
  tags: string[];

  // Who We Serve
  serve: {
    eyebrow: string;
    sectionTitle: string;
    brandsTitle: string;
    brandsDescription: string;
    brandsPoints: string[];
    brandsCta: string;
    consumersTitle: string;
    consumersDescription: string;
    consumersPoints: string[];
    consumersCta: string;
  };

  // Products
  products: {
    eyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    categories: { name: string; description: string }[];
  };

  // Manufacturing
  manufacturing: {
    eyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    steps: { title: string; description: string }[];
  };

  // Facility
  facility: {
    eyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    galleryLabels: string[];
    placeholderNote: string;
  };

  // Process
  process: {
    eyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    steps: { title: string; description: string }[];
  };

  // Brand Vision
  vision: {
    eyebrow: string;
    sectionTitle: string;
    description: string;
    cta: string;
    ctaNote: string;
  };

  // Contact
  contact: {
    eyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    freeSampling: { title: string; description: string };
    response: { title: string; description: string };
    shipping: { title: string; description: string };
    form: {
      company: string;
      country: string;
      productType: string;
      quantity: string;
      email: string;
      message: string;
      submit: string;
      submitSent: string;
      sending: string;
      errorMsg: string;
      followUp: string;
      sendAnother: string;
    };
  };

  // Footer
  footer: {
    tagline: string;
    location: string;
    email: string;
    copyright: string;
    subtitle: string;
  };
}
