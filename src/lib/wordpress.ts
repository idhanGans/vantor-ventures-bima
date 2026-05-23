import { GraphQLClient } from "graphql-request";
import type {
  WPImage,
  WPMetric,
  WPCaseStudy,
  WPTeamMember,
  WPService,
  WPGlobalSettings,
  WPPageContent,
} from "@/types/wordpress";
import * as queries from "./queries";

const endpoint =
  process.env.WORDPRESS_GRAPHQL_URL || "https://cms.vantorventures.com/graphql";

const client = new GraphQLClient(endpoint);

type GraphQLImage = {
  sourceUrl?: string | null;
  altText?: string | null;
  mediaDetails?: {
    width?: number | null;
    height?: number | null;
  } | null;
};

type CaseStudyNode = {
  id?: string | null;
  title?: string | null;
  slug?: string | null;
  featuredImage?: {
    node?: GraphQLImage | null;
  } | null;
  caseStudyFields?: {
    clientName?: string | null;
    category?: string | null;
    description?: string | null;
    results?: string | null;
    metrics?: Array<{
      label?: string | null;
      value?: string | null;
      suffix?: string | null;
    }> | null;
  } | null;
};

type TeamMemberNode = {
  id?: string | null;
  title?: string | null;
  teamMemberFields?: {
    role?: string | null;
    bio?: string | null;
    photo?: GraphQLImage | null;
    linkedin?: string | null;
    twitter?: string | null;
  } | null;
};

type MetricNode = {
  metricFields?: {
    label?: string | null;
    value?: string | null;
    suffix?: string | null;
    icon?: string | null;
  } | null;
};

type ServiceNode = {
  id?: string | null;
  title?: string | null;
  serviceFields?: {
    description?: string | null;
    icon?: string | null;
    verticalPage?: string | null;
    accentColor?: string | null;
  } | null;
};

type PageContentQuery = {
  page?: {
    title?: string | null;
    pageFields?: {
      heroHeadline?: string | null;
      heroDescription?: string | null;
      heroLabel?: string | null;
      sections?: Array<{
        type?: string | null;
        heading?: string | null;
        content?: string | null;
        items?: unknown[] | null;
      }> | null;
    } | null;
  } | null;
};

type CaseStudiesQuery = {
  caseStudies?: {
    nodes?: CaseStudyNode[] | null;
  } | null;
};

type TeamMembersQuery = {
  teamMembers?: {
    nodes?: TeamMemberNode[] | null;
  } | null;
};

type MetricsQuery = {
  metrics?: {
    nodes?: MetricNode[] | null;
  } | null;
};

type ServicesQuery = {
  services?: {
    nodes?: ServiceNode[] | null;
  } | null;
};

type GlobalSettingsQuery = {
  acfOptionsGlobal?: {
    globalSettings?: WPGlobalSettings | null;
  } | null;
};

async function fetchAPI<
  T,
  TVariables extends Record<string, unknown> = Record<string, unknown>,
>(query: string, variables?: TVariables): Promise<T> {
  try {
    if (variables === undefined) {
      return await client.request<T>(query);
    }

    return await client.request<T>(query, ...[variables]);
  } catch (error) {
    console.error("WordPress GraphQL Error:", error);
    throw new Error("Failed to fetch data from WordPress");
  }
}

export async function getHomepageData() {
  const [metrics, cases] = await Promise.all([
    getMetrics("homepage"),
    getCaseStudies(),
  ]);
  return { metrics, cases };
}

export async function getCaseStudies(
  category?: string,
): Promise<WPCaseStudy[]> {
  const data = await fetchAPI<CaseStudiesQuery>(queries.GET_CASE_STUDIES, {
    category,
  });

  return (data.caseStudies?.nodes ?? []).map(
    (node): WPCaseStudy => ({
      id: node.id ?? "",
      title: node.title ?? "",
      slug: node.slug ?? "",
      featuredImage: normalizeImage(node.featuredImage?.node),
      clientName: node.caseStudyFields?.clientName ?? "",
      category: node.caseStudyFields?.category ?? "",
      description: node.caseStudyFields?.description ?? "",
      results: node.caseStudyFields?.results ?? "",
      metrics: (node.caseStudyFields?.metrics ?? []).map((metric) => ({
        label: metric?.label ?? "",
        value: metric?.value ?? "",
        suffix: metric?.suffix ?? "",
        pageAssignment: category || "case-study",
      })),
    }),
  );
}

export async function getTeamMembers(): Promise<WPTeamMember[]> {
  const data = await fetchAPI<TeamMembersQuery>(queries.GET_TEAM_MEMBERS);

  return (data.teamMembers?.nodes ?? []).map(
    (node): WPTeamMember => ({
      id: node.id ?? "",
      name: node.title ?? "",
      role: node.teamMemberFields?.role ?? "",
      bio: node.teamMemberFields?.bio ?? "",
      photo: normalizeImage(node.teamMemberFields?.photo),
      socialLinks: {
        linkedin: node.teamMemberFields?.linkedin ?? undefined,
        twitter: node.teamMemberFields?.twitter ?? undefined,
      },
    }),
  );
}

export async function getMetrics(page?: string): Promise<WPMetric[]> {
  const data = await fetchAPI<MetricsQuery>(queries.GET_METRICS, { page });

  return (data.metrics?.nodes ?? []).map(
    (node): WPMetric => ({
      label: node.metricFields?.label ?? "",
      value: node.metricFields?.value ?? "",
      suffix: node.metricFields?.suffix ?? "",
      icon: node.metricFields?.icon ?? undefined,
      pageAssignment: page || "homepage",
    }),
  );
}

export async function getServices(): Promise<WPService[]> {
  const data = await fetchAPI<ServicesQuery>(queries.GET_SERVICES);

  return (data.services?.nodes ?? []).map(
    (node): WPService => ({
      id: node.id ?? "",
      title: node.title ?? "",
      description: node.serviceFields?.description ?? "",
      icon: node.serviceFields?.icon ?? "",
      verticalPage: node.serviceFields?.verticalPage ?? "",
      accentColor: node.serviceFields?.accentColor ?? "",
    }),
  );
}

export async function getGlobalSettings(): Promise<WPGlobalSettings> {
  const data = await fetchAPI<GlobalSettingsQuery>(queries.GET_GLOBAL_SETTINGS);
  return data.acfOptionsGlobal?.globalSettings || {};
}

export async function getPageContent(slug: string): Promise<WPPageContent> {
  const data = await fetchAPI<PageContentQuery>(queries.GET_PAGE_CONTENT, {
    slug,
  });
  const page = data.page;
  const sections = (page?.pageFields?.sections ?? []).map((section) => ({
    type: section?.type ?? "",
    heading: section?.heading ?? "",
    content: section?.content ?? "",
    items: section?.items ?? [],
  }));

  return {
    title: page?.title ?? "",
    heroHeadline: page?.pageFields?.heroHeadline ?? "",
    heroDescription: page?.pageFields?.heroDescription ?? "",
    heroLabel: page?.pageFields?.heroLabel ?? "",
    sections,
  };
}

function normalizeImage(image?: GraphQLImage | null): WPImage {
  return {
    sourceUrl: image?.sourceUrl ?? "",
    altText: image?.altText ?? "",
    mediaDetails: {
      width: image?.mediaDetails?.width ?? 0,
      height: image?.mediaDetails?.height ?? 0,
    },
  };
}
