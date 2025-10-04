/**
 * Authentication utilities and types for Wix client
 */

import { createClient, OAuthStrategy } from "@wix/sdk";
import { products, collections } from "@wix/stores";
import { currentCart, orders } from "@wix/ecom";
import { members } from "@wix/members";
import { redirects } from '@wix/redirects';
import Cookies from "js-cookie";

// Comprehensive user roles and permissions based on all Wix SDK modules
export type UserRole = 
  | 'owner'           // Site owner with full access
  | 'admin'           // Site administrator
  | 'member'          // Regular member
  | 'authenticated'   // Authenticated user without member access
  | 'premium'         // Premium member with enhanced features
  | 'moderator'       // Content moderator
  | 'editor'          // Content editor
  | 'contributor'     // Content contributor
  | 'customer'        // E-commerce customer
  | 'subscriber'      // Newsletter subscriber
  | 'guest';          // Guest user

export interface UserPermissions {
  // Core permissions
  canManageMembers?: boolean;
  canManageContent?: boolean;
  canManageOrders?: boolean;
  canManageBookings?: boolean;
  canManageEvents?: boolean;
  canManageForms?: boolean;
  canManageGroups?: boolean;
  canManagePricingPlans?: boolean;
  canProcessPayments?: boolean;
  canAccessAnalytics?: boolean;
  canManageSettings?: boolean;
  
  // E-commerce permissions
  canManageProducts?: boolean;
  canManageCollections?: boolean;
  canManageInventory?: boolean;
  canManageDiscounts?: boolean;
  canManageCoupons?: boolean;
  canManageShipping?: boolean;
  canManageTaxes?: boolean;
  
  // CRM permissions
  canManageContacts?: boolean;
  canManageLeads?: boolean;
  canAccessCRM?: boolean;
  canManageSegments?: boolean;
  canManageAutomations?: boolean;
  
  // Content permissions
  canCreateContent?: boolean;
  canEditContent?: boolean;
  canDeleteContent?: boolean;
  canPublishContent?: boolean;
  canManageMedia?: boolean;
  canManageSEO?: boolean;
  
  // Member management
  canInviteMembers?: boolean;
  canRemoveMembers?: boolean;
  canModerateMembers?: boolean;
  canManageMemberGroups?: boolean;
  canAssignRoles?: boolean;
  
  // Data management
  canManageData?: boolean;
  canExportData?: boolean;
  canImportData?: boolean;
  canManageDatabase?: boolean;
  
  // Communication permissions
  canSendNotifications?: boolean;
  canManageEmailMarketing?: boolean;
  canManageSMS?: boolean;
  canManagePushNotifications?: boolean;
  
  // Review and feedback
  canManageReviews?: boolean;
  canModerateReviews?: boolean;
  canRespondToReviews?: boolean;
  
  // Search and discovery
  canManageSearch?: boolean;
  canManageTags?: boolean;
  canManageURLs?: boolean;
  canManageRedirects?: boolean;
  
  // Advanced features
  canManageIntegrations?: boolean;
  canManageWebhooks?: boolean;
  canAccessAPIs?: boolean;
  canManageCustomFields?: boolean;
  canManageWorkflows?: boolean;
}

// Types for user data
export interface User {
  _id?: string;
  contactId?: string;
  loginEmail?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  role?: UserRole;
  permissions?: UserPermissions;
  contact?: {
    firstName?: string;
    lastName?: string;
    phones?: string[];
    emails?: string[];
    addresses?: Array<{
      street?: string;
      city?: string;
      state?: string;
      country?: string;
      postalCode?: string;
    }>;
  };
  profile?: {
    nickname?: string;
    picture?: string;
    firstName?: string;
    lastName?: string;
    bio?: string;
    website?: string;
    socialMedia?: {
      facebook?: string;
      twitter?: string;
      instagram?: string;
      linkedin?: string;
    };
  };
  privacyStatus?: 'PUBLIC' | 'PRIVATE' | 'FRIENDS';
  status?: 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED';
  member?: {
    _id?: string;
    loginEmail?: string;
    contact?: {
      firstName?: string;
      lastName?: string;
      emails?: string[];
    };
    profile?: {
      nickname?: string;
      picture?: string;
    };
  };
  // Enhanced member data
  memberSince?: string;
  lastLogin?: string;
  isVerified?: boolean;
  subscriptionTier?: 'free' | 'premium' | 'enterprise';
  customFields?: Record<string, unknown>;
  // E-commerce specific
  customerId?: string;
  totalOrders?: number;
  totalSpent?: number;
  // Group memberships
  groupIds?: string[];
  // Pricing plan
  pricingPlanId?: string;
  // Preferences
  preferences?: {
    emailNotifications?: boolean;
    smsNotifications?: boolean;
    pushNotifications?: boolean;
    language?: string;
    timezone?: string;
  };
}

export interface AuthTokens {
  refreshToken?: {
    value: string;
    expiresAt: number;
  };
  accessToken?: {
    value: string;
    expiresAt: number;
  };
}

