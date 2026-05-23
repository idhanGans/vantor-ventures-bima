export const GET_CASE_STUDIES = `
  query GetCaseStudies($category: String) {
    caseStudies(where: { category: $category }) {
      nodes {
        id
        title
        slug
        featuredImage {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        caseStudyFields {
          clientName
          category
          description
          results
          metrics {
            label
            value
            suffix
          }
        }
      }
    }
  }
`;

export const GET_TEAM_MEMBERS = `
  query GetTeamMembers {
    teamMembers(first: 20) {
      nodes {
        id
        title
        teamMemberFields {
          role
          bio
          photo {
            sourceUrl
            altText
          }
          linkedin
          twitter
        }
      }
    }
  }
`;

export const GET_METRICS = `
  query GetMetrics($page: String) {
    metrics(where: { pageAssignment: $page }) {
      nodes {
        metricFields {
          label
          value
          suffix
          icon
        }
      }
    }
  }
`;

export const GET_GLOBAL_SETTINGS = `
  query GetGlobalSettings {
    acfOptionsGlobal {
      globalSettings {
        companyName
        tagline
        email
        phone
        address
        linkedin
        twitter
        instagram
      }
    }
  }
`;

export const GET_SERVICES = `
  query GetServices {
    services {
      nodes {
        id
        title
        serviceFields {
          description
          icon
          verticalPage
          accentColor
        }
      }
    }
  }
`;

export const GET_PAGE_CONTENT = `
  query GetPageContent($slug: String!) {
    page(id: $slug, where: "slug") {
      title
      pageFields {
        heroHeadline
        heroDescription
        heroLabel
        sections {
          type
          heading
          content
          items
        }
      }
    }
  }
`;
