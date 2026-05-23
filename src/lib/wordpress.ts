import { GraphQLClient } from 'graphql-request';
import {
  WPImage, WPMetric, WPCaseStudy, WPTeamMember,
  WPService, WPGlobalSettings, WPPageContent
} from '@/types/wordpress';
import * as queries from './queries';

const endpoint = process.env.WORDPRESS_GRAPHQL_URL || 'https://cms.vantorventures.com/graphql';

const client = new GraphQLClient(endpoint);

async function fetchAPI<T>(query: string, variables?: Record<string, any>): Promise<T> {
  try {
    return await client.request<T>(query, variables);
  } catch (error) {
    console.error('WordPress GraphQL Error:', error);
    throw new Error('Failed to fetch data from WordPress');
  }
}

export async function getHomepageData() {
  // Combined fetch for homepage
  const [metrics, cases] = await Promise.all([
    getMetrics('homepage'),
    getCaseStudies()
  ]);
  return { metrics, cases };
}

export async function getCaseStudies(category?: string): Promise<WPCaseStudy[]> {
  const data = await fetchAPI<any>(queries.GET_CASE_STUDIES, { category });
  return data.caseStudies.nodes.map((node: any) => ({
    id: node.id,
    title: node.title,
    slug: node.slug,
    featuredImage: node.featuredImage?.node,
    clientName: node.caseStudyFields?.clientName,
    category: node.caseStudyFields?.category,
    description: node.caseStudyFields?.description,
    results: node.caseStudyFields?.results,
    metrics: node.caseStudyFields?.metrics || [],
  }));
}

export async function getTeamMembers(): Promise<WPTeamMember[]> {
  const data = await fetchAPI<any>(queries.GET_TEAM_MEMBERS);
  return data.teamMembers.nodes.map((node: any) => ({
    id: node.id,
    name: node.title,
    role: node.teamMemberFields?.role,
    bio: node.teamMemberFields?.bio,
    photo: node.teamMemberFields?.photo,
    socialLinks: {
      linkedin: node.teamMemberFields?.linkedin,
      twitter: node.teamMemberFields?.twitter,
    },
  }));
}

export async function getMetrics(page?: string): Promise<WPMetric[]> {
  const data = await fetchAPI<any>(queries.GET_METRICS, { page });
  return data.metrics.nodes.map((node: any) => ({
    ...node.metricFields,
    pageAssignment: page || 'homepage',
  }));
}

export async function getServices(): Promise<WPService[]> {
  const data = await fetchAPI<any>(queries.GET_SERVICES);
  return data.services.nodes.map((node: any) => ({
    id: node.id,
    title: node.title,
    description: node.serviceFields?.description,
    icon: node.serviceFields?.icon,
    verticalPage: node.serviceFields?.verticalPage,
    accentColor: node.serviceFields?.accentColor,
  }));
}

export async function getGlobalSettings(): Promise<WPGlobalSettings> {
  const data = await fetchAPI<any>(queries.GET_GLOBAL_SETTINGS);
  return data.acfOptionsGlobal?.globalSettings || {};
}

export async function getPageContent(slug: string): Promise<WPPageContent> {
  const data = await fetchAPI<any>(queries.GET_PAGE_CONTENT, { slug });
  const page = data.page;
  return {
    title: page.title,
    heroHeadline: page.pageFields?.heroHeadline,
    heroDescription: page.pageFields?.heroDescription,
    heroLabel: page.pageFields?.heroLabel,
    sections: page.pageFields?.sections || [],
  };
}
