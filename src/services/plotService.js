// // src/services/plotService.js
import { MOCK_PLOTS } from '../data/mockPlots';

/**
 * Fetches all plots for the Explore Plots experience.
 * Replace the body of this function with `fetch('/api/plots')` when the backend is ready.
 */
export async function fetchPlots() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        plots: MOCK_PLOTS,
        isVerifiedInventory: false, // Set to true when connected to live approved inventory
      });
    }, 250);
  });
}

/**
 * Mock enquiry submission service.
 * Clearly indicates to the user that this is a frontend development preview until backend hookup.
 */
export async function submitPlotEnquiry(payload) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        isMockSubmission: true,
        submittedAt: new Date().toISOString(),
        data: payload,
      });
    }, 600);
  });
}





//new version of the file without comments and mock data


// // src/services/plotService.js
// import {
//   MOCK_PLOTS,
//   MOCK_SECTIONS,
//   MOCK_ENVIRONMENT_GEOMETRY,
//   MOCK_2D_PLAN_URL,
// } from '../data/mockPlots';

// // Default to mock mode unless VITE_USE_MOCK_DATA is explicitly set to 'false'
// const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA !== 'false';
// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// // In-memory store initialized from MOCK_PLOTS so runtime operations stay synchronized
// let mockInventoryStore = [...MOCK_PLOTS];

// /**
//  * Helper to simulate a realistic network delay in mock mode.
//  */
// function delay(ms = 220) {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// }

// /**
//  * Dynamically calculates plot summary counts from any given plot array.
//  * Enforces: total = available + booked + sold
//  */
// export function calculateSummaryFromPlots(plotsArray = []) {
//   let available = 0;
//   let booked = 0;
//   let sold = 0;

//   for (const plot of plotsArray) {
//     const status = String(plot.status || '').toLowerCase();
//     if (status === 'available') available += 1;
//     else if (status === 'booked') booked += 1;
//     else if (status === 'sold') sold += 1;
//   }

//   return {
//     total: available + booked + sold,
//     available,
//     booked,
//     sold,
//   };
// }

// /**
//  * 1. getPlots()
//  * Returns all approved plot records along with section markers and 2D layout URL.
//  */
// export async function getPlots(signal) {
//   if (USE_MOCK_DATA) {
//     await delay(250);
//     if (signal?.aborted) {
//       throw new DOMException('Aborted', 'AbortError');
//     }
//     const plots = mockInventoryStore.map((plot) => ({ ...plot }));
//     return {
//       plots,
//       summary: calculateSummaryFromPlots(plots),
//       sections: MOCK_SECTIONS,
//       environmentGeometry: MOCK_ENVIRONMENT_GEOMETRY,
//       masterPlan2DUrl: MOCK_2D_PLAN_URL,
//       isMockData: true,
//     };
//   }

//   const response = await fetch(`${API_BASE_URL}/plots`, {
//     method: 'GET',
//     headers: { Accept: 'application/json' },
//     signal,
//   });

//   if (!response.ok) {
//     throw new Error(`Failed to load plot inventory (HTTP ${response.status})`);
//   }

//   const data = await response.json();
//   const plots = Array.isArray(data?.plots) ? data.plots : [];
//   return {
//     plots,
//     summary: data?.summary || calculateSummaryFromPlots(plots),
//     sections: Array.isArray(data?.sections) ? data.sections : [],
//     environmentGeometry: data?.environmentGeometry || null,
//     masterPlan2DUrl: data?.masterPlan2DUrl || null,
//     isMockData: false,
//   };
// }

// /**
//  * 2. getPlotSummary()
//  * Returns synchronized summary counts { total, available, booked, sold }.
//  */
// export async function getPlotSummary(signal) {
//   if (USE_MOCK_DATA) {
//     await delay(120);
//     if (signal?.aborted) {
//       throw new DOMException('Aborted', 'AbortError');
//     }
//     return calculateSummaryFromPlots(mockInventoryStore);
//   }

//   const response = await fetch(`${API_BASE_URL}/plots/summary`, {
//     method: 'GET',
//     headers: { Accept: 'application/json' },
//     signal,
//   });

//   if (!response.ok) {
//     throw new Error('Unable to load plot summary counts.');
//   }

//   return response.json();
// }

// /**
//  * 3. getPlotById(plotId)
//  * Returns a single plot record by its unique ID.
//  */
// export async function getPlotById(plotId, signal) {
//   if (!plotId) {
//     throw new Error('Plot ID is required.');
//   }