export interface AuthResponse {
  success: boolean;
  error?: string;
  requiresVerification?: boolean;
  user?: User;
}

// GUID validation utility
const isValidGuid = (id: string | undefined | null): boolean => {
  if (!id) return false;
  const guidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return guidRegex.test(id);
};

// Permission management utilities
export const getDefaultPermissions = (role: UserRole): UserPermissions => {
  switch (role) {
    case 'owner':
      return {
        // Full access to everything
        canManageMembers: true,
        canManageContent: true,
        canManageOrders: true,
        canManageBookings: true,
        canManageEvents: true,
        canManageForms: true,
        canManageGroups: true,
        canManagePricingPlans: true,
        canProcessPayments: true,
        canAccessAnalytics: true,
        canManageSettings: true,
        canManageProducts: true,
        canManageCollections: true,
        canManageInventory: true,
        canManageDiscounts: true,
        canManageCoupons: true,
        canManageShipping: true,
        canManageTaxes: true,
        canManageContacts: true,
        canManageLeads: true,
        canAccessCRM: true,
        canManageSegments: true,
        canManageAutomations: true,
        canCreateContent: true,
        canEditContent: true,
        canDeleteContent: true,
        canPublishContent: true,
        canManageMedia: true,
        canManageSEO: true,
        canInviteMembers: true,
        canRemoveMembers: true,
        canModerateMembers: true,
        canManageMemberGroups: true,
        canAssignRoles: true,
        canManageData: true,
        canExportData: true,
        canImportData: true,
        canManageDatabase: true,
        canSendNotifications: true,
        canManageEmailMarketing: true,
        canManageSMS: true,
        canManagePushNotifications: true,
        canManageReviews: true,
        canModerateReviews: true,
        canRespondToReviews: true,
        canManageSearch: true,
        canManageTags: true,
        canManageURLs: true,
        canManageRedirects: true,
        canManageIntegrations: true,
        canManageWebhooks: true,
        canAccessAPIs: true,
        canManageCustomFields: true,
        canManageWorkflows: true,
      };
    case 'admin':
      return {
        // Most permissions except some owner-only features
        canManageMembers: true,
        canManageContent: true,
        canManageOrders: true,
        canManageBookings: true,
        canManageEvents: true,
        canManageForms: true,
        canManageGroups: true,
        canManagePricingPlans: true,
        canProcessPayments: true,
        canAccessAnalytics: true,
        canManageSettings: false, // Owner only
        canManageProducts: true,
        canManageCollections: true,
        canManageInventory: true,
        canManageDiscounts: true,
        canManageCoupons: true,
        canManageShipping: true,
        canManageTaxes: true,
        canManageContacts: true,
        canManageLeads: true,
        canAccessCRM: true,
        canManageSegments: true,
        canManageAutomations: true,
        canCreateContent: true,
        canEditContent: true,
        canDeleteContent: true,
        canPublishContent: true,
        canManageMedia: true,
        canManageSEO: true,
        canInviteMembers: true,
        canRemoveMembers: true,
        canModerateMembers: true,
        canManageMemberGroups: true,
        canAssignRoles: true,
        canManageData: true,
        canExportData: true,
        canImportData: true,
        canManageDatabase: true,
        canSendNotifications: true,
        canManageEmailMarketing: true,
        canManageSMS: true,
        canManagePushNotifications: true,
        canManageReviews: true,
        canModerateReviews: true,
        canRespondToReviews: true,
        canManageSearch: true,
        canManageTags: true,
        canManageURLs: true,
        canManageRedirects: true,
        canManageIntegrations: true,
        canManageWebhooks: true,
        canAccessAPIs: true,
        canManageCustomFields: true,
        canManageWorkflows: true,
      };
    case 'premium':
      return {
        // Enhanced member permissions
        canManageMembers: false,
        canManageContent: true,
        canManageOrders: true,
        canManageBookings: true,
        canManageEvents: true,
        canManageForms: true,
        canManageGroups: true,
        canManagePricingPlans: false,
        canProcessPayments: false,
        canAccessAnalytics: true,
        canManageSettings: false,
        canManageProducts: false,
        canManageCollections: false,
        canManageInventory: false,
        canManageDiscounts: false,
        canManageCoupons: false,
        canManageShipping: false,
        canManageTaxes: false,
        canManageContacts: true,
        canManageLeads: false,
        canAccessCRM: true,
        canManageSegments: false,
        canManageAutomations: false,
        canCreateContent: true,
        canEditContent: true,
        canDeleteContent: false,
        canPublishContent: true,
        canManageMedia: true,
        canManageSEO: false,
        canInviteMembers: true,
        canRemoveMembers: false,
        canModerateMembers: false,
        canManageMemberGroups: false,
        canAssignRoles: false,
        canManageData: false,
        canExportData: false,
        canImportData: false,
        canManageDatabase: false,
        canSendNotifications: false,
        canManageEmailMarketing: false,
        canManageSMS: false,
        canManagePushNotifications: false,
        canManageReviews: false,
        canModerateReviews: false,
        canRespondToReviews: true,
        canManageSearch: false,
        canManageTags: false,
        canManageURLs: false,
        canManageRedirects: false,
        canManageIntegrations: false,
        canManageWebhooks: false,
        canAccessAPIs: false,
        canManageCustomFields: false,
        canManageWorkflows: false,
      };
    case 'moderator':
      return {
        // Content moderation permissions
        canManageMembers: false,
        canManageContent: true,
        canManageOrders: false,
        canManageBookings: false,
        canManageEvents: true,
        canManageForms: true,
        canManageGroups: true,
        canManagePricingPlans: false,
        canProcessPayments: false,
        canAccessAnalytics: true,
        canManageSettings: false,
        canManageProducts: false,
        canManageCollections: false,
        canManageInventory: false,
        canManageDiscounts: false,
        canManageCoupons: false,
        canManageShipping: false,
        canManageTaxes: false,
        canManageContacts: true,
        canManageLeads: false,
        canAccessCRM: false,
        canManageSegments: false,
        canManageAutomations: false,
        canCreateContent: true,
        canEditContent: true,
        canDeleteContent: true,
        canPublishContent: true,
        canManageMedia: true,
        canManageSEO: false,
        canInviteMembers: false,
        canRemoveMembers: false,
        canModerateMembers: true,
        canManageMemberGroups: false,
        canAssignRoles: false,
        canManageData: false,
        canExportData: false,
        canImportData: false,
        canManageDatabase: false,
        canSendNotifications: false,
        canManageEmailMarketing: false,
        canManageSMS: false,
        canManagePushNotifications: false,
        canManageReviews: true,
        canModerateReviews: true,
        canRespondToReviews: true,
        canManageSearch: false,
        canManageTags: true,
        canManageURLs: false,
        canManageRedirects: false,
        canManageIntegrations: false,
        canManageWebhooks: false,
        canAccessAPIs: false,
        canManageCustomFields: false,
        canManageWorkflows: false,
      };
    case 'editor':
      return {
        // Content editing permissions
        canManageMembers: false,
        canManageContent: true,
        canManageOrders: false,
        canManageBookings: false,
        canManageEvents: true,
        canManageForms: true,
        canManageGroups: false,
        canManagePricingPlans: false,
        canProcessPayments: false,
        canAccessAnalytics: false,
        canManageSettings: false,
        canManageProducts: false,
        canManageCollections: false,
        canManageInventory: false,
        canManageDiscounts: false,
        canManageCoupons: false,
        canManageShipping: false,
        canManageTaxes: false,
        canManageContacts: false,
        canManageLeads: false,
        canAccessCRM: false,
        canManageSegments: false,
        canManageAutomations: false,
        canCreateContent: true,
        canEditContent: true,
        canDeleteContent: false,
        canPublishContent: true,
        canManageMedia: true,
        canManageSEO: true,
        canInviteMembers: false,
        canRemoveMembers: false,
        canModerateMembers: false,
        canManageMemberGroups: false,
        canAssignRoles: false,
        canManageData: false,
        canExportData: false,
        canImportData: false,
        canManageDatabase: false,
        canSendNotifications: false,
        canManageEmailMarketing: false,
        canManageSMS: false,
        canManagePushNotifications: false,
        canManageReviews: false,
        canModerateReviews: false,
        canRespondToReviews: false,
        canManageSearch: false,
        canManageTags: true,
        canManageURLs: true,
        canManageRedirects: false,
        canManageIntegrations: false,
        canManageWebhooks: false,
        canAccessAPIs: false,
        canManageCustomFields: false,
        canManageWorkflows: false,
      };
    case 'contributor':
      return {
        // Basic content contribution permissions
        canManageMembers: false,
        canManageContent: false,
        canManageOrders: false,
        canManageBookings: false,
        canManageEvents: false,
        canManageForms: false,
        canManageGroups: false,
        canManagePricingPlans: false,
        canProcessPayments: false,
        canAccessAnalytics: false,
        canManageSettings: false,
        canManageProducts: false,
        canManageCollections: false,
        canManageInventory: false,
        canManageDiscounts: false,
        canManageCoupons: false,
        canManageShipping: false,
        canManageTaxes: false,
        canManageContacts: false,
        canManageLeads: false,
        canAccessCRM: false,
        canManageSegments: false,
        canManageAutomations: false,
        canCreateContent: true,
        canEditContent: false,
        canDeleteContent: false,
        canPublishContent: false,
        canManageMedia: false,
        canManageSEO: false,
        canInviteMembers: false,
        canRemoveMembers: false,
        canModerateMembers: false,
        canManageMemberGroups: false,
        canAssignRoles: false,
        canManageData: false,
        canExportData: false,
        canImportData: false,
        canManageDatabase: false,
        canSendNotifications: false,
        canManageEmailMarketing: false,
        canManageSMS: false,
        canManagePushNotifications: false,
        canManageReviews: false,
        canModerateReviews: false,
        canRespondToReviews: false,
        canManageSearch: false,
        canManageTags: false,
        canManageURLs: false,
        canManageRedirects: false,
        canManageIntegrations: false,
        canManageWebhooks: false,
        canAccessAPIs: false,
        canManageCustomFields: false,
        canManageWorkflows: false,
      };
    case 'customer':
      return {
        // E-commerce customer permissions
        canManageMembers: false,
        canManageContent: false,
        canManageOrders: false,
        canManageBookings: false,
        canManageEvents: false,
        canManageForms: false,
        canManageGroups: false,
        canManagePricingPlans: false,
        canProcessPayments: false,
        canAccessAnalytics: false,
        canManageSettings: false,
        canManageProducts: false,
        canManageCollections: false,
        canManageInventory: false,
        canManageDiscounts: false,
        canManageCoupons: false,
        canManageShipping: false,
        canManageTaxes: false,
        canManageContacts: false,
        canManageLeads: false,
        canAccessCRM: false,
        canManageSegments: false,
        canManageAutomations: false,
        canCreateContent: false,
        canEditContent: false,
        canDeleteContent: false,
        canPublishContent: false,
        canManageMedia: false,
        canManageSEO: false,
        canInviteMembers: false,
        canRemoveMembers: false,
        canModerateMembers: false,
        canManageMemberGroups: false,
        canAssignRoles: false,
        canManageData: false,
        canExportData: false,
        canImportData: false,
        canManageDatabase: false,
        canSendNotifications: false,
        canManageEmailMarketing: false,
        canManageSMS: false,
        canManagePushNotifications: false,
        canManageReviews: false,
        canModerateReviews: false,
        canRespondToReviews: true,
        canManageSearch: false,
        canManageTags: false,
        canManageURLs: false,
        canManageRedirects: false,
        canManageIntegrations: false,
        canManageWebhooks: false,
        canAccessAPIs: false,
        canManageCustomFields: false,
        canManageWorkflows: false,
      };
    case 'member':
    case 'authenticated':
    case 'subscriber':
    case 'guest':
    default:
      return {
        // Basic member permissions
        canManageMembers: false,
        canManageContent: false,
        canManageOrders: false,
        canManageBookings: false,
        canManageEvents: false,
        canManageForms: false,
        canManageGroups: false,
        canManagePricingPlans: false,
        canProcessPayments: false,
        canAccessAnalytics: false,
        canManageSettings: false,
        canManageProducts: false,
        canManageCollections: false,
        canManageInventory: false,
        canManageDiscounts: false,
        canManageCoupons: false,
        canManageShipping: false,
        canManageTaxes: false,
        canManageContacts: false,
        canManageLeads: false,
        canAccessCRM: false,
        canManageSegments: false,
        canManageAutomations: false,
        canCreateContent: false,
        canEditContent: false,
        canDeleteContent: false,
        canPublishContent: false,
        canManageMedia: false,
        canManageSEO: false,
        canInviteMembers: false,
        canRemoveMembers: false,
        canModerateMembers: false,
        canManageMemberGroups: false,
        canAssignRoles: false,
        canManageData: false,
        canExportData: false,
        canImportData: false,
        canManageDatabase: false,
        canSendNotifications: false,
        canManageEmailMarketing: false,
        canManageSMS: false,
        canManagePushNotifications: false,
        canManageReviews: false,
        canModerateReviews: false,
        canRespondToReviews: false,
        canManageSearch: false,
        canManageTags: false,
        canManageURLs: false,
        canManageRedirects: false,
        canManageIntegrations: false,
        canManageWebhooks: false,
        canAccessAPIs: false,
        canManageCustomFields: false,
        canManageWorkflows: false,
      };
  }
};

