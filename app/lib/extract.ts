export type Profile = {
  name: string;
  age: string;
  gender: string;
  appearance: string;
  personality: string;
  outfit: string;
  other: string;
};

export const emptyProfile: Profile = {
  name: "",
  age: "",
  gender: "",
  appearance: "",
  personality: "",
  outfit: "",
  other: "",
};

export type Citation = { field: string; text: string };

const rules: { field: keyof Profile; re: RegExp }[] = [
  { field: "name", re: /(?:名字(?:是|叫)|姓名(?:是|叫)|名叫|叫做|叫)\s*([^，。；,;、\s]{1,12})/ },
  { field: "age", re: /([0-9]{1,3})\s*岁/ },
  { field: "gender", re: /(男性|女性|男孩|女孩|少女|少年|男人|女人|男|女)/ },
  { field: "appearance", re: /(?:外貌|长相|外表|容貌)[是为：:]?\s*([^。；;\n]{1,60})/ },
  { field: "personality", re: /(?:性格|个性|气质)[是为：:]?\s*([^。；;\n]{1,60})/ },
  { field: "outfit", re: /(?:穿着|身穿|服饰|衣着|服装|戴着)[是为：:]?\s*([^。；;\n]{1,60})/ },
];

export function extractProfile(description: string): {
  profile: Profile;
  citations: Citation[];
} {
  const profile = { ...emptyProfile };
  const citations: Citation[] = [];
  for (const rule of rules) {
    const m = description.match(rule.re);
    if (m && m[0]) {
      const value = (m[1] !== undefined ? m[1] : m[0]).trim();
      if (value) {
        profile[rule.field] = value;
        citations.push({ field: rule.field, text: m[0].trim() });
      }
    }
  }
  return { profile, citations };
}

export const profileFields: { key: keyof Profile; label: string }[] = [
  { key: "name", label: "姓名" },
  { key: "age", label: "年龄" },
  { key: "gender", label: "性别" },
  { key: "appearance", label: "外貌" },
  { key: "personality", label: "性格" },
  { key: "outfit", label: "服饰" },
  { key: "other", label: "其他" },
];
