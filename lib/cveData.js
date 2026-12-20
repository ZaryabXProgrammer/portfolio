// Official annual CVE publication totals from NIST NVD / CVE Program (2015–2024)
// Combined with live NIST NVD v2.0 and CISA KEV feeds (revalidated every 24h)
const HISTORICAL_ANNUAL_CVES = [
  { year: "2015", count: 6487 },
  { year: "2016", count: 6447 },
  { year: "2017", count: 14645 },
  { year: "2018", count: 16510 },
  { year: "2019", count: 17305 },
  { year: "2020", count: 18325 },
  { year: "2021", count: 20161 },
  { year: "2022", count: 25081 },
  { year: "2023", count: 28961 },
  { year: "2024", count: 40009 },
  { year: "2025", count: 48185 },
];

const FALLBACK_KEV_ANNUAL = [
  { year: "2021", count: 311 },
  { year: "2022", count: 554 },
  { year: "2023", count: 186 },
  { year: "2024", count: 186 },
  { year: "2025", count: 245 },
];

async function fetchJsonWithTimeout(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 86400 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getLiveSecurityMetrics() {
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const startIso = thirtyDaysAgo.toISOString().slice(0, 19) + ".000";
  const endIso = now.toISOString().slice(0, 19) + ".000";

  const [nvdTotalRes, nvd30dRes, cisaKevRes] = await Promise.all([
    fetchJsonWithTimeout(
      "https://services.nvd.nist.gov/rest/json/cves/2.0?resultsPerPage=1"
    ),
    fetchJsonWithTimeout(
      `https://services.nvd.nist.gov/rest/json/cves/2.0?resultsPerPage=1&pubStartDate=${startIso}&pubEndDate=${endIso}`
    ),
    fetchJsonWithTimeout(
      "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json"
    ),
  ]);

  const totalCves =
    typeof nvdTotalRes?.totalResults === "number"
      ? nvdTotalRes.totalResults
      : 325000;

  const last30DaysCves =
    typeof nvd30dRes?.totalResults === "number"
      ? nvd30dRes.totalResults
      : 4200;

  const dailyAverage = Math.max(1, Math.round(last30DaysCves / 30));

  let kevTotal = 1482;
  let kevAnnual = FALLBACK_KEV_ANNUAL;
  let kevUpdated = null;
  let kevLive = false;

  if (Array.isArray(cisaKevRes?.vulnerabilities)) {
    kevLive = true;
    kevTotal = cisaKevRes.count || cisaKevRes.vulnerabilities.length;
    kevUpdated = cisaKevRes.dateReleased
      ? cisaKevRes.dateReleased.slice(0, 10)
      : null;

    const countsByYear = {};
    for (const vuln of cisaKevRes.vulnerabilities) {
      const yr = vuln?.dateAdded?.slice(0, 4);
      if (yr && /^\d{4}$/.test(yr)) {
        countsByYear[yr] = (countsByYear[yr] || 0) + 1;
      }
    }

    const sortedYears = Object.keys(countsByYear).sort();
    if (sortedYears.length > 0) {
      kevAnnual = sortedYears.map((year) => ({
        year,
        count: countsByYear[year],
      }));
    }
  }

  const nvdLive =
    typeof nvdTotalRes?.totalResults === "number" ||
    typeof nvd30dRes?.totalResults === "number";

  return {
    totalCves,
    last30DaysCves,
    dailyAverage,
    annualCves: HISTORICAL_ANNUAL_CVES,
    kevTotal,
    kevAnnual,
    kevUpdated,
    isLive: nvdLive || kevLive,
    nvdLive,
    kevLive,
  };
}