// Enhanced registration options interface
export interface EnhancedRegistrationOptions {
  privacyStatus?: 'PUBLIC' | 'PRIVATE' | 'FRIENDS';
  contactInfo?: {
    phones?: string[];
    addresses?: Array<{
      street?: string;
      city?: string;
      state?: string;
      country?: string;
      postalCode?: string;
    }>;
  };
  profile?: {
    bio?: string;
    website?: string;
    socialMedia?: {
      facebook?: string;
      twitter?: string;
      instagram?: string;
      linkedin?: string;
    };
  };
  role?: UserRole;
  subscriptionTier?: 'free' | 'premium' | 'enterprise';
  customFields?: Record<string, unknown>;
  autoApprove?: boolean;
  sendWelcomeEmail?: boolean;
  addToGroups?: string[]; // Group IDs to add user to
  assignPricingPlan?: string; // Pricing plan ID
  // Enhanced options for maximum permissions
  enableAllFeatures?: boolean;
  grantAdminAccess?: boolean;
  enableEcommerce?: boolean;
  enableCRM?: boolean;
  enableAnalytics?: boolean;
  enableContentManagement?: boolean;
  enableMemberManagement?: boolean;
  enableCommunicationTools?: boolean;
  enableDataManagement?: boolean;
  enableAdvancedFeatures?: boolean;
}

