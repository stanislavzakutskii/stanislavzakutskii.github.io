// Shared metadata for client-side Framer navigation; static HTML contains the same fields.
export const pages = {
  "/": {
    "title": "Stanislav Zakutskii",
    "shareTitle": "Stanislav Zakutskii | Product Designer",
    "description": "Explore product design projects by Stanislav Zakutskii: TagniFi, Tag Markets and Adify.",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://stanislavzakutskii.com/#website",
          "url": "https://stanislavzakutskii.com/",
          "name": "Stanislav Zakutskii",
          "publisher": {
            "@id": "https://stanislavzakutskii.com/#person"
          }
        },
        {
          "@type": "Person",
          "@id": "https://stanislavzakutskii.com/#person",
          "name": "Stanislav Zakutskii",
          "url": "https://stanislavzakutskii.com/about/",
          "jobTitle": "Product Designer",
          "sameAs": [
            "https://www.linkedin.com/in/stanislavzakutskii/",
            "https://github.com/stanislavzakutskii"
          ]
        }
      ]
    }
  },
  "/about": {
    "title": "About Stanislav Zakutskii | Product Designer",
    "shareTitle": "About Stanislav Zakutskii | Product Designer",
    "description": "Meet Stanislav Zakutskii and explore his product design experience at CorpIn, TagniFi and GOFOXDESIGN, from financial software to mobile apps.",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfilePage",
          "@id": "https://stanislavzakutskii.com/about#profile",
          "url": "https://stanislavzakutskii.com/about/",
          "name": "About Stanislav Zakutskii | Product Designer",
          "description": "Meet Stanislav Zakutskii and explore his product design experience at CorpIn, TagniFi and GOFOXDESIGN, from financial software to mobile apps.",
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
          "sameAs": [
            "https://www.linkedin.com/in/stanislavzakutskii/",
            "https://github.com/stanislavzakutskii"
          ]
        }
      ]
    }
  },
  "/work": {
    "title": "Product Design Case Studies | Stanislav Zakutskii",
    "shareTitle": "Product Design Case Studies | Stanislav Zakutskii",
    "description": "Explore three product design case studies: TagniFi financial workflows, mobile trading for Tag Markets and AI-assisted content creation for Adify.",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": "https://stanislavzakutskii.com/work#work",
          "url": "https://stanislavzakutskii.com/work/",
          "name": "Selected product design case studies",
          "breadcrumb": {
            "@id": "https://stanislavzakutskii.com/work#breadcrumbs"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://stanislavzakutskii.com/work#breadcrumbs",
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
        }
      ]
    }
  },
  "/work/tagnifi": {
    "title": "TagniFi: Financial Analysis Platform Redesign | Stanislav Zakutskii",
    "shareTitle": "TagniFi: Financial Analysis Platform Redesign | Stanislav Zakutskii",
    "description": "Explore the TagniFi redesign: customizable dashboards, AI-assisted financial statement mapping, Excel exports, deal tracking and a new marketing website.",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "@id": "https://stanislavzakutskii.com/work/tagnifi#case-study",
          "name": "TagniFi: Financial Analysis Platform Redesign",
          "description": "Explore the TagniFi redesign: customizable dashboards, AI-assisted financial statement mapping, Excel exports, deal tracking and a new marketing website.",
          "url": "https://stanislavzakutskii.com/work/tagnifi/",
          "author": {
            "@id": "https://stanislavzakutskii.com/#person"
          },
          "inLanguage": "en"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://stanislavzakutskii.com/work/tagnifi#breadcrumbs",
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
        }
      ]
    }
  },
  "/work/tagmarkets": {
    "title": "Tag Markets: Mobile Trading App Design | Stanislav Zakutskii",
    "shareTitle": "Tag Markets: Mobile Trading App Design | Stanislav Zakutskii",
    "description": "See how I designed the Tag Markets mobile trading experience, including account transfers, trading education and Face ID sign-in.",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "@id": "https://stanislavzakutskii.com/work/tagmarkets#case-study",
          "name": "Tag Markets: Mobile Trading App Design",
          "description": "See how I designed the Tag Markets mobile trading experience, including account transfers, trading education and Face ID sign-in.",
          "url": "https://stanislavzakutskii.com/work/tagmarkets/",
          "author": {
            "@id": "https://stanislavzakutskii.com/#person"
          },
          "inLanguage": "en"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://stanislavzakutskii.com/work/tagmarkets#breadcrumbs",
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
        }
      ]
    }
  },
  "/work/adify": {
    "title": "Adify: AI Content Design for E-commerce | Stanislav Zakutskii",
    "shareTitle": "Adify | Stanislav Zakutskii",
    "description": "How I designed Adify’s catalog imports, campaign projects and AI text editor for e-commerce marketing teams.",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "@id": "https://stanislavzakutskii.com/work/adify#case-study",
          "name": "Adify",
          "description": "How I designed Adify’s catalog imports, campaign projects and AI text editor for e-commerce marketing teams.",
          "url": "https://stanislavzakutskii.com/work/adify/",
          "author": {
            "@id": "https://stanislavzakutskii.com/#person"
          },
          "inLanguage": "en",
          "image": "https://stanislavzakutskii.com/assets/images/projects/adify.png"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://stanislavzakutskii.com/work/adify#breadcrumbs",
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
  meta('name','robots','max-image-preview:large');meta('name','description',page.description);
  for(const [key,value] of Object.entries({title:page.shareTitle,description:page.description,url,image:path==="/work/adify"?site+"/assets/images/projects/adify.png":socialImage,'image:alt':'Stanislav Zakutskii portfolio'})){
    meta('property','og:'+key,value);meta('name','twitter:'+key,value);
  }
  meta('name','twitter:card','summary_large_image');
  if(!schema){schema=document.createElement('script');schema.id='portfolio-schema';schema.type='application/ld+json';head.append(schema);}
  schema.textContent=JSON.stringify(page.schema);
}
