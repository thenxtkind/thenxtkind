"use client";

import { useWixClient } from "@/hooks/useWixClientContext";
import { useCookieAuth } from "@/hooks/useCookieAuth";
import Image from "next/image";
import { format } from "timeago.js";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Package, 
  Edit3, 
  Save, 
  X,
  CheckCircle,
  Clock,
  Truck
} from "lucide-react";

interface Order {
  _id?: string | null;
  number?: string;
  _createdDate?: Date | null;
  status?: string;
  priceSummary?: {
    total?: {
      amount?: string;
    };
  };
}

const ProfilePage = () => {
  const { wixClient, user, isLoading: wixLoading, refreshUserData, isLoggedIn: wixLoggedIn } = useWixClient();
  const { isLoggedIn, isLoading: cookieLoading } = useCookieAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateMessage, setUpdateMessage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  // Redirect if not logged in
  useEffect(() => {
    if (!cookieLoading && !wixLoading && (!isLoggedIn || !wixLoggedIn)) {
      router.push('/login');
    }
  }, [isLoggedIn, wixLoggedIn, cookieLoading, wixLoading, router]);

  // Check if user has member permissions
  const hasMemberPermissions = user && user.role !== 'authenticated' && (user._id || user.contactId);

  // Initialize form data when user loads
  useEffect(() => {
    if (user) {
      // Get user data with multiple fallbacks
      const firstName = user?.contact?.firstName || user?.firstName || user?.profile?.firstName || '';
      const lastName = user?.contact?.lastName || user?.lastName || user?.profile?.lastName || '';
      const email = user?.loginEmail || user?.email || user?.contact?.emails?.[0] || '';
      
      setFormData({
        firstName,
        lastName,
        email,
        phone: user.contact?.phones?.[0] || ''
      });
    } else if (wixLoggedIn && !wixLoading) {
      // If logged in but no user data, initialize with empty values
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
      });
    }
  }, [user, wixLoggedIn, wixLoading]);

  // Fetch orders when user is available
  useEffect(() => {
    const fetchOrders = async () => {
      if (!wixClient) return;
      
      try {
        setOrdersLoading(true);
        
        // If we have user data with contactId, fetch orders
        if (user?.contactId) {
          const orderRes = await wixClient.orders.searchOrders({
            filter: { "buyerInfo.contactId": { $eq: user.contactId } },
          });
          setOrders(orderRes.orders || []);
        } else {
          // If no user data, try to get current member and then fetch orders
          try {
            const currentMember = await wixClient.members.getCurrentMember();
            if ((currentMember as { contactId?: string })?.contactId) {
              const orderRes = await wixClient.orders.searchOrders({
                filter: { "buyerInfo.contactId": { $eq: (currentMember as { contactId?: string }).contactId } },
              });
              setOrders(orderRes.orders || []);
            } else {
              setOrders([]);
            }
          } catch (error) {
            console.warn("Could not fetch orders:", error);
            setOrders([]);
          }
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
        setOrders([]);
      } finally {
        setOrdersLoading(false);
      }
    };

    if (wixLoggedIn && !wixLoading) {
      fetchOrders();
    }
  }, [user?.contactId, wixClient, wixLoggedIn, wixLoading]);

  // Helper function to get member ID with proper error handling
  const getMemberId = async () => {
    console.log("Attempting to get member ID...");
    
    // First try to use user data if available
    if (user?._id) {
      const guidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      if (guidRegex.test(user._id)) {
        console.log("Using user._id:", user._id);
        return user._id;
      }
    }
    
    // Try to get current member with proper error handling
    try {
      const currentMember = await wixClient.members.getCurrentMember();
      console.log("Current member response:", currentMember);
      
      if ((currentMember as { _id?: string })?._id) {
        const guidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        if (guidRegex.test((currentMember as { _id?: string })._id!)) {
          console.log("Found valid member ID from getCurrentMember:", (currentMember as { _id?: string })._id);
          return (currentMember as { _id?: string })._id;
        }
      }
    } catch (error: unknown) {
      console.error("Error getting current member:", error);
      
      // If it's a permission error, the user doesn't have member access
      if ((error as { details?: { applicationError?: { code?: string } } })?.details?.applicationError?.code === 'PERMISSION_DENIED') {
        console.log("Permission denied - user does not have member access");
        throw new Error("You do not have member permissions. Please contact support to enable member access for your account.");
      }
    }
    
    throw new Error("Could not find valid member ID. Please ensure you are properly logged in and have member permissions.");
  };

  // Handle profile update
  const handleUpdateProfile = async () => {
    if (!wixClient) return;
    
    // Check if user has member permissions
    if (!hasMemberPermissions) {
      setUpdateMessage("You do not have member permissions. Please contact support to enable member access for your account.");
      return;
    }
    
    setIsUpdating(true);
    setUpdateMessage(null);
    
    try {
      console.log("Starting profile update...");
      console.log("Authentication state:", {
        isLoggedIn,
        cookieLoading,
        wixLoading,
        wixClientLoggedIn: wixClient.auth.loggedIn()
      });
      console.log("Current user data:", user);
      console.log("Form data:", formData);
      
      // Verify authentication state using context state
      if (!wixLoggedIn) {
        console.log("User not logged in according to context state");
        throw new Error("User is not properly authenticated");
      }
      
      const memberId = await getMemberId();
      console.log("Using member ID for update:", memberId);
      
      if (!memberId) {
        throw new Error("Could not get member ID for update");
      }
      
      const updateData = {
        contact: {
          firstName: formData.firstName || undefined,
          lastName: formData.lastName || undefined,
          phones: formData.phone ? [formData.phone] : undefined,
        },
        loginEmail: formData.email || undefined,
      };
      console.log("Update data:", updateData);
      
      // Use AuthManager for member updates with proper error handling
      const { authManager } = await import('@/lib/auth');
      const updateResult = await authManager.updateMember(memberId, updateData);
      
      if (!updateResult.success) {
        throw new Error(updateResult.error || 'Failed to update profile');
      }
      
      console.log("Profile update successful");

      setUpdateMessage("Profile updated successfully!");
      setIsEditing(false);
      
      // Refresh user data
      await refreshUserData();
    } catch (error) {
      console.error("Error updating profile:", error);
      console.error("Error details:", {
        message: (error as { message?: string })?.message,
        code: (error as { code?: string })?.code,
        details: (error as { details?: unknown })?.details,
        applicationError: (error as { details?: { applicationError?: unknown } })?.details?.applicationError
      });
      
      // Provide more specific error messages
      let errorMessage = "Failed to update profile. Please try again.";
      const errorWithDetails = error as { details?: { applicationError?: { code?: string } }; message?: string };
      if (errorWithDetails?.details?.applicationError?.code === 'PERMISSION_DENIED') {
        errorMessage = "Permission denied. Please ensure you are logged in and try again.";
      } else if (errorWithDetails?.message?.includes('Missing site member id')) {
        errorMessage = "Unable to identify your account. Please log out and log back in.";
      }
      
      setUpdateMessage(errorMessage);
    } finally {
      setIsUpdating(false);
    }
  };

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Cancel editing
  const handleCancelEdit = () => {
    if (user) {
      setFormData({
        firstName: getUserFirstName(),
        lastName: getUserLastName(),
        email: getUserEmail(),
        phone: user.contact?.phones?.[0] || ''
      });
    } else {
      // If no user data, reset to empty values
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
      });
    }
    setIsEditing(false);
    setUpdateMessage(null);
  };

  // Show loading state
  if (cookieLoading || wixLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-14 sm:pt-16 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-[#7ED957] rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading your profile...</p>
        </div>
      </div>
    );
  }

  // Show not logged in message - only check cookie authentication
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 pt-14 sm:pt-16 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md mx-4">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Access Required</h2>
          <p className="text-gray-600 mb-6">Please log in to view your profile and manage your account.</p>
          <button
            onClick={() => router.push('/login')}
            className="w-full bg-[#7ED957] text-white py-3 px-6 rounded-xl font-medium hover:bg-[#6BC947] transition-colors duration-200"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // Show loading state only when Wix client is still loading
  if (isLoggedIn && wixLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-14 sm:pt-16 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-[#7ED957] rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading user data...</p>
        </div>
      </div>
    );
  }

  // Get profile image source
  const getProfileImageSrc = () => {
    if (user?.profile?.picture) {
      return user.profile.picture;
    }
    return "/woman.png";
  };

  // Get user display name with multiple fallbacks
  const getUserDisplayName = () => {
    // Try contact firstName and lastName first
    if (user?.contact?.firstName && user?.contact?.lastName) {
      return `${user.contact.firstName} ${user.contact.lastName}`;
    }
    if (user?.contact?.firstName) {
      return user.contact.firstName;
    }
    
    // Try direct firstName and lastName fields
    if (user?.firstName && user?.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    if (user?.firstName) {
      return user.firstName;
    }
    
    // Try profile firstName and lastName
    if (user?.profile?.firstName && user?.profile?.lastName) {
      return `${user.profile.firstName} ${user.profile.lastName}`;
    }
    if (user?.profile?.firstName) {
      return user.profile.firstName;
    }
    
    // Fallback to email username
    if (user?.loginEmail) {
      return user.loginEmail.split('@')[0];
    }
    if (user?.email) {
      return user.email.split('@')[0];
    }
    
    return "User";
  };

  // Get user email for display with multiple fallbacks
  const getUserEmail = () => {
    return user?.loginEmail || user?.email || user?.contact?.emails?.[0] || "Email not available";
  };

  // Get user first name with multiple fallbacks
  const getUserFirstName = () => {
    return user?.contact?.firstName || user?.firstName || user?.profile?.firstName || '';
  };

  // Get user last name with multiple fallbacks
  const getUserLastName = () => {
    return user?.contact?.lastName || user?.lastName || user?.profile?.lastName || '';
  };

  // Show loading state while checking authentication
  if (wixLoading || cookieLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-14 sm:pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <div className="text-xl text-gray-600">Loading profile...</div>
        </div>
      </div>
    );
  }

  // Show loading state if not authenticated
  if (!wixLoggedIn || !isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 pt-14 sm:pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-gray-600">Redirecting to login...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-14 sm:pt-16">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="relative">
          <Image
            src={getProfileImageSrc()}
            alt="Profile"
            width={80}
            height={80}
                className="rounded-full object-cover border-4 border-white shadow-lg"
              />
              {getProfileImageSrc() !== "/woman.png" && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#7ED957] rounded-full border-2 border-white flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 truncate">{getUserDisplayName()}</h1>
              <p className="text-gray-600 flex items-center mt-1 truncate">
                <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
                <span className="truncate">{getUserEmail()}</span>
              </p>
            {getProfileImageSrc() !== "/woman.png" && (
                <p className="text-sm text-[#7ED957] font-medium mt-1 flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                  Google Account Connected
                </p>
              )}
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center space-x-2 bg-[#7ED957] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium hover:bg-[#6BC947] transition-colors duration-200 shadow-lg w-full sm:w-auto justify-center"
            >
              <Edit3 className="w-4 h-4" />
              <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Member Permission Warning */}
      {!hasMemberPermissions && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Limited Access
                </h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>You are logged in but don&apos;t have full member permissions. Some features may be limited. Please contact support to enable full member access for your account.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Profile Information Card */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
                {isEditing && (
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-3">
                    <button
                      onClick={handleCancelEdit}
                      className="flex items-center justify-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors border border-gray-300 rounded-lg"
                    >
                      <X className="w-4 h-4" />
                      <span>Cancel</span>
                    </button>
                    <button
                      onClick={handleUpdateProfile}
                      disabled={isUpdating}
                      className="flex items-center justify-center space-x-2 bg-[#7ED957] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#6BC947] transition-colors disabled:opacity-50"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isUpdating ? 'Saving...' : 'Save Changes'}</span>
                    </button>
                  </div>
                )}
              </div>

              {updateMessage && (
                <div className={`mb-6 p-4 rounded-xl ${
                  updateMessage.includes('successfully') 
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  {updateMessage}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    First Name
                  </label>
                  {isEditing ? (
              <input
                type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#7ED957] focus:border-transparent transition-all"
                      placeholder="Enter your first name"
                    />
                  ) : (
                    <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                      {getUserFirstName() || formData.firstName || 'Not provided'}
                    </div>
                  )}
            </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    Last Name
                  </label>
                  {isEditing ? (
              <input
                type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#7ED957] focus:border-transparent transition-all"
                      placeholder="Enter your last name"
                    />
                  ) : (
                    <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                      {getUserLastName() || formData.lastName || 'Not provided'}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Address
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#7ED957] focus:border-transparent transition-all"
                      placeholder="Enter your email"
                    />
                  ) : (
                    <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                      {getUserEmail() || formData.email || 'Not provided'}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center">
                    <Phone className="w-4 h-4 mr-2" />
                    Phone Number
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#7ED957] focus:border-transparent transition-all"
                      placeholder="Enter your phone number"
                    />
                  ) : (
                    <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                      {user?.contact?.phones?.[0] || formData.phone || 'Not provided'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Order History Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-[#7ED957] rounded-xl flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
      </div>

        <div className="space-y-4">
                {ordersLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="w-8 h-8 border-4 border-gray-200 border-t-[#7ED957] rounded-full animate-spin"></div>
                  </div>
                ) : (
                  <>
                    {orders.map((order) => (
                      <div key={order._id || Math.random()} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                <div>
                            <p className="font-semibold text-gray-900">Order #{order.number || 'N/A'}</p>
                            <p className="text-sm text-gray-600 flex items-center mt-1">
                              <Calendar className="w-3 h-3 mr-1" />
                    {format(order._createdDate || new Date())}
                  </p>
                </div>
                          <div className="flex items-center space-x-2">
                            {String(order.status || '').includes('FULFILLED') ? (
                              <CheckCircle className="w-4 h-4 text-green-500" />
                            ) : String(order.status || '').includes('PENDING') ? (
                              <Clock className="w-4 h-4 text-yellow-500" />
                            ) : (
                              <Truck className="w-4 h-4 text-gray-500" />
                            )}
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              String(order.status || '').includes('FULFILLED') 
                    ? 'bg-green-100 text-green-800' 
                                : String(order.status || '').includes('PENDING') 
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {order.status || 'UNKNOWN'}
                </span>
              </div>
                        </div>
                        <p className="text-sm font-medium text-gray-900">
                          Total: ₹{order.priceSummary?.total?.amount || '0'}
              </p>
            </div>
          ))}
                    {orders.length === 0 && (
                      <div className="text-center py-8">
                        <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 font-medium">No orders yet</p>
                        <p className="text-gray-400 text-sm">Your order history will appear here</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;