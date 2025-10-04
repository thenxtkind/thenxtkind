"use server";

import { wixClientServer } from "./wixClientServer";

export const updateUser = async (formData: FormData) => {
  const wixClient = await wixClientServer();

  const id = formData.get("id") as string;
  const username = formData.get("username") as string;
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;

  console.log(username)

  try {
    const response = await wixClient.members.updateMember(id, {
      contact: {
        firstName: firstName || undefined,
        lastName: lastName || undefined,
        phones: phone ? [phone] : undefined,
      },
      loginEmail: email || undefined,
      profile: { nickname: username || undefined },
    });

    console.log(response)
  } catch (err) {
    console.log(err);
  }
};

export const subscribeToNewsletter = async (email: string, source: string = "blogs") => {
  try {
    // For now, we'll log the subscription and return success
    // In a real implementation, you would integrate with your email service provider
    // or use Wix's contact management system
    console.log("Newsletter subscription:", {
      email,
      source,
      timestamp: new Date().toISOString(),
    });

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return { success: true, message: "Successfully subscribed to newsletter!" };
  } catch (err) {
    console.error("Newsletter subscription error:", err);
    return { success: false, message: "Failed to subscribe. Please try again." };
  }
};
