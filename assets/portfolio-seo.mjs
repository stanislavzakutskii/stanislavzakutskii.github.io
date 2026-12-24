// Shared metadata for client-side Framer navigation; static HTML contains the same fields.
export const pages = {
  "/": {
    "title": "Stanislav Zakutskii",
    "shareTitle": "Stanislav Zakutskii | Product Designer & UX/UI Designer",
    "description": "Stanislav Zakutskii is a product designer with four years of UX/UI experience in financial platforms, mobile apps and AI-assisted SaaS. View his portfolio.",
    "socialImage": {
      "url": "https://stanislavzakutskii.com/assets/images/portfolio-social-preview.png",
      "type": "image/png",
      "width": 1200,
      "height": 630,
      "alt": "Stanislav Zakutskii portfolio"
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://stanislavzakutskii.com/#website",
          "url": "https://stanislavzakutskii.com/",
          "name": "Stanislav Zakutskii",
          "inLanguage": "en",
          "publisher": {
            "@id": "https://stanislavzakutskii.com/#person"
          },
          "about": {
            "@id": "https://stanislavzakutskii.com/#person"
          }
        },
        {
          "@type": "WebPage",
          "@id": "https://stanislavzakutskii.com/#home",
          "url": "https://stanislavzakutskii.com/",
          "name": "Stanislav Zakutskii",
          "description": "Stanislav Zakutskii is a product designer with four years of UX/UI experience in financial platforms, mobile apps and AI-assisted SaaS. View his portfolio.",
          "inLanguage": "en",
          "isPartOf": {
            "@id": "https://stanislavzakutskii.com/#website"
          },
          "mainEntity": {
            "@id": "https://stanislavzakutskii.com/#person"
          }
        },
        {
          "@type": "Person",
          "@id": "https://stanislavzakutskii.com/#person",
          "name": "Stanislav Zakutskii",
          "url": "https://stanislavzakutskii.com/about/",
          "jobTitle": "Product Designer",
          "description": "Product designer with four years of experience designing digital products, including financial platforms, mobile apps, and AI-assisted workflows.",
          "image": {
            "@type": "ImageObject",
            "url": "https://stanislavzakutskii.com/assets/images/optimized/stanislav-portrait-3f0734aaff56-1200.webp",
            "width": 1200,
            "height": 1200
          },
          "knowsAbout": [
            "Product design",
            "User experience design",
            "User interface design",
            "B2B SaaS",
            "Financial software",
            "Mobile app design",
            "AI-assisted workflows",
            "Design systems"
          ],
          "sameAs": [
            "https://www.linkedin.com/in/stanislavzakutskii/",
            "https://github.com/stanislavzakutskii"
          ],
          "mainEntityOfPage": {
            "@id": "https://stanislavzakutskii.com/about/#profile"
          }
        }
      ]
    }
  },
  "/about": {
    "title": "About Stanislav Zakutskii | Product & UX/UI Designer",
    "shareTitle": "About Stanislav Zakutskii | Product & UX/UI Designer",
    "description": "Product designer with four years of experience at CorpIn, TagniFi and GOFOXDESIGN, designing SaaS dashboards, financial workflows and mobile applications.",
    "socialImage": {
      "url": "https://stanislavzakutskii.com/assets/images/portfolio-social-preview.png",
      "type": "image/png",
      "width": 1200,
      "height": 630,
      "alt": "Stanislav Zakutskii portfolio"
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfilePage",
          "@id": "https://stanislavzakutskii.com/about/#profile",
          "url": "https://stanislavzakutskii.com/about/",
          "name": "About Stanislav Zakutskii | Product & UX/UI Designer",
          "description": "Product designer with four years of experience at CorpIn, TagniFi and GOFOXDESIGN, designing SaaS dashboards, financial workflows and mobile applications.",
          "inLanguage": "en",
          "isPartOf": {
            "@id": "https://stanislavzakutskii.com/#website"
          },
          "mainEntity": {
            "@id": "https://stanislavzakutskii.com/#person"
          }
        },
        {
          "@type": "Person",
          "@id": "https://stanislavzakutskii.com/#person",
          "name": "Stanislav Zakutskii",
          "url": "https://stanislavzakutskii.com/about/",
          "jobTitle": "Product Designer",
          "description": "Product designer with four years of experience designing digital products, including financial platforms, mobile apps, and AI-assisted workflows.",
          "image": {
            "@type": "ImageObject",
            "url": "https://stanislavzakutskii.com/assets/images/optimized/stanislav-portrait-3f0734aaff56-1200.webp",
            "width": 1200,
            "height": 1200
          },
          "knowsAbout": [
            "Product design",
            "User experience design",
            "User interface design",
            "B2B SaaS",
            "Financial software",
            "Mobile app design",
            "AI-assisted workflows",
            "Design systems"
          ],
          "sameAs": [
            "https://www.linkedin.com/in/stanislavzakutskii/",
            "https://github.com/stanislavzakutskii"
          ],
          "mainEntityOfPage": {
            "@id": "https://stanislavzakutskii.com/about/#profile"
          }
        }
      ]
    }
  },
  "/work": {
    "title": "Product & UX/UI Design Portfolio | Stanislav Zakutskii",
    "shareTitle": "Product & UX/UI Design Portfolio | Stanislav Zakutskii",
    "description": "Explore product design case studies in financial analysis, mobile trading and AI-assisted content creation: TagniFi, Tag Markets and Adify.",
    "socialImage": {
      "url": "https://stanislavzakutskii.com/assets/images/portfolio-social-preview.png",
      "type": "image/png",
      "width": 1200,
      "height": 630,
      "alt": "Stanislav Zakutskii portfolio"
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": "https://stanislavzakutskii.com/work/#work",
          "url": "https://stanislavzakutskii.com/work/",
          "name": "Selected product design case studies",
          "description": "Explore product design case studies in financial analysis, mobile trading and AI-assisted content creation: TagniFi, Tag Markets and Adify.",
          "inLanguage": "en",
          "isPartOf": {
            "@id": "https://stanislavzakutskii.com/#website"
          },
          "about": {
            "@id": "https://stanislavzakutskii.com/#person"
          },
          "breadcrumb": {
            "@id": "https://stanislavzakutskii.com/work/#breadcrumbs"
          },
          "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": 3,
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "TagniFi",
                "url": "https://stanislavzakutskii.com/work/tagnifi/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Tag Markets",
                "url": "https://stanislavzakutskii.com/work/tagmarkets/"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Adify",
                "url": "https://stanislavzakutskii.com/work/adify/"
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://stanislavzakutskii.com/work/#breadcrumbs",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://stanislavzakutskii.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Work",
              "item": "https://stanislavzakutskii.com/work/"
            }
          ]
        },
        {
          "@type": "Person",
          "@id": "https://stanislavzakutskii.com/#person",
          "name": "Stanislav Zakutskii",
          "url": "https://stanislavzakutskii.com/about/",
          "jobTitle": "Product Designer",
          "description": "Product designer with four years of experience designing digital products, including financial platforms, mobile apps, and AI-assisted workflows.",
          "image": {
            "@type": "ImageObject",
            "url": "https://stanislavzakutskii.com/assets/images/optimized/stanislav-portrait-3f0734aaff56-1200.webp",
            "width": 1200,
            "height": 1200
          },
          "knowsAbout": [
            "Product design",
            "User experience design",
            "User interface design",
            "B2B SaaS",
            "Financial software",
            "Mobile app design",
            "AI-assisted workflows",
            "Design systems"
          ],
          "sameAs": [
            "https://www.linkedin.com/in/stanislavzakutskii/",
            "https://github.com/stanislavzakutskii"
          ],
          "mainEntityOfPage": {
            "@id": "https://stanislavzakutskii.com/about/#profile"
          }
        }
      ]
    }
  },
  "/work/tagnifi": {
    "title": "TagniFi Financial Platform UX/UI Redesign | Stanislav Zakutskii",
    "shareTitle": "TagniFi Financial Platform UX/UI Redesign | Stanislav Zakutskii",
    "description": "See how I redesigned TagniFi’s financial analysis platform, from dashboards and AI-assisted financial statement mapping to Excel exports and deal tracking.",
    "socialImage": {
      "url": "https://stanislavzakutskii.com/assets/images/portfolio-social-preview.png",
      "type": "image/png",
      "width": 1200,
      "height": 630,
      "alt": "Stanislav Zakutskii portfolio"
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "@id": "https://stanislavzakutskii.com/work/tagnifi/#case-study",
          "name": "TagniFi",
          "headline": "TagniFi Financial Platform UX/UI Redesign",
          "description": "See how I redesigned TagniFi’s financial analysis platform, from dashboards and AI-assisted financial statement mapping to Excel exports and deal tracking.",
          "url": "https://stanislavzakutskii.com/work/tagnifi/",
          "image": {
            "@type": "ImageObject",
            "url": "https://stanislavzakutskii.com/assets/images/optimized/tagnifi-cover-6500-a6c877c8e9d9-1200.webp",
            "width": 1200,
            "height": 923
          },
          "author": {
            "@id": "https://stanislavzakutskii.com/#person"
          },
          "inLanguage": "en",
          "genre": "Product design case study",
          "isPartOf": {
            "@id": "https://stanislavzakutskii.com/work/#work"
          },
          "about": [
            {
              "@type": "Thing",
              "name": "Financial analysis"
            },
            {
              "@type": "Thing",
              "name": "B2B SaaS"
            },
            {
              "@type": "Thing",
              "name": "Dashboard design"
            },
            {
              "@type": "Thing",
              "name": "AI-assisted financial workflows"
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://stanislavzakutskii.com/work/tagnifi/#breadcrumbs",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://stanislavzakutskii.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Work",
              "item": "https://stanislavzakutskii.com/work/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "TagniFi",
              "item": "https://stanislavzakutskii.com/work/tagnifi/"
            }
          ]
        },
        {
          "@type": "Person",
          "@id": "https://stanislavzakutskii.com/#person",
          "name": "Stanislav Zakutskii",
          "url": "https://stanislavzakutskii.com/about/",
          "jobTitle": "Product Designer",
          "description": "Product designer with four years of experience designing digital products, including financial platforms, mobile apps, and AI-assisted workflows.",
          "image": {
            "@type": "ImageObject",
            "url": "https://stanislavzakutskii.com/assets/images/optimized/stanislav-portrait-3f0734aaff56-1200.webp",
            "width": 1200,
            "height": 1200
          },
          "knowsAbout": [
            "Product design",
            "User experience design",
            "User interface design",
            "B2B SaaS",
            "Financial software",
            "Mobile app design",
            "AI-assisted workflows",
            "Design systems"
          ],
          "sameAs": [
            "https://www.linkedin.com/in/stanislavzakutskii/",
            "https://github.com/stanislavzakutskii"
          ],
          "mainEntityOfPage": {
            "@id": "https://stanislavzakutskii.com/about/#profile"
          }
        }
      ]
    }
  },
  "/work/tagmarkets": {
    "title": "Tag Markets Trading App Product Design | Stanislav Zakutskii",
    "shareTitle": "Tag Markets Trading App Product Design | Stanislav Zakutskii",
    "description": "Explore my mobile trading app design for Tag Markets, including cross-device workflows, transfers, education and Face ID sign-in.",
    "socialImage": {
      "url": "https://stanislavzakutskii.com/assets/images/portfolio-social-preview.png",
      "type": "image/png",
      "width": 1200,
      "height": 630,
      "alt": "Stanislav Zakutskii portfolio"
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "@id": "https://stanislavzakutskii.com/work/tagmarkets/#case-study",
          "name": "Tag Markets",
          "headline": "Tag Markets Trading App Product Design",
          "description": "Explore my mobile trading app design for Tag Markets, including cross-device workflows, transfers, education and Face ID sign-in.",
          "url": "https://stanislavzakutskii.com/work/tagmarkets/",
          "image": {
            "@type": "ImageObject",
            "url": "https://stanislavzakutskii.com/assets/images/optimized/tag-markets-hero-6000-8cab97370615-1200.webp",
            "width": 1200,
            "height": 900
          },
          "author": {
            "@id": "https://stanislavzakutskii.com/#person"
          },
          "inLanguage": "en",
          "genre": "Product design case study",
          "isPartOf": {
            "@id": "https://stanislavzakutskii.com/work/#work"
          },
          "about": [
            {
              "@type": "Thing",
              "name": "Mobile app design"
            },
            {
              "@type": "Thing",
              "name": "Financial technology"
            },
            {
              "@type": "Thing",
              "name": "Trading platform design"
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://stanislavzakutskii.com/work/tagmarkets/#breadcrumbs",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://stanislavzakutskii.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Work",
              "item": "https://stanislavzakutskii.com/work/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Tag Markets",
              "item": "https://stanislavzakutskii.com/work/tagmarkets/"
            }
          ]
        },
        {
          "@type": "Person",
          "@id": "https://stanislavzakutskii.com/#person",
          "name": "Stanislav Zakutskii",
          "url": "https://stanislavzakutskii.com/about/",
          "jobTitle": "Product Designer",
          "description": "Product designer with four years of experience designing digital products, including financial platforms, mobile apps, and AI-assisted workflows.",
          "image": {
            "@type": "ImageObject",
            "url": "https://stanislavzakutskii.com/assets/images/optimized/stanislav-portrait-3f0734aaff56-1200.webp",
            "width": 1200,
            "height": 1200
          },
          "knowsAbout": [
            "Product design",
            "User experience design",
            "User interface design",
            "B2B SaaS",
            "Financial software",
            "Mobile app design",
            "AI-assisted workflows",
            "Design systems"
          ],
          "sameAs": [
            "https://www.linkedin.com/in/stanislavzakutskii/",
            "https://github.com/stanislavzakutskii"
          ],
          "mainEntityOfPage": {
            "@id": "https://stanislavzakutskii.com/about/#profile"
          }
        }
      ]
    }
  },
  "/work/adify": {
    "title": "Adify AI Marketing Platform UX/UI Design | Stanislav Zakutskii",
    "shareTitle": "Adify AI Marketing Platform UX/UI Design | Stanislav Zakutskii",
    "description": "See how I designed Adify’s e-commerce marketing workspace, combining catalog imports, campaign projects and an AI-assisted text editor.",
    "socialImage": {
      "url": "https://stanislavzakutskii.com/assets/images/projects/adify.png",
      "type": "image/png",
      "width": 1800,
      "height": 1200,
      "alt": "Adify product design case study"
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "@id": "https://stanislavzakutskii.com/work/adify/#case-study",
          "name": "Adify",
          "headline": "Adify AI Marketing Platform UX/UI Design",
          "description": "See how I designed Adify’s e-commerce marketing workspace, combining catalog imports, campaign projects and an AI-assisted text editor.",
          "url": "https://stanislavzakutskii.com/work/adify/",
          "image": {
            "@type": "ImageObject",
            "url": "https://stanislavzakutskii.com/assets/images/optimized/adify-result-2-original-bea06c961f58-1200.webp",
            "width": 1200,
            "height": 900
          },
          "author": {
            "@id": "https://stanislavzakutskii.com/#person"
          },
          "inLanguage": "en",
          "genre": "Product design case study",
          "isPartOf": {
            "@id": "https://stanislavzakutskii.com/work/#work"
          },
          "about": [
            {
              "@type": "Thing",
              "name": "E-commerce"
            },
            {
              "@type": "Thing",
              "name": "AI-assisted content creation"
            },
            {
              "@type": "Thing",
              "name": "B2B SaaS"
            },
            {
              "@type": "Thing",
              "name": "Product design"
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://stanislavzakutskii.com/work/adify/#breadcrumbs",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://stanislavzakutskii.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Work",
              "item": "https://stanislavzakutskii.com/work/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Adify",
              "item": "https://stanislavzakutskii.com/work/adify/"
            }
          ]
        },
        {
          "@type": "Person",
          "@id": "https://stanislavzakutskii.com/#person",
          "name": "Stanislav Zakutskii",
          "url": "https://stanislavzakutskii.com/about/",
          "jobTitle": "Product Designer",
          "description": "Product designer with four years of experience designing digital products, including financial platforms, mobile apps, and AI-assisted workflows.",
          "image": {
            "@type": "ImageObject",
            "url": "https://stanislavzakutskii.com/assets/images/optimized/stanislav-portrait-3f0734aaff56-1200.webp",
            "width": 1200,
            "height": 1200
          },
          "knowsAbout": [
            "Product design",
            "User experience design",
            "User interface design",
            "B2B SaaS",
            "Financial software",
            "Mobile app design",
            "AI-assisted workflows",
            "Design systems"
          ],
          "sameAs": [
            "https://www.linkedin.com/in/stanislavzakutskii/",
            "https://github.com/stanislavzakutskii"
          ],
          "mainEntityOfPage": {
            "@id": "https://stanislavzakutskii.com/about/#profile"
          }
        }
      ]
    }
  }
};
const site = 'https://stanislavzakutskii.com';
const socialImage = site+'/assets/images/portfolio-social-preview.png';
export function currentSEOPath() {
  if(typeof location==='undefined') return '';
  return location.pathname.replace(/\.html$/,'').replace(/\/index$/,'').replace(/\/$/,'') || '/';
}
export function updatePortfolioHead(path) {
  const page=pages[path], head=document.head;
  function meta(attr,key,content){
    let el=head.querySelector('meta['+attr+'="'+key+'"]');
    if(!el){el=document.createElement('meta');el.setAttribute(attr,key);head.append(el);}
    if(el.content!==content)el.content=content;
  }
  let schema=head.querySelector('#portfolio-schema');
  if(!page){schema?.remove();meta('name','robots','noindex, follow');return;}
  const url=site+path+(path==='/'?'':'/');
  document.title=page.title;
  let canonical=head.querySelector('link[rel="canonical"]');
  if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';head.append(canonical);}
  canonical.href=url;
  meta('name','robots','index, follow, max-image-preview:large');meta('name','description',page.description);
  const image=page.socialImage;
  for(const [key,value] of Object.entries({title:page.shareTitle,description:page.description,url,image:image.url,'image:alt':image.alt})){
    meta('property','og:'+key,value);meta('name','twitter:'+key,value);
  }
  meta('property','og:image:type',image.type);meta('property','og:image:width',String(image.width));meta('property','og:image:height',String(image.height));
  meta('name','twitter:card','summary_large_image');
  if(!schema){schema=document.createElement('script');schema.id='portfolio-schema';schema.type='application/ld+json';head.append(schema);}
  schema.textContent=JSON.stringify(page.schema);
}
