export interface LuckyMoneyOption {
  value: number;
  label: string;
  weight: number;
}

export const LUCKY_MONEY_OPTIONS: LuckyMoneyOption[] = [
  { value: 10000, label: formatVnd(10000), weight: 40 },
  { value: 20000, label: formatVnd(20000), weight: 30 },
  { value: 30000, label: formatVnd(30000), weight: 15 },
  { value: 40000, label: formatVnd(40000), weight: 10 },
  { value: 50000, label: formatVnd(50000), weight: 5 },
];

export function formatVnd(amount: number): string {
  const formatted = amount.toLocaleString('vi-VN');
  return `${formatted} VNĐ`;
}

export function pickWeightedLuckyMoney(): LuckyMoneyOption {
  const totalWeight = LUCKY_MONEY_OPTIONS.reduce((sum, item) => sum + item.weight, 0);
  let roll = Math.random() * totalWeight;

  for (const option of LUCKY_MONEY_OPTIONS) {
    if (roll < option.weight) {
      return option;
    }
    roll -= option.weight;
  }

  return LUCKY_MONEY_OPTIONS[0];
}
