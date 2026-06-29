
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/login"
  },
  {
    "renderMode": 2,
    "route": "/register"
  },
  {
    "renderMode": 2,
    "route": "/customers"
  },
  {
    "renderMode": 2,
    "route": "/leads"
  },
  {
    "renderMode": 2,
    "route": "/deals"
  },
  {
    "renderMode": 2,
    "route": "/dashboard"
  },
  {
    "renderMode": 2,
    "redirectTo": "/login",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 3182, hash: '9c1e0c07f9a2abd9c3f78c39856da3fa1212768dbdc6758f503f83b19cd9dcf9', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1157, hash: '5a821cf3174ed7e6172aca158a7de09e7c97339427cb4bd250c882a51047b4d8', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 252, hash: '70fded1a23c1727b8dbdfae3b840cf7bca033e0a34323a24cbab74440942707a', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'login/index.html': {size: 14913, hash: '0db0db3cd9dc642abbbed0a211cb27c9e7290c8007609151ba7a22b122daa31f', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'register/index.html': {size: 15848, hash: '0175914539dc46fb2bac12f9108010b2cde33e15708376d4a21792a8a1b2fe7b', text: () => import('./assets-chunks/register_index_html.mjs').then(m => m.default)},
    'deals/index.html': {size: 32505, hash: '08b9e5b8d0ef46056ae4cfe31f8cc6b664174215d7cb05fbe8bcea15c282be2e', text: () => import('./assets-chunks/deals_index_html.mjs').then(m => m.default)},
    'dashboard/index.html': {size: 30570, hash: 'f91474690153367f9d4882c63432dda33fa3d6d2f86fd5121d72017683f7f392', text: () => import('./assets-chunks/dashboard_index_html.mjs').then(m => m.default)},
    'leads/index.html': {size: 36279, hash: '54e92f38d1102ed856b68f0d78073c40ce127c0e30d2e70453150f2dec79a3c8', text: () => import('./assets-chunks/leads_index_html.mjs').then(m => m.default)},
    'customers/index.html': {size: 38665, hash: 'f5cd0185b3d6d7ec3e8cc256dfe42693a1b18ff910f7507fe1a461e5a22722ba', text: () => import('./assets-chunks/customers_index_html.mjs').then(m => m.default)},
    'styles-EQ7RBOP3.css': {size: 208929, hash: 'xrHIQtzSCkE', text: () => import('./assets-chunks/styles-EQ7RBOP3_css.mjs').then(m => m.default)}
  },
};
