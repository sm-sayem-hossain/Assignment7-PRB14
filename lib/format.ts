const bnDigits = "০১২৩৪৫৬৭৮৯";

export function toBn(num: number | string): string {
  return num.toString().replace(/\d/g, (d) => bnDigits[Number(d)]);
}

const unitMap: Record<string, string> = {
  kg: "প্রতি কেজি",
  litre: "প্রতি লিটার",
  dozen: "প্রতি ডজন",
  piece: "প্রতি পিস",
};

const shortUnitMap: Record<string, string> = {
  kg: "কেজি",
  litre: "লিটার",
  dozen: "ডজন",
  piece: "পিস",
};

export function unitBn(unit: string): string {
  return unitMap[unit] ?? unit;
}

export function shortUnitBn(unit: string): string {
  return shortUnitMap[unit] ?? unit;
}