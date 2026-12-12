const rawBase = import.meta.env.BASE_URL;

/** 保证 base 以 / 结尾，便于拼接子路径。 */
export const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export const lessonHref = (id: string) => `${base}lessons/${id}/`;
