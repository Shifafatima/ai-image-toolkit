/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_ADSENSE_CLIENT?: string;
  readonly VITE_AD_SLOT_AFTER_TOOL?: string;
  readonly VITE_AD_SLOT_IN_CONTENT?: string;
  readonly VITE_AD_SLOT_HOME?: string;
  readonly VITE_GA_ID?: string;
  readonly VITE_CF_BEACON_TOKEN?: string;
  readonly VITE_GSC_VERIFICATION?: string;
  readonly VITE_BING_VERIFICATION?: string;
  readonly VITE_CONTACT_EMAIL?: string;
}

declare module 'ort-webgpu-extern' {
  export * from 'onnxruntime-web/webgpu';
}

interface Window {
  /** Set by src/main.tsx once the app starts; read by the boot guard in index.html. */
  __lumacutBooted?: boolean;
}
