// src/data/galleryData.js
// Update these 6 filenames to match your exact local image filenames inside src/assets/hero/
import entranceGateImg from '../assets/hero/manodhya-entrance-gate.webp';
import aerialLayoutImg from '../assets/hero/explore-layout-aerial.webp';
import masterPlan2dImg from '../assets/hero/master-plan-aerial.webp';
import internalRoadImg from '../assets/hero/internal-roads.webp';
import greenLandscapeImg from '../assets/hero/green-areas.webp';
import clubhouseConceptImg from '../assets/hero/other-facilities.webp';

// 5 Visual Category Definitions for Section 02 (Category Strip) & Section 04 (Filter Chips)
export const GALLERY_CATEGORIES = [
  {
    id: 'All Images',
    label: 'All Images',
    stripTitle: null,
    iconName: 'Grid',
  },
  {
    id: 'Site Photos',
    label: 'Site Photos',
    stripTitle: 'Site Photograph',
    stripNote: null,
    iconName: 'Camera',
  },
  {
    id: 'Aerial Views',
    label: 'Aerial Views',
    stripTitle: 'Aerial / Drone View',
    stripNote: null,
    iconName: 'Plane',
  },
  {
    id: 'Layout Plan',
    label: 'Layout Plan',
    stripTitle: 'Layout Plan',
    stripNote: null,
    iconName: 'Layers',
  },
  {
    id: '3D Visualisations',
    label: '3D Visualisations',
    stripTitle: 'Architectural Visualisation (CGI)',
    stripNote: null,
    iconName: 'Box',
  },
  {
    id: 'Progress Updates',
    label: 'Progress Updates',
    stripTitle: 'Progress Update',
    stripNote: '(only if dated and verified)',
    iconName: 'ChartBar',
  },
];

// Curated 4 Featured Views for Section 03 (Matches Reference Screenshot)
// Note: Card 01 and Card 04 are CGI renderings and are accurately labelled as Architectural Visualisation (CGI).
export const FEATURED_GALLERY_ITEMS = [
  {
    id: 'featured-01',
    src: entranceGateImg,
    title: 'Project Overview',
    caption: 'Main entrance view of Manodhya Residency.',
    category: '3D Visualisations',
    imageType: 'ARCHITECTURAL VISUALISATION (CGI)',
    alt: 'Main entrance architectural visualisation of Manodhya Residency',
    approvalStatus: 'approved',
  },
  {
    id: 'featured-02',
    src: aerialLayoutImg,
    title: 'Aerial View',
    caption: 'Aerial perspective of the project layout and surrounding area.',
    category: 'Aerial Views',
    imageType: 'AERIAL / DRONE VIEW',
    alt: 'Aerial perspective of the Manodhya Residency plotted colony layout',
    approvalStatus: 'approved',
  },
  {
    id: 'featured-03',
    src: masterPlan2dImg,
    title: 'Colony Layout',
    caption: 'Approved layout plan reference for plot arrangement.',
    category: 'Layout Plan',
    imageType: 'LAYOUT PLAN',
    alt: 'Master layout plan reference showing plot arrangement at Manodhya Residency',
    approvalStatus: 'approved',
  },
  {
    id: 'featured-04',
    src: internalRoadImg,
    title: 'Road Layout (CGI)',
    caption: 'Illustrative view of internal roads and landscaping.',
    category: '3D Visualisations',
    imageType: 'ARCHITECTURAL VISUALISATION (CGI)',
    alt: 'Architectural visualisation of wide internal roads and avenue trees',
    approvalStatus: 'approved',
  },
];

// Main Gallery Items for Section 04 (Explore by Category Grid)
// IMPORTANT: Only items with `approvalStatus: 'approved'` are rendered publicly.
// When actual verified site photographs or dated progress updates are supplied,
// import them above and change their `approvalStatus` from 'pending' to 'approved'.
export const GALLERY_ITEMS = [
  {
    id: 'gal-01',
    src: entranceGateImg,
    title: 'Project Entrance (CGI)',
    caption: 'Main entrance architectural visualisation with project branding.',
    category: '3D Visualisations',
    imageType: 'ARCHITECTURAL VISUALISATION (CGI)',
    alt: 'Manodhya Residency main entrance gate visualisation',
    date: null,
    approvalStatus: 'approved',
  },
  {
    id: 'gal-02',
    src: greenLandscapeImg,
    title: 'Landscape Concept (CGI)',
    caption: 'Illustrative view of the planned green landscape area.',
    category: '3D Visualisations',
    imageType: 'ARCHITECTURAL VISUALISATION (CGI)',
    alt: 'Illustrative view of the planned landscaped garden and gazebo',
    date: null,
    approvalStatus: 'approved',
  },
  {
    id: 'gal-03',
    src: aerialLayoutImg,
    title: 'Project Layout (Aerial)',
    caption: 'Aerial view showing the overall project layout and internal roads.',
    category: 'Aerial Views',
    imageType: 'AERIAL / DRONE VIEW',
    alt: 'Aerial overview showing plot blocks and internal roads',
    date: null,
    approvalStatus: 'approved',
  },
  {
    id: 'gal-04',
    src: internalRoadImg,
    title: 'Internal Road (CGI)',
    caption: 'Illustrative view of the internal road with landscaping.',
    category: '3D Visualisations',
    imageType: 'ARCHITECTURAL VISUALISATION (CGI)',
    alt: 'Illustrative internal road visualisation with street lighting',
    date: null,
    approvalStatus: 'approved',
  },
  {
    id: 'gal-05',
    src: masterPlan2dImg,
    title: 'Master Layout Plan',
    caption: 'Layout plan reference for plot sections and road network.',
    category: 'Layout Plan',
    imageType: 'LAYOUT PLAN',
    alt: 'Master layout plan reference for Manodhya Residency',
    date: null,
    approvalStatus: 'approved',
  },
  {
    id: 'gal-06',
    src: clubhouseConceptImg,
    title: 'Common Area (Concept)',
    caption: 'Proposed common-area architectural visualisation.',
    category: '3D Visualisations',
    imageType: 'ARCHITECTURAL VISUALISATION (CGI)',
    alt: 'Proposed common facility architectural concept',
    date: null,
    approvalStatus: 'approved',
  },
  // Placeholder example for actual site photograph — kept 'pending' so CGI is never shown as a site photo
  {
    id: 'gal-site-placeholder',
    src: entranceGateImg,
    title: 'Current Site View',
    caption: 'Open view of the project site and surroundings.',
    category: 'Site Photos',
    imageType: 'SITE PHOTOGRAPH',
    alt: 'Current site photograph of Manodhya Residency',
    date: null, // Add verified date only when approved
    approvalStatus: 'pending',
  },
];

// Helper to retrieve only approved gallery items
export const APPROVED_GALLERY_ITEMS = GALLERY_ITEMS.filter(
  (item) => item.approvalStatus === 'approved'
);

export const APPROVED_FEATURED_ITEMS = FEATURED_GALLERY_ITEMS.filter(
  (item) => item.approvalStatus === 'approved'
);