// Cookie management utilities
export const COOKIE_OPTIONS = {
  expires: 30, // 30 days
  path: "/",
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
};

export const setAuthCookie = (token: unknown): void => {
  try {
    Cookies.set("refreshToken", JSON.stringify(token), COOKIE_OPTIONS);
    triggerCookieChange();
  } catch (error) {
    console.error('Failed to set auth cookie:', error);
  }
};

export const getAuthCookie = (): unknown => {
  try {
    const token = Cookies.get("refreshToken");
    return token ? JSON.parse(token) : null;
  } catch (error) {
    console.error('Failed to get auth cookie:', error);
    return null;
  }
};

export const removeAuthCookie = (): void => {
  try {
    Cookies.remove("refreshToken", { path: "/" });
    triggerCookieChange();
  } catch (error) {
    console.error('Failed to remove auth cookie:', error);
  }
};

// Helper function to trigger cookie change event
export const triggerCookieChange = (): void => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('cookieChange'));
  }
};

// Create Wix client with current tokens
export const createWixClient = () => {
  const refreshToken = getAuthCookie();
  
  if (!process.env.NEXT_PUBLIC_WIX_CLIENT_ID) {
    throw new Error("NEXT_PUBLIC_WIX_CLIENT_ID is not defined in environment variables");
  }
  
  return createClient({
    modules: {
      // Available modules
      products,
      collections,
      currentCart,
      orders,
      redirects,
      members
    },
    auth: OAuthStrategy({
      clientId: process.env.NEXT_PUBLIC_WIX_CLIENT_ID,
      tokens: {
        refreshToken: (refreshToken && typeof refreshToken === 'object' && 'value' in refreshToken && 'role' in refreshToken) 
          ? refreshToken as { role: "user"; value: string }
          : { role: "user" as const, value: "" } as { role: "user"; value: string },
        accessToken: { value: "", expiresAt: Date.now() },
      },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any),
  });
};

// User data processing utilities
export const processUserData = (memberData: unknown): User | undefined => {
  if (!memberData) return undefined;

  const data = memberData as Record<string, unknown>; // Type assertion for member data
  const user: User = {
    _id: isValidGuid(data._id as string) ? (data._id as string) : undefined,
    contactId: isValidGuid(data.contactId as string) ? (data.contactId as string) : undefined,
    loginEmail: data.loginEmail as string,
    email: (data.loginEmail as string) || (data.contact as { emails?: string[] })?.emails?.[0],
    firstName: (data.contact as { firstName?: string })?.firstName || (data.profile as { firstName?: string })?.firstName || (data.firstName as string),
    lastName: (data.contact as { lastName?: string })?.lastName || (data.profile as { lastName?: string })?.lastName || (data.lastName as string),
    contact: data.contact as User['contact'],
    profile: data.profile as User['profile'],
    privacyStatus: data.privacyStatus as User['privacyStatus'],
    status: data.status as User['status'],
  };

  // Create full name
  if (user.firstName && user.lastName) {
    user.fullName = `${user.firstName} ${user.lastName}`;
  } else if (user.firstName) {
    user.fullName = user.firstName;
  } else if (user.lastName) {
    user.fullName = user.lastName;
  }

  // Determine role based on available data
  // This is a basic implementation - you might need to adjust based on your Wix setup
  if (data.role) {
    user.role = data.role as UserRole;
  } else if (data.isOwner) {
    user.role = 'owner';
  } else if (data.isAdmin) {
    user.role = 'admin';
  } else {
    user.role = 'member';
  }

  // Add permissions based on role
  user.permissions = getDefaultPermissions(user.role);

  // Add additional user data
  user.memberSince = (data.memberSince as string) || (data.createdDate as string);
  user.lastLogin = (data.lastLogin as string) || (data.lastLoginDate as string);
  user.isVerified = (data.isVerified as boolean) || (data.emailVerified as boolean);
  user.subscriptionTier = (data.subscriptionTier as User['subscriptionTier']) || 'free';
  user.customFields = (data.customFields as Record<string, unknown>) || {};
  user.customerId = data.customerId as string;
  user.totalOrders = (data.totalOrders as number) || 0;
  user.totalSpent = (data.totalSpent as number) || 0;
  user.groupIds = (data.groupIds as string[]) || [];
  user.pricingPlanId = data.pricingPlanId as string;
  user.preferences = (data.preferences as User['preferences']) || {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    language: 'en',
    timezone: 'UTC'
  };

  return user;
};

// Authentication state management
export class AuthManager {
  private client: ReturnType<typeof createWixClient>;
  private isInitialized = false;

  constructor() {
    this.client = createWixClient();
  }

  // Initialize authentication state
  async initialize(): Promise<{ isLoggedIn: boolean; user: User | undefined }> {
    try {
      const refreshToken = getAuthCookie();
      
      if (!refreshToken || Object.keys(refreshToken).length === 0) {
        this.isInitialized = true;
        return { isLoggedIn: false, user: undefined };
      }

      // Refresh client with current token
      this.client = createWixClient();

      // Try to get current member to verify authentication
      try {
        const currentMember = await this.client.members.getCurrentMember();
        
        if (currentMember) {
          const user = processUserData(currentMember);
          this.isInitialized = true;
          return { isLoggedIn: true, user };
        }
      } catch (error: unknown) {
        // Check if it's a permission denied error (user has valid token but no member access)
        if ((error as { details?: { applicationError?: { code?: string } } })?.details?.applicationError?.code === 'PERMISSION_DENIED') {
          // User has valid token but no member permissions - consider them logged in
          this.isInitialized = true;
          return { isLoggedIn: true, user: undefined };
        }
        
        // Other errors mean user is not authenticated
        console.warn('Authentication verification failed:', error);
        removeAuthCookie();
      }

      this.isInitialized = true;
      return { isLoggedIn: false, user: undefined };
    } catch (error) {
      console.error('Auth initialization error:', error);
      this.isInitialized = true;
      return { isLoggedIn: false, user: undefined };
    }
  }

  // Login with email and password
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const response = await this.client.auth.login({ email, password });
      
      if (response?.loginState === 'SUCCESS') {
        // Get and store tokens
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const tokens = await (this.client as any).auth?.getTokens?.();
          if (tokens?.refreshToken) {
            setAuthCookie(tokens.refreshToken);
          }
        } catch (tokenError) {
          console.warn("Could not persist tokens:", tokenError);
        }

        // Get user data
        const user = await this.getCurrentUser();
        
        return { success: true, user };
      } else if (response?.loginState === 'EMAIL_VERIFICATION_REQUIRED') {
        return { 
          success: false, 
          requiresVerification: true,
          error: 'Please verify your email address before logging in. Check your inbox for a verification link.'
        };
      } else {
        const errorCode = (response as { errorCode?: string })?.errorCode;
        let errorMessage = 'Login failed';
        
        switch (errorCode) {
          case 'invalidEmail':
          case 'invalidPassword':
            errorMessage = 'Invalid email or password';
            break;
          case 'accountLocked':
            errorMessage = 'Account is temporarily locked. Please try again later.';
            break;
          case 'tooManyAttempts':
            errorMessage = 'Too many login attempts. Please try again later.';
            break;
          case 'emailNotVerified':
            errorMessage = 'Please verify your email address before logging in.';
            break;
          default:
            errorMessage = 'Login failed. Please check your credentials and try again.';
        }
        
        return { success: false, error: errorMessage };
      }
    } catch (error: unknown) {
      console.error("Login error:", error);
      const errorMessage = (error as { message?: string })?.message?.includes('network') 
        ? 'Network error. Please check your connection and try again.'
        : 'Login failed. Please try again.';
      return { success: false, error: errorMessage };
    }
  }

  // Register new user with enhanced options and maximum permissions
  async register(
    email: string, 
    password: string, 
    profile: { 
      firstName: string; 
      lastName: string;
      nickname?: string;
      picture?: string;
      bio?: string;
      website?: string;
      socialMedia?: {
        facebook?: string;
        twitter?: string;
        instagram?: string;
        linkedin?: string;
      };
    },
    options?: EnhancedRegistrationOptions
  ): Promise<AuthResponse> {
    try {
      // Validate password length as per Wix requirements (4-100 ASCII characters)
      if (password.length < 4 || password.length > 100) {
        return { 
          success: false, 
          error: 'Password must be between 4 and 100 characters' 
        };
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return { 
          success: false, 
          error: 'Please enter a valid email address' 
        };
      }

      // Prepare registration data with default options
      // Determine role and permissions
      const userRole = options?.role || (options?.grantAdminAccess ? 'admin' : 'member');
      const userPermissions = getDefaultPermissions(userRole);

      const registrationData = {
        email,
        password,
        profile: {
          firstName: profile.firstName,
          lastName: profile.lastName,
          ...(profile.nickname && { nickname: profile.nickname }),
          ...(profile.picture && { picture: profile.picture }),
          ...(profile.bio && { bio: profile.bio }),
          ...(profile.website && { website: profile.website }),
          ...(profile.socialMedia && { socialMedia: profile.socialMedia }),
        },
        // Enhanced registration options with maximum permissions
        privacyStatus: options?.privacyStatus || 'PUBLIC',
        status: 'APPROVED', // Set member status to approved
        role: userRole,
        permissions: userPermissions,
        subscriptionTier: options?.subscriptionTier || 'premium',
        customFields: {
          ...options?.customFields,
          enableAllFeatures: options?.enableAllFeatures || true,
          grantAdminAccess: options?.grantAdminAccess || false,
          enableEcommerce: options?.enableEcommerce || true,
          enableCRM: options?.enableCRM || true,
          enableAnalytics: options?.enableAnalytics || true,
          enableContentManagement: options?.enableContentManagement || true,
          enableMemberManagement: options?.enableMemberManagement || true,
          enableCommunicationTools: options?.enableCommunicationTools || true,
          enableDataManagement: options?.enableDataManagement || true,
          enableAdvancedFeatures: options?.enableAdvancedFeatures || true,
        },
        preferences: {
          emailNotifications: true,
          smsNotifications: false,
          pushNotifications: true,
          language: 'en',
          timezone: 'UTC'
        },
        ...(options?.contactInfo && { contactInfo: options.contactInfo }),
        ...(options?.addToGroups && { groupIds: options.addToGroups }),
        ...(options?.assignPricingPlan && { pricingPlanId: options.assignPricingPlan }),
      };

      console.log('Registering user with data:', { 
        email, 
        profile: registrationData.profile, 
        privacyStatus: registrationData.privacyStatus,
        status: registrationData.status
      });

      const response = await this.client.auth.register(registrationData);
      
      if (response?.loginState === 'SUCCESS') {
        // Get and store tokens
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const tokens = await (this.client as any).auth?.getTokens?.();
          if (tokens?.refreshToken) {
            setAuthCookie(tokens.refreshToken);
          }
        } catch (tokenError) {
          console.warn("Could not persist tokens:", tokenError);
        }

        // Get user data
        const user = await this.getCurrentUser();
        
        return { success: true, user };
      } else if (response?.loginState === 'OWNER_APPROVAL_REQUIRED') {
        return { 
          success: false, 
          error: 'Registration successful! Please wait for admin approval before logging in.' 
        };
      } else if (response?.loginState === 'EMAIL_VERIFICATION_REQUIRED') {
        return { 
          success: false, 
          error: 'Registration successful! Please check your email to verify your account.' 
        };
      } else {
        const errorMessage = (response as { errorCode?: string })?.errorCode === 'emailAlreadyExists' 
          ? 'An account with this email already exists. Please try logging in instead.' 
          : 'Registration failed. Please try again.';
        return { success: false, error: errorMessage };
      }
    } catch (error: unknown) {
      console.error("Registration error:", error);
      
      // Handle specific error cases
      if ((error as { details?: { applicationError?: { code?: string } } })?.details?.applicationError?.code === 'INVALID_ARGUMENT') {
        return { 
          success: false, 
          error: 'Invalid registration data. Please check your information and try again.' 
        };
      } else if ((error as { message?: string })?.message?.includes('email')) {
        return { 
          success: false, 
          error: 'Email address is already in use. Please try logging in instead.' 
        };
      }
      
      return { 
        success: false, 
        error: 'Registration failed. Please try again later.' 
      };
    }
  }

  // Quick registration with minimal parameters (uses defaults)
  async quickRegister(
    email: string, 
    password: string, 
    firstName: string, 
    lastName: string
  ): Promise<AuthResponse> {
    return this.register(email, password, { firstName, lastName });
  }

  // Comprehensive registration with maximum permissions by default
  async registerWithMaxPermissions(
    email: string,
    password: string,
    profile: {
      firstName: string;
      lastName: string;
      nickname?: string;
      picture?: string;
      bio?: string;
      website?: string;
      socialMedia?: {
        facebook?: string;
        twitter?: string;
        instagram?: string;
        linkedin?: string;
      };
    },
    options?: {
      role?: UserRole;
      grantAdminAccess?: boolean;
      subscriptionTier?: 'free' | 'premium' | 'enterprise';
      customFields?: Record<string, unknown>;
      contactInfo?: {
        phones?: string[];
        addresses?: Array<{
          street?: string;
          city?: string;
          state?: string;
          country?: string;
          postalCode?: string;
        }>;
      };
      addToGroups?: string[];
      assignPricingPlan?: string;
    }
  ): Promise<AuthResponse> {
    const enhancedOptions: EnhancedRegistrationOptions = {
      privacyStatus: 'PUBLIC',
      role: options?.role || (options?.grantAdminAccess ? 'admin' : 'premium'),
      subscriptionTier: options?.subscriptionTier || 'premium',
      customFields: options?.customFields,
      contactInfo: options?.contactInfo,
      addToGroups: options?.addToGroups,
      assignPricingPlan: options?.assignPricingPlan,
      // Enable all features by default for maximum permissions
      enableAllFeatures: true,
      grantAdminAccess: options?.grantAdminAccess || false,
      enableEcommerce: true,
      enableCRM: true,
      enableAnalytics: true,
      enableContentManagement: true,
      enableMemberManagement: true,
      enableCommunicationTools: true,
      enableDataManagement: true,
      enableAdvancedFeatures: true,
      autoApprove: true,
      sendWelcomeEmail: true,
    };

    return this.register(email, password, profile, enhancedOptions);
  }

  // Get current user data with proper member management
  async getCurrentUser(): Promise<User | undefined> {
    try {
      // First try to get current member
      const currentMember = await this.client.members.getCurrentMember();
      return processUserData(currentMember);
    } catch (error: unknown) {
      if ((error as { details?: { applicationError?: { code?: string } } })?.details?.applicationError?.code === 'PERMISSION_DENIED') {
        console.log("User info fetch - permission denied, user may not have member access");
        
        // If user doesn't have member permissions, return a basic user object
        // This allows the app to function even without full member access
        const refreshToken = getAuthCookie();
        if (refreshToken && typeof refreshToken === 'object' && 'value' in refreshToken && refreshToken.value) {
          // Create a minimal user object for authenticated users without member access
          return {
            _id: undefined,
            contactId: undefined,
            loginEmail: undefined,
            email: undefined,
            firstName: undefined,
            lastName: undefined,
            fullName: undefined,
            role: 'authenticated',
            contact: undefined,
            profile: undefined,
            privacyStatus: undefined,
            status: undefined
          };
        }
        
        return undefined;
      }
      console.error("Could not fetch user info:", error);
      return undefined;
    }
  }

  // Get member by ID with proper error handling
  async getMemberById(memberId: string): Promise<User | undefined> {
    try {
      if (!memberId || memberId === 'UNKNOWN') {
        throw new Error('Invalid member ID');
      }
      
      const member = await this.client.members.getMember(memberId);
      return processUserData(member);
    } catch (error: unknown) {
      console.error("Could not fetch member by ID:", error);
      return undefined;
    }
  }

  // Update member with proper permission handling
  async updateMember(memberId: string, updateData: Record<string, unknown>): Promise<{ success: boolean; error?: string }> {
    try {
      if (!memberId || memberId === 'UNKNOWN') {
        throw new Error('Invalid member ID');
      }

      // Validate GUID format
      const guidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      if (!guidRegex.test(memberId)) {
        throw new Error('Invalid GUID format for member ID');
      }

      await this.client.members.updateMember(memberId, updateData);
      return { success: true };
    } catch (error: unknown) {
      console.error("Member update error:", error);
      
      if ((error as { details?: { applicationError?: { code?: string } } })?.details?.applicationError?.code === 'PERMISSION_DENIED') {
        return { 
          success: false, 
          error: 'Permission denied. Please ensure you have proper member permissions.' 
        };
      } else if ((error as { message?: string })?.message?.includes('Invalid member ID')) {
        return { 
          success: false, 
          error: 'Invalid member ID. Please ensure you are properly logged in.' 
        };
      }
      
      return { 
        success: false, 
        error: 'Failed to update member. Please try again.' 
      };
    }
  }

  // Logout
  async logout(): Promise<void> {
    try {
      await this.client.auth.logout(window.location.origin);
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      removeAuthCookie();
    }
  }

  // Send password reset email
  async sendPasswordResetEmail(email: string): Promise<AuthResponse> {
    try {
      await this.client.auth.sendPasswordResetEmail(email, window.location.origin);
      return { success: true };
    } catch (error: unknown) {
      console.error("Password reset error:", error);
      const errorMessage = (error as { message?: string })?.message?.includes('not found') 
        ? 'No account found with this email address.'
        : 'Failed to send password reset email. Please try again.';
      return { success: false, error: errorMessage };
    }
  }

  // Verify email with code
  async verifyEmail(verificationCode: string): Promise<AuthResponse> {
    try {
      const response = await this.client.auth.processVerification({
        verificationCode
      });
      
      if (response?.loginState === 'SUCCESS') {
        // Get and store tokens
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const tokens = await (this.client as any).auth?.getTokens?.();
          if (tokens?.refreshToken) {
            setAuthCookie(tokens.refreshToken);
          }
        } catch (tokenError) {
          console.warn("Could not persist tokens:", tokenError);
        }

        // Get user data
        const user = await this.getCurrentUser();
        
        return { success: true, user };
      } else {
        return { success: false, error: 'Invalid verification code. Please try again.' };
      }
    } catch (error: unknown) {
      console.error("Email verification error:", error);
      return { success: false, error: 'Email verification failed. Please try again.' };
    }
  }

  // Resend verification email
  async resendVerificationEmail(email: string): Promise<AuthResponse> {
    try {
      // Note: This method might not be available in the current Wix SDK version
      // We'll use a fallback approach
      await this.client.auth.sendPasswordResetEmail(email, window.location.origin);
      return { success: true };
    } catch (error: unknown) {
      console.error("Resend verification error:", error);
      return { success: false, error: 'Failed to resend verification email. Please try again.' };
    }
  }


  // Check if user is logged in
  isLoggedIn(): boolean {
    const refreshToken = getAuthCookie();
    return !!(refreshToken && Object.keys(refreshToken).length > 0);
  }

  // Get current client instance
  getClient() {
    return this.client;
  }

  // Refresh client with current tokens
  refreshClient() {
    this.client = createWixClient();
    return this.client;
  }
}

// Export singleton instance
export const authManager = new AuthManager();
