import type { MonitoringStation } from "../types/river";

const DEMO_HISTORY_DATES = Array.from(
  { length: 14 },
  (_, index) => `ชุด ${String(index + 1).padStart(2, "0")}`
);

function buildHistory(mercuryMgL: number, leadMgL: number, dissolvedOxygenMgL: number) {
  return DEMO_HISTORY_DATES.map((date, index) => ({
    date,
    mercuryMgL: Math.max(0.0001, mercuryMgL + ((index % 5) - 2) * 0.00016),
    leadMgL: Math.max(0.001, leadMgL + ((index % 4) - 1.5) * 0.002),
    dissolvedOxygenMgL: Math.max(
      0.1,
      dissolvedOxygenMgL + ((index % 5) - 2) * 0.2
    ),
  }));
}

function demoStation(
  station: Omit<MonitoringStation, "history" | "isSimulated"> & {
    historyBase: Pick<MonitoringStation, "mercuryMgL" | "leadMgL" | "dissolvedOxygenMgL">;
  }
): MonitoringStation {
  const { historyBase, ...details } = station;
  return {
    ...details,
    isSimulated: true,
    history: buildHistory(
      historyBase.mercuryMgL,
      historyBase.leadMgL,
      historyBase.dissolvedOxygenMgL
    ),
  };
}

export const SIMULATED_STATIONS: MonitoringStation[] = [
  demoStation({
    id: "demo-kok-a",
    code: "DEMO-KK-A",
    nameTh: "จุดสาธิต A · ไม่ใช่สถานีจริง",
    riverNameTh: "แม่น้ำกก (ข้อมูลจำลอง)",
    provinceTh: "พื้นที่สาธิต",
    lat: 20.04,
    lng: 99.83,
    status: "critical",
    updatedAt: "ข้อมูลจำลอง — ไม่มีวันเก็บตัวอย่างจริง",
    mercuryMgL: 0.0038,
    leadMgL: 0.062,
    arsenicMgL: 0.026,
    cadmiumMgL: 0.003,
    dissolvedOxygenMgL: 3.6,
    ph: 7.3,
    turbidityNtu: 8,
    waterTempC: 24.5,
    summaryTh: "ค่าทุกช่องเป็นข้อมูลสังเคราะห์เพื่อสาธิตหน้าจอ ไม่ใช่ผลตรวจจากแม่น้ำจริง",
    fishAdvisoryTh: "ข้อมูลจำลองเท่านั้น ห้ามใช้ประเมินความปลอดภัยของปลา",
    historyBase: {
      mercuryMgL: 0.0038,
      leadMgL: 0.062,
      dissolvedOxygenMgL: 3.6,
    },
  }),
  demoStation({
    id: "demo-sai-b",
    code: "DEMO-SA-B",
    nameTh: "จุดสาธิต B · ไม่ใช่สถานีจริง",
    riverNameTh: "แม่น้ำสาย (ข้อมูลจำลอง)",
    provinceTh: "พื้นที่สาธิต",
    lat: 20.42,
    lng: 99.88,
    status: "warning",
    updatedAt: "ข้อมูลจำลอง — ไม่มีวันเก็บตัวอย่างจริง",
    mercuryMgL: 0.0013,
    leadMgL: 0.042,
    arsenicMgL: 0.014,
    cadmiumMgL: 0.002,
    dissolvedOxygenMgL: 4.7,
    ph: 7.1,
    turbidityNtu: 5,
    waterTempC: 25.1,
    summaryTh: "ค่าทุกช่องเป็นข้อมูลสังเคราะห์เพื่อสาธิตหน้าจอ ไม่ใช่ผลตรวจจากแม่น้ำจริง",
    fishAdvisoryTh: "ข้อมูลจำลองเท่านั้น ห้ามใช้ประเมินความปลอดภัยของปลา",
    historyBase: {
      mercuryMgL: 0.0013,
      leadMgL: 0.042,
      dissolvedOxygenMgL: 4.7,
    },
  }),
  demoStation({
    id: "demo-mekong-c",
    code: "DEMO-MK-C",
    nameTh: "จุดสาธิต C · ไม่ใช่สถานีจริง",
    riverNameTh: "แม่น้ำโขง (ข้อมูลจำลอง)",
    provinceTh: "พื้นที่สาธิต",
    lat: 20.27,
    lng: 100.08,
    status: "normal",
    updatedAt: "ข้อมูลจำลอง — ไม่มีวันเก็บตัวอย่างจริง",
    mercuryMgL: 0.0011,
    leadMgL: 0.028,
    arsenicMgL: 0.009,
    cadmiumMgL: 0.002,
    dissolvedOxygenMgL: 6.8,
    ph: 7.4,
    turbidityNtu: 4,
    waterTempC: 24.8,
    summaryTh: "ค่าทุกช่องเป็นข้อมูลสังเคราะห์เพื่อสาธิตหน้าจอ ไม่ใช่ผลตรวจจากแม่น้ำจริง",
    fishAdvisoryTh: "ข้อมูลจำลองเท่านั้น ห้ามใช้ประเมินความปลอดภัยของปลา",
    historyBase: {
      mercuryMgL: 0.0011,
      leadMgL: 0.028,
      dissolvedOxygenMgL: 6.8,
    },
  }),
  demoStation({
    id: "demo-ping-d",
    code: "DEMO-PG-D",
    nameTh: "จุดสาธิต D · ไม่ใช่สถานีจริง",
    riverNameTh: "แม่น้ำปิง (ข้อมูลจำลอง)",
    provinceTh: "พื้นที่สาธิต",
    lat: 18.79,
    lng: 98.99,
    status: "normal",
    updatedAt: "ข้อมูลจำลอง — ไม่มีวันเก็บตัวอย่างจริง",
    mercuryMgL: 0.0007,
    leadMgL: 0.018,
    arsenicMgL: 0.005,
    cadmiumMgL: 0.001,
    dissolvedOxygenMgL: 7.2,
    ph: 7.6,
    turbidityNtu: 3,
    waterTempC: 23.9,
    summaryTh: "ค่าทุกช่องเป็นข้อมูลสังเคราะห์เพื่อสาธิตหน้าจอ ไม่ใช่ผลตรวจจากแม่น้ำจริง",
    fishAdvisoryTh: "ข้อมูลจำลองเท่านั้น ห้ามใช้ประเมินความปลอดภัยของปลา",
    historyBase: {
      mercuryMgL: 0.0007,
      leadMgL: 0.018,
      dissolvedOxygenMgL: 7.2,
    },
  }),
];
