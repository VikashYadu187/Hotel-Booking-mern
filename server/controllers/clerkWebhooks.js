import { Webhook, WebhookVerificationError } from "svix";
import User from "../models/User.js";

// API Controller Function to Manage Clerk User with database
// POST /api/clerk
const clerkWebhooks = async (req, res) => {
  try {
    // Create a Svix instance with clerk webhook secret.
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    // Getting Headers
    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };

    // Verifying Headers
    await whook.verify(JSON.stringify(req.body), headers);

    // Getting Data from request body
    const { data, type } = req.body;

    const getUserData = () => ({
      email: data.email_addresses[0].email_address,
      username: [data.first_name, data.last_name].filter(Boolean).join(" ") || data.username || data.email_addresses[0].email_address,
      image: data.image_url,
    });

    // Switch Cases for differernt Events
    switch (type) {
      case "user.created": {
        // Insert only, so a late or repeated delivery can't overwrite newer data
        await User.findByIdAndUpdate(data.id, { $setOnInsert: getUserData() }, { upsert: true, setDefaultsOnInsert: true });
        break;
      }

      case "user.updated": {
        // No upsert: a late delivery must not bring back a deleted user
        await User.findByIdAndUpdate(data.id, getUserData());
        break;
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);
        break;
      }

      default:
        break;
    }

    res.json({ success: true, message: "Webhook Recieved" });
  } catch (error) {
    console.log(error.message);
    // A non-2xx status makes Clerk retry the delivery
    res.status(error instanceof WebhookVerificationError ? 400 : 500).json({ success: false, message: error.message });
  }
};

export default clerkWebhooks;