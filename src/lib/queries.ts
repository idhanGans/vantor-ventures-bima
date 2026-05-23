export const GET_CASE_STUDIES = `query GetCaseStudies($category: String) { caseStudies(where: {categoryName: $category}) { nodes { id title slug featuredImage { node { sourceUrl altText mediaDetails { width height } } } caseStudyFields { clientName category description results metrics { label value suffix } } } } }`;

export const GET_TEAM_MEMBERS = `query GetTeamMembers { teamMembers { nodes { id title teamMemberFields { role bio photo { sourceUrl altText mediaDetails { width height } } linkedin twitter } } } }`;

export const GET_METRICS = `query GetMetrics($page: String) { metrics(where: {page: $page}) { nodes { metricFields { label value suffix icon } } } }`;

export const GET_SERVICES = `query GetServices { services { nodes { id title serviceFields { description icon verticalPage accentColor } } } }`;

export const GET_GLOBAL_SETTINGS = `query GetGlobalSettings { acfOptionsGlobal { globalSettings { companyName companyLogo { sourceUrl } socialLinks { linkedin twitter } } } }`;

export const GET_PAGE_CONTENT = `query GetPageContent($slug: String!) { pageBy(uri: $slug) { title pageFields { heroHeadline heroDescription heroLabel sections { type heading content items } } } }`;
