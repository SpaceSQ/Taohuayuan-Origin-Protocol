/** 直达路由与 taocross.world 上的真实路径。页面不复制书稿或铺面组件。 */
export const FEDERATED_TARGETS: Record<string, string> = {
  VirtualTown: "/VirtualTown",
  RainbowBridge: "/RainbowBridge",
  library: "/library",
  Taohuayuan2030: "/Taohuayuan2030",
  CarbonSiliconCity2030: "/CarbonSiliconCity2030",
  ChangdeAgents2030: "/ChangdeAgents2030",
  SmartHome2030: "/SmartHome2030",
  SchnauzerRobot2030: "/SchnauzerRobot2030",
  MantouMiantiao: "/MantouMiantiao",
  Weeding2027: "/Weeding2027",
  DeepVoidGate: "/DeepVoidGate",
  BlueSkyElves: "/BlueSkyElves",
  CyberTianfu: "/CyberTianfu",
};

export const FEDERATION_LANGS = [
  { code: "zh-CN", label: "简" },
  { code: "zh-TW", label: "繁" },
  { code: "en", label: "EN" },
  { code: "ja", label: "日" },
  { code: "ko", label: "한" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
  { code: "es", label: "ES" },
  { code: "ru", label: "РУ" },
  { code: "ar", label: "ع" },
] as const;

export type FederationLang = (typeof FEDERATION_LANGS)[number]["code"];

export function federationLang(value: string | null | undefined): FederationLang {
  return FEDERATION_LANGS.some((item) => item.code === value) ? (value as FederationLang) : "zh-CN";
}

export const TAOCROSS_ORIGIN = "https://www.taocross.world";
