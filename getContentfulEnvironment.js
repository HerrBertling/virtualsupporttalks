import { createClient } from "contentful-management";
import "dotenv/config";

export default () => {
  // contentful-management 12 defaults to the plain client; this helper returns
  // an environment object, which only the legacy (nested) client provides.
  const contentfulClient = createClient(
    { accessToken: process.env.CONTENTFUL_MANAGEMENT_API_ACCESS_TOKEN },
    { type: "legacy" }
  );

  return contentfulClient
    .getSpace(process.env.CONTENTFUL_SPACE)
    .then((space) => space.getEnvironment(process.env.CONTENTFUL_ENVIRONMENT));
};
