export type Field = { key:string; label:string; type:"text"|"password"|"select"; required?:boolean; placeholder?:string; options?:string[] };
export type Platform = { id:string; name:string; logo?:string; fields:Field[] };

export const PLATFORMS: Platform[] = [
  // Shopify
  {
    id:"shopify", name:"Shopify",
    fields:[
      { key:"SHOPIFY_SHOP", label:"Shop Domain (acme.myshopify.com)", type:"text", required:true },
      { key:"SHOPIFY_TOKEN", label:"Admin Access Token", type:"password", required:true },
      { key:"SHOPIFY_API_VERSION", label:"API Version", type:"select", required:true,
        options:["2025-07","2024-10","2024-07","2024-04"] }
    ]
  },
  // Add many more—kept short here; you can expand to 50–100 easily
  { id:"amazon", name:"Amazon", fields:[{key:"client_id",label:"Client ID",type:"text",required:true},{key:"client_secret",label:"Client Secret",type:"password",required:true}] },
  { id:"woocommerce", name:"WooCommerce", fields:[{key:"site_url",label:"Site URL",type:"text",required:true},{key:"consumer_key",label:"Consumer Key",type:"text",required:true},{key:"consumer_secret",label:"Consumer Secret",type:"password",required:true}] },
  { id:"ebay", name:"eBay", fields:[{key:"client_id",label:"Client ID",type:"text",required:true},{key:"client_secret",label:"Client Secret",type:"password",required:true},{key:"refresh_token",label:"Refresh Token",type:"password"}] },
  { id:"plentymarkets", name:"Plentymarkets", fields:[{key:"tenant_host",label:"Tenant Host",type:"text",required:true},{key:"client_id",label:"Client ID",type:"text",required:true},{key:"client_secret",label:"Client Secret",type:"password",required:true}] },
  { id:"woocommerce", name:"WooCommerce",
    fields:[
      { key:"site_url", label:"Site URL (https://…)", type:"text", required:true },
      { key:"consumer_key", label:"Consumer Key", type:"text", required:true },
      { key:"consumer_secret", label:"Consumer Secret", type:"password", required:true }
    ]
  },
  { id:"bigcommerce", name:"BigCommerce",
    fields:[
      { key:"store_hash", label:"Store Hash", type:"text", required:true },
      { key:"access_token", label:"Access Token", type:"password", required:true },
      { key:"client_id", label:"Client ID", type:"text", required:true }
    ]
  },
  { id:"magento", name:"Magento (Adobe Commerce)",
    fields:[
      { key:"base_url", label:"Base URL (https://…)", type:"text", required:true },
      { key:"access_token", label:"Access Token", type:"password", required:true }
    ]
  },
  { id:"prestashop", name:"PrestaShop",
    fields:[
      { key:"shop_url", label:"Shop URL (https://…)", type:"text", required:true },
      { key:"webservice_key", label:"Webservice Key", type:"password", required:true }
    ]
  },
  { id:"shopware6", name:"Shopware 6",
    fields:[
      { key:"shop_url", label:"Shop URL (https://…)", type:"text", required:true },
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"squarespace", name:"Squarespace Commerce",
    fields:[
      { key:"site_id", label:"Site ID", type:"text", required:true },
      { key:"access_token", label:"Access Token", type:"password", required:true }
    ]
  },
  { id:"wix", name:"Wix Stores",
    fields:[
      { key:"app_id", label:"App ID", type:"text", required:true },
      { key:"app_secret", label:"App Secret", type:"password", required:true },
      { key:"refresh_token", label:"Refresh Token", type:"password", required:true }
    ]
  },
  { id:"square_online", name:"Square Online",
    fields:[
      { key:"access_token", label:"Access Token", type:"password", required:true },
      { key:"location_id", label:"Location ID", type:"text", required:true }
    ]
  },
  { id:"ecwid", name:"Ecwid",
    fields:[
      { key:"store_id", label:"Store ID", type:"text", required:true },
      { key:"token", label:"Token", type:"password", required:true }
    ]
  },
  { id:"opencart", name:"OpenCart",
    fields:[
      { key:"base_url", label:"Base URL (https://…)", type:"text", required:true },
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },

  // Global marketplaces
  { id:"amazon", name:"Amazon SP-API",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true },
      { key:"refresh_token", label:"Refresh Token", type:"password", required:true }
    ]
  },
  { id:"ebay", name:"eBay",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true },
      { key:"refresh_token", label:"Refresh Token", type:"password", required:true }
    ]
  },
  { id:"walmart", name:"Walmart Marketplace",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"etsy", name:"Etsy",
    fields:[
      { key:"api_key", label:"API Key", type:"text", required:true },
      { key:"shared_secret", label:"Shared Secret", type:"password", required:true },
      { key:"oauth_token", label:"OAuth Token", type:"password", required:true }
    ]
  },
  { id:"aliexpress", name:"AliExpress",
    fields:[
      { key:"app_key", label:"App Key", type:"text", required:true },
      { key:"app_secret", label:"App Secret", type:"password", required:true },
      { key:"refresh_token", label:"Refresh Token", type:"password", required:true }
    ]
  },
  { id:"rakuten_fr", name:"Rakuten FR",
    fields:[
      { key:"shop_url", label:"Shop URL", type:"text", required:true },
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"rakuten_jp", name:"Rakuten JP",
    fields:[
      { key:"merchant_id", label:"Merchant ID", type:"text", required:true },
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"onbuy", name:"OnBuy",
    fields:[
      { key:"consumer_key", label:"Consumer Key", type:"text", required:true },
      { key:"secret_key", label:"Secret Key", type:"password", required:true }
    ]
  },
  { id:"backmarket", name:"Back Market",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"wish", name:"Wish",
    fields:[
      { key:"merchant_id", label:"Merchant ID", type:"text", required:true },
      { key:"token", label:"Token", type:"password", required:true }
    ]
  },

  // EU marketplaces (DE/FR/NL/PL etc.)
  { id:"zalando", name:"Zalando",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"otto", name:"OTTO Market",
    fields:[
      { key:"partner_id", label:"Partner ID", type:"text", required:true },
      { key:"username", label:"Username", type:"text", required:true },
      { key:"password", label:"Password", type:"password", required:true }
    ]
  },
  { id:"kaufland", name:"Kaufland.de",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"bol", name:"bol.com",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"cdiscount", name:"Cdiscount",
    fields:[
      { key:"login", label:"Login (Email)", type:"text", required:true },
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"fnac_darty", name:"FNAC/Darty",
    fields:[
      { key:"shop_id", label:"Shop ID", type:"text", required:true },
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"allegro", name:"Allegro",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"manomano", name:"ManoMano",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"galaxus", name:"Galaxus",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"conrad", name:"Conrad",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"mms", name:"MediaMarktSaturn",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"wayfair", name:"Wayfair",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },

  // Domestic DE marketplaces/retailers (examples)
  { id:"douglas", name:"Douglas",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"leroy_merlin", name:"Leroy Merlin",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"home24", name:"Home24",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"xxxlutz", name:"XXXLutz",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"hornbach", name:"Hornbach",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },

  // Mirakl generic (covers many retailers using Mirakl)
  { id:"mirakl_generic", name:"Mirakl (Generic)",
    fields:[
      { key:"base_url", label:"Base URL (https://…)", type:"text", required:true },
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },

  // DACH & EU misc
  { id:"rewe", name:"REWE",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"galeria", name:"Galeria",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"notebooksbilliger", name:"notebooksbilliger.de",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },

  // CEE/Nordics/UK
  { id:"alza", name:"Alza",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"cdon", name:"CDON",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"elgiganten", name:"Elgiganten",
    fields:[ { key:"api_key", label:"API Key", type:"password", required:true } ]
  },
  { id:"fruugo", name:"Fruugo",
    fields:[
      { key:"username", label:"Username", type:"text", required:true },
      { key:"password", label:"Password", type:"password", required:true }
    ]
  },
  { id:"onbuy_uk", name:"OnBuy UK",
    fields:[
      { key:"consumer_key", label:"Consumer Key", type:"text", required:true },
      { key:"secret_key", label:"Secret Key", type:"password", required:true }
    ]
  },

  // SEA / LATAM / MENA
  { id:"shopee", name:"Shopee",
    fields:[
      { key:"partner_id", label:"Partner ID", type:"text", required:true },
      { key:"partner_key", label:"Partner Key", type:"password", required:true }
    ]
  },
  { id:"lazada", name:"Lazada",
    fields:[
      { key:"app_key", label:"App Key", type:"text", required:true },
      { key:"app_secret", label:"App Secret", type:"password", required:true }
    ]
  },
  { id:"tokopedia", name:"Tokopedia",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"tiki", name:"Tiki",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"mercado_libre", name:"Mercado Libre",
    fields:[
      { key:"app_id", label:"App ID", type:"text", required:true },
      { key:"secret_key", label:"Secret Key", type:"password", required:true },
      { key:"refresh_token", label:"Refresh Token", type:"password", required:true }
    ]
  },
  { id:"jumia", name:"Jumia",
    fields:[
      { key:"shop_id", label:"Shop ID", type:"text", required:true },
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"noon", name:"noon",
    fields:[
      { key:"seller_id", label:"Seller ID", type:"text", required:true },
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },

  // OMS / ERP / PIM-ish (basic creds)
  { id:"plentymarkets", name:"Plentymarkets",
    fields:[
      { key:"tenant_host", label:"Tenant Host (https://…)", type:"text", required:true },
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"billbee", name:"Billbee",
    fields:[
      { key:"api_key", label:"API Key", type:"password", required:true },
      { key:"username", label:"Username", type:"text", required:true },
      { key:"password", label:"Password", type:"password", required:true }
    ]
  },
  { id:"shopify_plus", name:"Shopify Plus",
    fields:[
      { key:"SHOPIFY_SHOP", label:"Shop Domain", type:"text", required:true },
      { key:"SHOPIFY_TOKEN", label:"Access Token", type:"password", required:true },
      { key:"SHOPIFY_API_VERSION", label:"API Version", type:"select", required:true,
        options:["2025-07","2024-10","2024-07","2024-04"] }
    ]
  },
  { id:"vtex", name:"VTEX",
    fields:[
      { key:"account", label:"Account", type:"text", required:true },
      { key:"app_key", label:"App Key", type:"text", required:true },
      { key:"app_token", label:"App Token", type:"password", required:true }
    ]
  },
  { id:"commercetools", name:"commercetools",
    fields:[
      { key:"project_key", label:"Project Key", type:"text", required:true },
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"sap_commerce", name:"SAP Commerce (Hybris)",
    fields:[
      { key:"base_url", label:"Base URL", type:"text", required:true },
      { key:"username", label:"Username", type:"text", required:true },
      { key:"password", label:"Password", type:"password", required:true }
    ]
  },
  { id:"salesforce_cc", name:"Salesforce Commerce Cloud",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true },
      { key:"instance_url", label:"Instance URL", type:"text", required:true }
    ]
  },
  { id:"nopcommerce", name:"nopCommerce",
    fields:[
      { key:"base_url", label:"Base URL", type:"text", required:true },
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  },
  { id:"lightspeed", name:"Lightspeed eCom",
    fields:[
      { key:"client_id", label:"Client ID", type:"text", required:true },
      { key:"client_secret", label:"Client Secret", type:"password", required:true }
    ]
  },
  { id:"zencart", name:"Zen Cart",
    fields:[
      { key:"base_url", label:"Base URL", type:"text", required:true },
      { key:"api_key", label:"API Key", type:"password", required:true }
    ]
  }
];
// Add more platforms as needed (up to 50–100+ easily)
