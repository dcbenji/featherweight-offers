import { LoaderFunctionArgs } from "@remix-run/node";
import { Page, Layout, Text, Card } from "@shopify/polaris";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  await authenticate.admin(request);
  return null;
};

export default function Index() {
  return (
    <Page>
      <Layout>
        <Layout.Section>
          <Card>
            <Text as="h2" variant="headingMd">
              Welcome to Featherweight Offers
            </Text>
            <Text as="p" variant="bodyMd">
              Create and manage your store's discounts easily.
            </Text>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
