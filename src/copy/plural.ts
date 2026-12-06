/**
 * Counted phrases for languages whose nouns change with the number (Russian,
 * Arabic, and the one/other split in German, French and Spanish).
 *
 * `n` is the number as the page already formatted it ("1 234", "27,630");
 * `#` in a form is replaced by it. Missing forms fall back to `other`.
 */
export function plural(
  locale: string,
  n: string,
  forms: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string },
): string {
  const count = Number(n.replace(/\D/g, "") || 0);
  const rule = new Intl.PluralRules(locale).select(count);
  return (forms[rule] ?? forms.other).replace("#", n);
}
