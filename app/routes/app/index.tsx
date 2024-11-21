import { Page, Layout, Text, Card } from "@shopify/polaris";

export default function Index() {
  return (
    <Page title="Dashboard">
      <Layout>
        <Layout.Section>
          <Card>
            <Text as="h2" variant="headingMd">
              Welcome to your app
            </Text>
            <Text as="p" variant="bodyMd">
              This is the home page of your application
            </Text>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}