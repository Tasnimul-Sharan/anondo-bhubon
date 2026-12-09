export default async function handler(req, res) {
  if (req.method === "POST") {
    console.log("Incoming:", JSON.stringify(req.body, null, 2));

    let message = "";
    let from = "";

    if (req.body.message) {
      message = req.body.message;
      from = "user_local_test";
    }

    const value = req.body.entry?.[0]?.changes?.[0]?.value;
    if (value?.messages?.[0]) {
      message = value.messages[0].text?.body || "";
      from = value.messages[0].from || "";
    }

    if (!message) {
      return res.status(200).json({ status: "no message found" });
    }

    console.log(`Got message: ${message} from: ${from}`);

    if (from === "user_local_test") {
      return res
        .status(200)
        .json({ autoReply: `আপনার মেসেজ পেয়েছি: "${message}" — ধন্যবাদ!` });
    }

    if (from && from !== "user_local_test") {
      await fetch(
        `https://graph.facebook.com/v20.0/${process.env.PHONE_NUMBER_ID}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: from,
            text: { body: `Got your message: "${message}"` },
          }),
        },
      );
    }

    return res.status(200).json({ status: "reply sent" });
  }

  return res.status(405).end();
}