//   if (USE_MOCK_DATA) {
//     await delay(140);
//     if (signal?.aborted) {
//       throw new DOMException('Aborted', 'AbortError');
//     }
//     const found = mockInventoryStore.find((p) => p.id === plotId);
//     if (!found) {
//       throw new Error("We couldn't load plot details right now.");
//     }
//     return { ...found };
//   }

//   const response = await fetch(
//     `${API_BASE_URL}/plots/${encodeURIComponent(plotId)}`,
//     {
//       method: 'GET',
//       headers: { Accept: 'application/json' },
//       signal,
//     }
//   );

//   if (!response.ok) {
//     throw new Error("We couldn't load plot details right now.");
//   }

//   const data = await response.json();
//   return data?.plot || data;
// }

// /**
//  * 4. searchPlots(query)
//  * Searches plot inventory by plotNumber (exact match prioritized, then partial match).
//  */
// export async function searchPlots(query, signal) {
//   const cleaned = String(query || '').trim().toLowerCase();
//   if (!cleaned) return [];

//   if (USE_MOCK_DATA) {
//     await delay(100);
//     if (signal?.aborted) {
//       throw new DOMException('Aborted', 'AbortError');
//     }

//     const exactMatches = mockInventoryStore.filter(
//       (p) => String(p.plotNumber || '').toLowerCase() === cleaned
//     );
//     if (exactMatches.length > 0) return exactMatches;

//     return mockInventoryStore.filter((p) =>
//       String(p.plotNumber || '').toLowerCase().includes(cleaned)
//     );
//   }

//   const response = await fetch(
//     `${API_BASE_URL}/plots/search?q=${encodeURIComponent(cleaned)}`,
//     {
//       method: 'GET',
//       headers: { Accept: 'application/json' },
//       signal,
//     }
//   );

//   if (!response.ok) {
//     throw new Error('Plot search failed.');
//   }

//   const data = await response.json();
//   return Array.isArray(data?.plots) ? data.plots : [];
// }

// /**
//  * 5. filterPlots(status)
//  * Filters plots by availability status ('all' | 'available' | 'booked' | 'sold').
//  */
// export async function filterPlots(status = 'all', signal) {
//   const normalizedStatus = String(status || 'all').toLowerCase();

//   if (USE_MOCK_DATA) {
//     await delay(80);
//     if (signal?.aborted) {
//       throw new DOMException('Aborted', 'AbortError');
//     }
//     if (normalizedStatus === 'all') {
//       return mockInventoryStore.map((p) => ({ ...p }));
//     }
//     return mockInventoryStore
//       .filter((p) => String(p.status || '').toLowerCase() === normalizedStatus)
//       .map((p) => ({ ...p }));
//   }

//   const url =
//     normalizedStatus === 'all'
//       ? `${API_BASE_URL}/plots`
//       : `${API_BASE_URL}/plots?status=${encodeURIComponent(normalizedStatus)}`;

//   const response = await fetch(url, {
//     method: 'GET',
//     headers: { Accept: 'application/json' },
//     signal,
//   });

//   if (!response.ok) {
//     throw new Error('Unable to filter plots.');
//   }

//   const data = await response.json();
//   return Array.isArray(data?.plots) ? data.plots : [];
// }

// /**
//  * 6. submitPlotEnquiry(payload)
//  * Submits a plot-specific enquiry or site visit request with attached plotId and plotNumber.
//  */
// export async function submitPlotEnquiry(payload) {
//   if (USE_MOCK_DATA) {
//     await delay(350);
//     return {
//       success: true,
//       enquiryId: `mock-enq-${Date.now()}`,
//       submittedAt: new Date().toISOString(),
//       attachedPlot: {
//         plotId: payload.plotId || null,
//         plotNumber: payload.plotNumber || null,
//       },
//     };
//   }

//   const response = await fetch(`${API_BASE_URL}/enquiries`, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       Accept: 'application/json',
//     },
//     body: JSON.stringify({
//       plotId: payload.plotId,
//       plotNumber: payload.plotNumber,
//       enquiryType: payload.enquiryType,
//       name: payload.name,
//       phone: payload.phone,
//       email: payload.email || undefined,
//       preferredDate: payload.preferredDate || undefined,
//       message: payload.message || undefined,
//     }),
//   });

//   if (!response.ok) {
//     const errorData = await response.json().catch(() => ({}));
//     throw new Error(
//       errorData.message || 'Unable to submit your request right now.'
//     );
//   }

//   return response.json();
// }