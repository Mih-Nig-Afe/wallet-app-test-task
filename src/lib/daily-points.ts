const MS_IN_DAY = 1000 * 60 * 60 * 24;

function getSeasonStart(date: Date): Date {
  const year = date.getFullYear();
  const spring = new Date(year, 2, 1);
  const summer = new Date(year, 5, 1);
  const autumn = new Date(year, 8, 1);
  const winter = new Date(year, 11, 1);

  if (date >= winter) {
    return winter;
  }

  if (date >= autumn) {
    return autumn;
  }

  if (date >= summer) {
    return summer;
  }

  if (date >= spring) {
    return spring;
  }

  return new Date(year - 1, 11, 1);
}

function getSeasonDay(date: Date): number {
  const currentDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const seasonStart = getSeasonStart(currentDay);

  return Math.floor((currentDay.getTime() - seasonStart.getTime()) / MS_IN_DAY) + 1;
}

export function calculateDailyPoints(date = new Date()): number {
  const day = getSeasonDay(date);

  if (day <= 1) {
    return 2;
  }

  if (day === 2) {
    return 3;
  }

  let twoDaysAgo = 2;
  let oneDayAgo = 3;
  let today = oneDayAgo;

  for (let index = 3; index <= day; index += 1) {
    today = twoDaysAgo + oneDayAgo * 0.6;
    twoDaysAgo = oneDayAgo;
    oneDayAgo = today;
  }

  return Math.round(today);
}

export function formatDailyPoints(points: number): string {
  if (points > 1000) {
    return `${Math.round(points / 1000)}K`;
  }

  return `${points}`;
}
